export type Property = {
  id: number;
  documentId: string;
  agent: Agent | null;
  agentId: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  pricePeriod?: string | null;
  city: string;
  locationName?: string;
  locationDetails?: Location | null;
  locationId: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  propertyType: string;
  listingType: string;
  featured: boolean;
  trending: boolean;
  houseimage: string;
  images: string[];
  amenities: string[];
  propertyStatus: string;
  date: string;
  yearBuilt: number;
  condition: string;
  parkingSpaces: number;
};

export type Agent = {
  id: number;
  name: string;
  slug: string;
  email: string;
  phone: string;
  image: string;
  agentimage: string;
  location: string;
  bio: string;
};

export type Location = {
  id: number;
  name: string;
  slug: string;
  city: string;
  state: string;
  country: string;
  image?: string;
  cityimage?: string;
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
  agentimage?: {
    url: string;
    formats?: {
      large?: [url: string];
      small?: [url: string];
      medium?: [url: string];
      thumbnail?: [url: string];
    };
  };
  image?: {
    url: string;
    formats?: {
      large?: [url: string];
      small?: [url: string];
      medium?: [url: string];
      thumbnail?: [url: string];
    };
  };
  bio: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type StrapiLocation = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  country: string;
  image: string;
  cityimage?: {
    url: string;
    formats?: {
      large?: [url: string];
      small?: [url: string];
      medium?: [url: string];
      thumbnail?: [url: string];
    };
  };
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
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
  houseimage?: {
    url: string;
    formats?: {
      large?: [url: string];
      small?: [url: string];
      medium?: [url: string];
      thumbnail?: [url: string];
    };
  };
  images: string[];
  amenities: string[];
  propertyStatus: string;
  date: string;
  yearBuilt: number;
  condition: string;
  parkingSpaces: number;
  agent: StrapiAgent | null;
  location: StrapiLocation | null;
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
  property: Property;
  agent: Agent;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};
