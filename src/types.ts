export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Poster' | 'Social Post' | 'Banner' | 'Logo' | 'CIS' | 'UI Mockup' | 'Illustration';
  categoryLabel: string;
  description: string;
  conceptColor: string; // Theme color (hex) for background accents
  secondaryColor?: string; // Text or secondary accent
  colors: { name: string; hex: string }[]; // Color concept swatches
  fontsUsed: string[]; // Fonts utilized in design
  designConcept: string; // The core design narrative
  useCases: string[]; // Deliverables or client request details
  gridPoints?: string[]; // Geometric design details for Logo/CIS
  externalUrls?: { label: string; url: string }[]; // External prototype / case study links
  // Interactive metadata to render high-fidelity custom mockup components
  mockupType:
    | 'cafeApp'
    | 'weddingUiux'
    | 'jiajiaSingleCover'
    | 'sweetAlbumCover'
    | 'jiajiaBirthdayPoster'
    | 'birthdaySupportGoods'
    | 'stardustLogoSlides'
    | 'stardustPackagingSlides'
    | 'diffuserCis'
    | 'stardustSweetsCis'
    | 'sunsetPoster'
    | 'plantCalendar'
    | 'sweetSocial'
    | 'ceramicBrand';
}

export interface Skill {
  name: string;
  category: 'Design Tools' | 'Core Skills' | 'Creative Focus';
  description: string;
  useCase: string;
  level: number; // 0-100 indicating familiarity
  iconName: string; // Lucide icon identifier
  color: string; // Tailwind tint classes
  textColor: string;
  borderColor: string;
}

export interface Sticker {
  id: string;
  type: 'star' | 'heart' | 'flower' | 'clover' | 'smile' | 'bubble';
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
}
