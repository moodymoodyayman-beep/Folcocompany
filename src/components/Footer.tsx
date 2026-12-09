import React from 'react';
import { Language, CompanySettings } from '../types';
import { t } from '../translations';
import { Building2, Phone, MessageSquare, MapPin } from 'lucide-react';

interface FooterProps {
  lang: Language;
  settings: CompanySettings;
}

export const Footer: React.FC<FooterProps> = ({ lang, settings }) => {
  const dict = t[lang];

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center text-white font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {lang === 'ar' ? 'فولكو - Folco' : 'Folco Company'}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {dict.tagline}. {lang === 'ar' ? 'المقر الرئيسي في الدمام، المملكة العربية السعودية.' : 'Headquarters in Dammam, Saudi Arabia.'}
            </p>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">{lang === 'ar' ? 'أقسام المنتجات' : 'Product Categories'}</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalog" className="hover:text-amber-500 transition-colors">{dict.automaticDoors}</a></li>
              <li><a href="#catalog" className="hover:text-amber-500 transition-colors">{dict.glass}</a></li>
              <li><a href="#catalog" className="hover:text-amber-500 transition-colors">{dict.aluminum}</a></li>
              <li><a href="#catalog" className="hover:text-amber-500 transition-colors">{dict.ironSteel}</a></li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">{dict.contactUsTitle}</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="dir-ltr" dir="ltr">{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:underline dir-ltr" dir="ltr">
                  {settings.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{lang === 'ar' ? settings.addressAr : settings.addressEn}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Working hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">{lang === 'ar' ? 'ساعات العمل' : 'Working Hours'}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === 'ar' ? settings.workingHoursAr : settings.workingHoursEn}
            </p>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {lang === 'ar' ? 'شركة فولكو (Folco Company) - الدمام. جميع الحقوق محفوظة.' : 'Folco Company - Dammam. All rights reserved.'}</p>
          <div className="flex items-center gap-6">
            <span>{lang === 'ar' ? 'صُنع بعناية للمشاريع المعمارية' : 'Crafted for Architectural Projects'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
