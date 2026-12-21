export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export function queryValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : value?.[0] ?? "";
}
