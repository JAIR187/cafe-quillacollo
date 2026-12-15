// Tipos compartilhados do projeto

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // em bolivianos (Bs)
  image?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export interface BusinessHour {
  day: string;
  open: string;
  close: string;
  closed?: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}