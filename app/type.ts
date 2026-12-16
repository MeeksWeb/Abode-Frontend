export type Property = {
  id: number;
  documentId: string;
  agent: Agent | null;
  title: string;
  slug: string;
  description: string;
  locationDetails: Location | null;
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
  location: string;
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

export type StrapiResponse<T> = {
  data: T[];
};

export type StrapiAgent = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  email: string;
  phone: string;
  image: string | null;
  bio: string;
  location?: Location | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type StrapiLocation = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  country: string;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type StrapiProperty = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  pricePeriod: string | null;
  locationName: string;
  locationId: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  propertyType: "Apartment" | "Duplex" | "Terrace" | "Bungalow";
  listingType: "BUY" | "RENT";
  featured: boolean;
  trending: boolean;
  image: string ;
  images: string[];
  amenities: string[];
  propertyStatus: string;
  date: string;
  yearBuilt: number;
  condition: string;
  parkingSpaces: number;
  agent: Agent | null;
  location: Location | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type StrapiVisit = {
  id: number;
  documentId: string;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  message: string;
  visitStatus: "pending" | "approved" | "rejected" | "completed";
  property: Property | null;
  agent: Agent | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};
