export type Property = {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  pricePeriod: string | null;
  location?: string;
  city: string;
  locationId: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  propertyType: string;
  listingType: string;
  featured: boolean;
  trending: boolean;
  image: string;
  images: string[];
  agentId: string;
  amenities: string[];
  status: string;
  date: string;
  yearBuilt: number;
  condition: string;
  parkingSpaces: number;
};

export type Agent = {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone: string;
  image: string;
  bio: string;
};

export type Location = {
  id: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  country: string;
  image?: string;
};
