
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
}

export type PortfolioCategory = 'WEB' | 'DISEÑO' | 'BRANDING' | 'VIDEO';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  thumbnail: string;
  mediaUrl?: string; // Para videos o links externos
  client: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}
