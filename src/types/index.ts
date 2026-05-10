export interface Provider {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  languages: string[];
  sessionTypes: ('in-person' | 'video' | 'phone')[];
  availability: string;
  rating: number;
  reviewCount: number;
  bio: string;
  imageUrl: string;
  acceptingNew: boolean;
  insurances: string[];
}

export interface Resource {
  id: string;
  title: string;
  summary: string;
  category: ResourceCategory;
  readTime: number;
  publishedAt: string;
  slug: string;
  imageUrl: string;
}

export type ResourceCategory =
  | 'anxiety'
  | 'depression'
  | 'stress'
  | 'relationships'
  | 'grief'
  | 'self-care'
  | 'mindfulness';

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}
