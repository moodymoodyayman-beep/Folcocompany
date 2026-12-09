import React, { useState } from 'react';
import { Language, CompanySettings, CategoryType } from '../types';
import { t } from '../translations';
import { ShoppingCart, Globe, ShieldCheck, PhoneCall, Building2, ChevronDown } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  settings: CompanySettings;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
  onAdminLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: 'catalog' | 'about' | 'contact' | 'admin') => void;
  onSelectCategory?: (category: CategoryType | 'all') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  settings,
  cartCount,
  onOpenCart,
  onOpenAdmin,
  isAdminLoggedIn,
  onAdminLogout,
  activeTab,
  setActiveTab,
  onSelectCategory,
}) => {
  const dict = t[lang];
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);

  const handleCategoryClick = (cat: CategoryType | 'all') => {
    setActiveTab('catalog');
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    setIsCatDropdownOpen(false);
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        
        {/* Zone 1: Single text element wordmark */}
        <div 
          className="flex items-center gap-3 shrink-0 cursor-pointer active:scale-95 transition-transform duration-200" 
          onClick={() => setActiveTab('catalog')}
        >
          <div className="h-12 px-3 py-1 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            <img 
              src="/assets/aistudio/IMG_________________786b68c0.jpg" 
              alt="Folco Company Logo" 
              className="h-full w-auto object-contain" 
            />
          </div>
        </div>

        {/* Zone 2: Navigation Links & Categories Top Menu */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button 
            onClick={() => { setActiveTab('catalog'); if (onSelectCategory) onSelectCategory('all'); }} 
            className={`hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${activeTab === 'catalog' ? 'text-amber-600 dark:text-amber-400 font-semibold' : ''}`}
          >
            {dict.navCatalog}
          </button>

          {/* Categories Dropdown Menu in Top Bar */}
          <div className="relative">
            <button
              onClick={() => setIsCatDropdownOpen(!isCatDropdownOpen)}
              className="flex items-center gap-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'الأقسام الرئيسية' : 'Categories'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCatDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isCatDropdownOpen && (
              <div className="absolute top-full mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-fadeIn">
                <button
                  onClick={() => handleCategoryClick('all')}
                  className="w-full text-right px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-600 transition-colors"
                >
                  {dict.allCategories}
                </button>
                <button
                  onClick={() => handleCategoryClick('automatic_doors')}
                  className="w-full text-right px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-600 transition-colors"
                >
                  {dict.automaticDoors}
                </button>
                <button
                  onClick={() => handleCategoryClick('glass')}
                  className="w-full text-right px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-600 transition-colors"
                >
                  {dict.glass}
                </button>
                <button
                  onClick={() => handleCategoryClick('aluminum')}
                  className="w-full text-right px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-600 transition-colors"
                >
                  {dict.aluminum}
                </button>
                <button
                  onClick={() => handleCategoryClick('iron_steel')}
                  className="w-full text-right px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-600 transition-colors"
                >
                  {dict.ironSteel}
                </button>
              </div>
            )}
          </div>

          <button 
            onClick={() => setActiveTab('about')} 
            className={`hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${activeTab === 'about' ? 'text-amber-600 dark:text-amber-400 font-semibold' : ''}`}
          >
            {dict.navAbout}
          </button>
          <button 
            onClick={() => setActiveTab('contact')} 
            className={`hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 ${activeTab === 'contact' ? 'text-amber-600 dark:text-amber-400 font-semibold' : ''}`}
          >
            {dict.navContact}
          </button>
          <a 
            href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-medium whitespace-nowrap shrink-0 active:scale-95 transition-all duration-200"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{lang === 'ar' ? 'واتساب الدمام' : 'WhatsApp'}</span>
          </a>
        </nav>

        {/* Zone 3: Actions (Language toggle, Admin, Quote Cart) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all duration-200 whitespace-nowrap"
            title="Switch Language / تغيير اللغة"
          >
            <Globe className="w-4 h-4 text-amber-600" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          {/* Admin portal button */}
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-2 text-xs font-medium rounded-lg active:scale-95 transition-all duration-200 flex items-center gap-1 ${activeTab === 'admin' ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200'}`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden sm:inline">{dict.adminDashboard}</span>
              </button>
              <button
                onClick={onAdminLogout}
                className="px-2.5 py-2 text-xs font-medium text-red-600 bg-red-50 dark:bg-red-950/40 rounded-lg hover:bg-red-100 active:scale-95 transition-all duration-200"
                title={dict.logout}
              >
                {dict.logout}
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAdmin}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-amber-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all duration-200"
              title={dict.navAdmin}
            >
              <ShieldCheck className="w-5 h-5" />
            </button>
          )}

          {/* Primary Quote Cart Action Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-md active:scale-95 transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">{dict.quoteCart}</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-slate-900 dark:bg-amber-400 dark:text-slate-900 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
