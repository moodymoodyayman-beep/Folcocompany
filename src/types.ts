export type CategoryType = 'automatic_doors' | 'glass' | 'aluminum' | 'iron_steel';

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  category: CategoryType;
  descriptionAr: string;
  descriptionEn: string;
  specsAr: string[];
  specsEn: string[];
  colorsAr: string[];
  colorsEn: string[];
  images: string[];
  startingPriceSar?: number;
  isFeatured?: boolean;
  isVisible: boolean;
  createdAt: string;
}

export interface QuoteCartItem {
  productId: string;
  product: Product;
  quantity: number;
  approxWidth?: string;
  approxHeight?: string;
  notes?: string;
}

export type ProjectType = 'residential' | 'commercial' | 'contracting';

export type QuoteStatus = 'new' | 'under_review' | 'quote_sent' | 'completed' | 'cancelled';

export interface QuoteRequest {
  id: string;
  referenceNumber: string;
  clientName: string;
  phone: string; // +966 ...
  city: string; // Dammam, Khobar, Qatif, Jubail, etc.
  projectType: ProjectType;
  items: QuoteCartItem[];
  additionalNotes: string;
  status: QuoteStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface CompanySettings {
  companyNameAr: string;
  companyNameEn: string;
  taglineAr: string;
  taglineEn: string;
  phone: string;
  whatsapp: string;
  email: string;
  addressAr: string;
  addressEn: string;
  workingHoursAr: string;
  workingHoursEn: string;
  commercialRegister: string;
  vatNumber: string;
  iban: string;
  bankName: string;
  swiftCode: string;
}

export type Language = 'ar' | 'en';
