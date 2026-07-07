/**
 * Flag para alimentar a UI com dados mocados enquanto endpoints não existem.
 * Precisa do prefixo NEXT_PUBLIC_ para ser lida no client (é inlinada no build).
 * Para integrar a API real: defina `NEXT_PUBLIC_USE_MOCK_DATA=false` (ou remova).
 */
export const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true";
