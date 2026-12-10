// Constantes de idioma em módulo neutro (sem "use client").
// Módulos "use client" exportam client-reference proxies no servidor: importar
// estas constantes de lá quebraria a leitura do cookie em server components
// (o proxy não é a string — o store de cookies não encontra o cookie).
export const LOCALE_STORAGE_KEY = "direcciones.locale";
export const LOCALE_COOKIE_NAME = "direcciones.locale";
