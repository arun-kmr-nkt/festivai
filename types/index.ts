export type Festival = {
  id: string;
  name: string;
  nameHindi?: string;
  emoji: string;
  category: 'religious' | 'national' | 'seasonal' | 'business' | 'educational';
  colors: string[];
  months: number[];
  description: string;
};

export type Industry = {
  id: string;
  name: string;
  icon: string;
  subcategories?: string[];
};

export type BusinessProfile = {
  name: string;
  type: string;
  logo?: string;
  tagline?: string;
  phone?: string;
  email?: string;
  address?: string;
  website?: string;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    whatsapp?: string;
  };
};

export type CanvasSize = {
  id: string;
  label: string;
  width: number;
  height: number;
  platform: string;
  icon: string;
};

export type Template = {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  category: string;
  festival?: string;
  industry?: string;
  tags: string[];
  isPremium: boolean;
  isTrending: boolean;
  canvasData?: string;
  width: number;
  height: number;
  createdAt?: string;
  usageCount?: number;
};

export type Project = {
  id: string;
  userId: string;
  title: string;
  thumbnail?: string;
  canvasData: string;
  width: number;
  height: number;
  festival?: string;
  industry?: string;
  templateId?: string;
  createdAt: string;
  updatedAt: string;
};

export type BrandKit = {
  id: string;
  userId: string;
  businessName: string;
  tagline?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl?: string;
  fontHeading: string;
  fontBody: string;
  phone?: string;
  email?: string;
  address?: string;
  website?: string;
  instagramHandle?: string;
  facebookHandle?: string;
  whatsappNumber?: string;
  updatedAt: string;
};

export type GenerateRequest = {
  festival: string;
  industry: string;
  businessName: string;
  message?: string;
  tone: 'professional' | 'festive' | 'promotional' | 'emotional' | 'urgent';
  language: 'english' | 'hindi' | 'hinglish';
  canvasSize: CanvasSize;
  brandKit?: Partial<BrandKit>;
  logoUrl?: string;
};

export type GeneratedContent = {
  headline: string;
  subheadline?: string;
  bodyText: string;
  ctaText: string;
  hashtags: string[];
  imagePrompt: string;
  backgroundImageUrl?: string;
  suggestedColors: string[];
  emojiSet?: string[];
};

export type AIGenerationStatus = 'idle' | 'generating' | 'success' | 'error';

export type ExportFormat = 'png' | 'jpg' | 'pdf' | 'webp';

export type User = {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  plan: 'free' | 'pro' | 'business';
  generationsUsed: number;
  generationsLimit: number;
  createdAt: string;
};
