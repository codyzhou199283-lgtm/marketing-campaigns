export interface Campaign {
  id: string;
  title: string;
  brand: string;
  type: string;
  date: string;
  link: string;
}

export const BRANDS = [
  "Apple",
  "Acer",
  "Asus",
  "Amazon",
  "Google",
  "Dell",
  "HP",
  "Microsoft",
] as const;

export const CAMPAIGN_TYPES = [
  "Product Launch",
  "Brand Campaign",
  "Event",
  "Social",
] as const;
