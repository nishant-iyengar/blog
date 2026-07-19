declare const brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [brand]: B };

export type Slug = Brand<string, "Slug">;
export type IsoDate = Brand<string, "IsoDate">;

export function toSlug(value: string): Slug {
  if (value.trim().length === 0) {
    throw new Error("Slug cannot be empty");
  }
  return value as Slug;
}

export function toIsoDate(value: string): IsoDate {
  if (Number.isNaN(new Date(value).getTime())) {
    throw new Error(`Invalid ISO date: "${value}"`);
  }
  return value as IsoDate;
}
