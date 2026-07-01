/** Aceita apenas caminhos internos relativos (ex.: `/gestor`). */
export function getSafeRedirectPath(
  value: string | null | undefined,
  fallback: string
): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return fallback;
  return trimmed;
}
