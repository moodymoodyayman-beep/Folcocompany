import { Product, QuoteRequest, CompanySettings, QuoteCartItem, Language } from '../types';
import { initialProducts, initialCompanySettings, initialQuoteRequests } from '../data/initialData';

const PRODUCTS_KEY = 'folco_products_v1';
const QUOTES_KEY = 'folco_quotes_v1';
const SETTINGS_KEY = 'folco_settings_v1';
const CART_KEY = 'folco_cart_v1';
const LANG_KEY = 'folco_lang_v1';
const ADMIN_AUTH_KEY = 'folco_admin_auth_v1';

export const getStoredProducts = (): Product[] => {
  try {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : initialProducts;
  } catch {
    return initialProducts;
  }
};

export const saveStoredProducts = (products: Product[]) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const getStoredQuotes = (): QuoteRequest[] => {
  try {
    const data = localStorage.getItem(QUOTES_KEY);
    return data ? JSON.parse(data) : initialQuoteRequests;
  } catch {
    return initialQuoteRequests;
  }
};

export const saveStoredQuotes = (quotes: QuoteRequest[]) => {
  localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
};

export const getStoredSettings = (): CompanySettings => {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : initialCompanySettings;
  } catch {
    return initialCompanySettings;
  }
};

export const saveStoredSettings = (settings: CompanySettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const getStoredCart = (): QuoteCartItem[] => {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveStoredCart = (cart: QuoteCartItem[]) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const getStoredLang = (): Language => {
  try {
    const data = localStorage.getItem(LANG_KEY);
    return (data === 'en' ? 'en' : 'ar') as Language;
  } catch {
    return 'ar';
  }
};

export const saveStoredLang = (lang: Language) => {
  localStorage.setItem(LANG_KEY, lang);
};

export const getStoredAdminAuth = (): boolean => {
  return false;
};

export const saveStoredAdminAuth = (auth: boolean) => {
  // Do not persist admin auth permanently
};
