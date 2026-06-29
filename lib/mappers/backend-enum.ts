export interface BackendEnumObject {
  codigo?: string;
  descricao?: string;
}

export type BackendEnumField = string | BackendEnumObject;

export function formatBackendEnum(value: BackendEnumField | null | undefined): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value.descricao === "string" && value.descricao.length > 0) return value.descricao;
  if (typeof value.codigo === "string") return value.codigo;
  return "";
}

export function backendEnumToCode(value: BackendEnumField | null | undefined): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value.codigo === "string") return value.codigo;
  if (typeof value.descricao === "string") return value.descricao;
  return "";
}
