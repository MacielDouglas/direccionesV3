"use server";

import { toRole } from "@/domains/member/utils/toRole";
import {
  type StoredWeekProgram,
  getStoredMeetingWeek,
  mirrorRangeProgram,
} from "@/features/meetings/application/meeting.service";
import { meetingConnectionSchema } from "@/features/meetings/domain/meeting.schema";
import { fetchDecryptedRange } from "@/features/meetings/infrastructure/meeting-api";
import { readDefaultBaseUrl } from "@/features/meetings/infrastructure/meeting-config";
import { canAccess } from "@/lib/autorize";
import { prisma } from "@/lib/prisma";
import { requireOrgMember } from "@/server/users";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const organizationIdSchema = z.string().min(1);

const meetingWeekQuerySchema = z.object({
  organizationId: organizationIdSchema,
  weekStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type MeetingWeekResult =
  | { ok: true; week: StoredWeekProgram }
  | { ok: false; error: string };

export type MeetingTestResult = { ok: true; weeks: number } | { ok: false; error: string };

export interface MeetingActionResult {
  ok: boolean;
  error?: string;
}

// Mensagens de domínio conhecidas — qualquer outra vira genérica na UI.
const DOMAIN_ERRORS = new Set([
  "No autenticado.",
  "Sin permiso.",
  "Sin permiso para esta organización.",
  "Token inválido (32 caracteres alfanuméricos).",
  "URL inválida.",
  "Usa https (http solo en localhost).",
  "Informa la URL de Meeting.",
  "Enlace no encontrado (revocado o inválido).",
  "No se pudo conectar con Meeting.",
  "No se pudo descifrar (token inválido).",
  "Meeting respondió con error.",
  "Respuesta no válida.",
]);

function knownDomainError(error: unknown): string {
  if (error instanceof Error && DOMAIN_ERRORS.has(error.message)) return error.message;
  return "No se pudo completar. Inténtalo de nuevo.";
}

/** Owner da organização informada (superuser equivale a owner). */
async function requireOrgOwner(organizationId: string) {
  const data = await requireOrgMember(organizationId);
  if (data.isSuperUser) return data;
  const person = await prisma.person.findFirst({
    where: { organizationId, userId: data.user.id },
    select: { role: true },
  });
  const role = toRole(person?.role ?? null);
  if (!role || !canAccess(role, "owner")) throw new Error("Sin permiso.");
  return data;
}

function revalidateMeetings(slug: string) {
  revalidatePath(`/org/${slug}/direcciones/reunioes`);
  revalidatePath(`/org/${slug}/admin/reunioes`);
  revalidatePath(`/org/${slug}/admin`);
}

/**
 * Cria a conexão: valida URL + token, testa contra o Meeting (busca e
 * decifra o intervalo) e só então salva. Uma por organização. O banco local
 * já nasce como espelho exato do envio.
 */
export async function saveMeetingConnection(
  input: unknown,
  organizationSlug: string,
): Promise<MeetingActionResult> {
  const parsed = meetingConnectionSchema.safeParse(input);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message;
    return {
      ok: false,
      error: message && DOMAIN_ERRORS.has(message) ? message : "Revisa los datos informados.",
    };
  }
  try {
    const { organizationId, token } = parsed.data;
    await requireOrgOwner(organizationId);
    // Campo vazio → padrão do servidor (MEETING_PUBLIC_BASE_URL).
    const baseUrl = parsed.data.baseUrl ?? readDefaultBaseUrl();
    if (!baseUrl) return { ok: false, error: "Informa la URL de Meeting." };
    // Testa antes de salvar: garante URL + token válidos na hora.
    const range = await fetchDecryptedRange(baseUrl, token);
    await prisma.$transaction([
      prisma.meetingConnection.upsert({
        where: { organizationId },
        create: { organizationId, baseUrl, token },
        update: { baseUrl, token },
      }),
    ]);
    await mirrorRangeProgram(organizationId, range);
    revalidateMeetings(organizationSlug);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: knownDomainError(error) };
  }
}

/** Força nova busca no Meeting e espelha o intervalo inteiro (owner). */
export async function refreshMeetingWeek(
  input: unknown,
  organizationSlug: string,
): Promise<MeetingActionResult> {
  const parsed = organizationIdSchema.safeParse(
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>).organizationId
      : input,
  );
  if (!parsed.success) return { ok: false, error: "Revisa los datos informados." };
  try {
    const organizationId = parsed.data;
    await requireOrgOwner(organizationId);
    const connection = await prisma.meetingConnection.findUnique({
      where: { organizationId },
    });
    if (!connection) return { ok: false, error: "Sin conexión con Meeting." };
    const range = await fetchDecryptedRange(connection.baseUrl, connection.token);
    await mirrorRangeProgram(organizationId, range);
    revalidateMeetings(organizationSlug);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: knownDomainError(error) };
  }
}

/** Testa URL + token contra o Meeting sem salvar (owner). */
export async function testMeetingConnection(input: unknown): Promise<MeetingTestResult> {
  const parsed = meetingConnectionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Revisa los datos informados." };
  try {
    await requireOrgOwner(parsed.data.organizationId);
    const baseUrl = parsed.data.baseUrl ?? readDefaultBaseUrl();
    if (!baseUrl) return { ok: false, error: "Informa la URL de Meeting." };
    const range = await fetchDecryptedRange(baseUrl, parsed.data.token);
    return { ok: true, weeks: range.weeks.length };
  } catch (error) {
    return { ok: false, error: knownDomainError(error) };
  }
}

/** Uma semana salva específica (qualquer membro; só lê do banco). */
export async function getMeetingWeekAction(input: unknown): Promise<MeetingWeekResult> {
  const parsed = meetingWeekQuerySchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Revisa los datos informados." };
  try {
    const week = await getStoredMeetingWeek(parsed.data.organizationId, parsed.data.weekStart);
    if (!week) return { ok: false, error: "Revisa los datos informados." };
    return { ok: true, week };
  } catch (error) {
    return { ok: false, error: knownDomainError(error) };
  }
}

/** Cancela a conexão: apaga credencial e semanas salvas (owner). */
export async function removeMeetingConnection(
  input: unknown,
  organizationSlug: string,
): Promise<MeetingActionResult> {
  const parsed = organizationIdSchema.safeParse(
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>).organizationId
      : input,
  );
  if (!parsed.success) return { ok: false, error: "Revisa los datos informados." };
  try {
    const organizationId = parsed.data;
    await requireOrgOwner(organizationId);
    await prisma.$transaction([
      prisma.meetingWeekProgram.deleteMany({ where: { organizationId } }),
      prisma.meetingConnection.deleteMany({ where: { organizationId } }),
    ]);
    revalidateMeetings(organizationSlug);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: knownDomainError(error) };
  }
}
