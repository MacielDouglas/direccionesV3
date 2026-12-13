// import { getExistingLocations } from "../../application/address.queries";
import { getServerDictionary } from "@/lib/i18n/server";
import { getOrganizationBySlug } from "@/server/organization/organization.queries";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAddressByIdService, getExistingLocations } from "../../application/address.service";
import AddressEditForm from "../components/AddressEditForm";

type Props = {
  organizationSlug: string;
  addressId: string;
};

export default async function AddressEditScreen({ organizationSlug, addressId }: Props) {
  const t = await getServerDictionary();

  const org = await getOrganizationBySlug(organizationSlug);
  if (!org) notFound();

  const address = await getAddressByIdService({ addressId, organizationId: org.id });
  if (!address) notFound();

  // ✅ busca neighborhoods e cities existentes
  const { neighborhoods, cities } = await getExistingLocations(address.organizationId);

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-2">
      <header className="flex items-center gap-3 px-4 pb-2 pt-4">
        <Link
          href={`/org/${organizationSlug}/direcciones/addresses/${addressId}`}
          className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label={t.addresses.backToDetailsAria}
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
        <div>
          <h1 className="text-lg font-semibold">{t.addresses.editAddress}</h1>
          <p className="text-xs text-muted-foreground">{address.businessName ?? address.street}</p>
        </div>
      </header>

      <AddressEditForm
        address={address}
        existingNeighborhoods={neighborhoods} // ✅
        existingCities={cities} // ✅
      />
    </article>
  );
}
