/**
 * Datas da API chegam no padrão do `@JsonFormat` do backend
 * (`dd/MM/yyyy HH:mm:ss`), que o `new Date()` do JS interpreta como MM/dd.
 * Este parser trata esse formato explicitamente e cai no parse nativo
 * para ISO ou outros formatos.
 */
const BR_DATE_TIME_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})[ T](\d{2}):(\d{2}):(\d{2})$/;

export function parseBackendDate(value: string | null | undefined): Date | null {
  if (!value) return null;

  const match = BR_DATE_TIME_PATTERN.exec(value.trim());
  if (match) {
    const [, day, month, year, hour, minute, second] = match;
    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hour),
      Number(minute),
      Number(second)
    );
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatBackendDate(value: string | null | undefined): string {
  const date = parseBackendDate(value);
  return date ? date.toLocaleString("pt-BR") : value ?? "";
}
