export const JOB_CITIES = [
  { value: "Belém", label: "Belém, PA" },
  { value: "Ananindeua", label: "Ananindeua, PA" },
] as const;

export const JOB_SORT = {
  RECENT: "recent",
  PRICE_ASC: "price_asc",
  PRICE_DESC: "price_desc",
  NAME_ASC: "name_asc",
} as const;

export type JobSort = (typeof JOB_SORT)[keyof typeof JOB_SORT];

export const JOB_SORT_OPTIONS: ReadonlyArray<{ value: JobSort; label: string }> = [
  { value: JOB_SORT.RECENT, label: "Mais recentes" },
  { value: JOB_SORT.PRICE_ASC, label: "Menor valor" },
  { value: JOB_SORT.PRICE_DESC, label: "Maior valor" },
  { value: JOB_SORT.NAME_ASC, label: "Nome (A-Z)" },
];

export const DEFAULT_JOB_CITY: string = JOB_CITIES[0].value;
