export interface SearchCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface Destination {
  id: string;
  title: string;
  location: string;
  country: string;
  image: string;
  gallery: string[]; // Array de imágenes para el componente Gallery
  price: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  featured?: boolean;
  slug: string;
  description: string; // Descripción larga editorial
  shortDescription: string; // Para las cards de la home
  amenities: string[]; // IDs o nombres de iconos
  bestTime: string; // "Summer", "All year", etc.
  duration: string; // "5-7 days", "3 days", etc.
}

export interface SearchState {
  isLoading: boolean;
  hasResults: boolean;
  criteria: SearchCriteria | null;
  resultCount: number;
}
