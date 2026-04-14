
import { BlogPost, PortfolioItem, Service } from './types';

export const SERVICES: Service[] = [
  { icon: "fa-laptop-code", title: "Software a Medida", description: "Sistemas escalables y plataformas de alto rendimiento." },
  { icon: "fa-clapperboard", title: "Video Corporativo", description: "Narrativa visual cinematográfica para marcas elite." },
  { icon: "fa-microchip", title: "IA & Automatización", description: "Modelos generativos para optimización empresarial." },
  { icon: "fa-chart-pie", title: "Estrategia Digital", description: "Consultoría integral y growth marketing." }
];

export const BLOG_POSTS: BlogPost[] = [
  { id: '1', category: 'Branding', title: 'Rebranding: El poder de la evolución', excerpt: 'Analizamos cómo el rebranding salvó negocios estancados.', image: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: '2', category: 'Video', title: 'Ventajas del Video Corporativo', excerpt: 'El 80% del tráfico web hoy es video.', image: 'https://images.pexels.com/photos/2510428/pexels-photo-2510428.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: '3', category: 'Tecnología', title: 'IA: Revolución en la oficina', excerpt: 'Ahorrando miles de horas de trabajo operativo.', image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: '4', category: 'Ecommerce', title: 'IA en Ecommerce: Futuro de Venta', excerpt: 'Logística predictiva y tickets promedio duplicados.', image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800' }
];

// 40 Portfolio Items (10 per Category)
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // WEB
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `web-${i}`,
    category: 'WEB' as const,
    title: `PLATAFORMA ALPHA ${i + 1}`,
    client: 'GLOBAL TECH INC',
    description: 'Arquitectura escalable en la nube con microservicios.',
    thumbnail: `https://images.pexels.com/photos/${[1181244, 3183150, 1181263, 1181675, 1181248, 1181359, 1181269, 1181271, 1181307, 1181467][i]}/pexels-photo-${[1181244, 3183150, 1181263, 1181675, 1181248, 1181359, 1181269, 1181271, 1181307, 1181467][i]}.jpeg?auto=compress&cs=tinysrgb&w=800`
  })),
  // DISEÑO
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `design-${i}`,
    category: 'DISEÑO' as const,
    title: `UX ECHOSYSTEM ${i + 1}`,
    client: 'CREATIVE LABS',
    description: 'Interfaces disruptivas basadas en comportamiento humano.',
    thumbnail: `https://images.pexels.com/photos/${[196644, 1779487, 196645, 196646, 1092644, 1640601, 1595385, 326501, 326502, 326503][i]}/pexels-photo-${[196644, 1779487, 196645, 196646, 1092644, 1640601, 1595385, 326501, 326502, 326503][i]}.jpeg?auto=compress&cs=tinysrgb&w=800`
  })),
  // BRANDING
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `branding-${i}`,
    category: 'BRANDING' as const,
    title: `BRAND CORE ${i + 1}`,
    client: 'LUXURY GROUP',
    description: 'Identidad visual que redefine el estatus de marca.',
    thumbnail: `https://images.pexels.com/photos/${[1036808, 1036804, 1036802, 1137887, 1289672, 1595391, 1595385, 1595387, 1595389, 1595390][i]}/pexels-photo-${[1036808, 1036804, 1036802, 1137887, 1289672, 1595391, 1595385, 1595387, 1595389, 1595390][i]}.jpeg?auto=compress&cs=tinysrgb&w=800`
  })),
  // VIDEO
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `video-${i}`,
    category: 'VIDEO' as const,
    title: `CINEMATIC MOTION ${i + 1}`,
    client: 'STORYTELLERS',
    description: 'Producción 4K con narrativa emocional de alto impacto.',
    thumbnail: `https://images.pexels.com/photos/${[2510428, 2510425, 3062541, 3062545, 3062548, 2510427, 2510430, 2510431, 2510432, 2510433][i]}/pexels-photo-${[2510428, 2510425, 3062541, 3062545, 3062548, 2510427, 2510430, 2510431, 2510432, 2510433][i]}.jpeg?auto=compress&cs=tinysrgb&w=800`,
    mediaUrl: i % 2 === 0 ? 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-4551-large.mp4' : 'https://assets.mixkit.co/videos/preview/mixkit-man-filming-with-a-professional-camera-34448-large.mp4'
  })),
];

const pexelsIds = [3184291, 1181263, 1181244, 3183150, 3184328, 3184339, 3184292, 3184296, 3182773, 3182812, 3182781, 3183183, 3183197, 3183171, 3183172, 3183190, 3183186, 3183193, 3183191, 3183174, 3184306, 3184287, 3184311, 3184298, 3184305, 3184302, 3184312, 3184315, 3184325, 3184323];
export const CAROUSEL_IMAGES = pexelsIds.map(id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop`);
