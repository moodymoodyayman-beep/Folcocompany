import React from 'react';
import { Language, CompanySettings } from '../types';
import { t } from '../translations';
import { Building2, MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck, Award, CheckCircle } from 'lucide-react';

interface AboutContactProps {
  lang: Language;
  settings: CompanySettings;
}

export const AboutContact: React.FC<AboutContactProps> = ({ lang, settings }) => {
  const dict = t[lang];

  return (
    <div className="bg-white dark:bg-slate-900 transition-colors">
      
      {/* About Section */}
      <section id="about-section" className="py-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 text-xs font-semibold">
                <Building2 className="w-4 h-4" />
                <span>Folco Company • Dammam</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {dict.aboutFolcoTitle}
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                {dict.aboutFolcoDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <ShieldCheck className="w-6 h-6 text-amber-600 mb-2" />
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{dict.feature1Title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{dict.feature1Desc}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <Award className="w-6 h-6 text-amber-600 mb-2" />
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{dict.feature2Title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{dict.feature2Desc}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <CheckCircle className="w-6 h-6 text-amber-600 mb-2" />
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{dict.feature3Title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{dict.feature3Desc}</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                <img
                  src="/src/assets/images/hero_folco_architecture_1796833566416.jpg"
                  alt="Folco Dammam Showroom"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              {dict.contactUsTitle}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              {lang === 'ar' ? 'تواصل مع فريق المبيعات والهندسة في مقرنا بالدمام لخدمتكم الفورية.' : 'Contact our sales and engineering team in Dammam for immediate assistance.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Phone */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{dict.phoneContact}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 dir-ltr" dir="ltr">{settings.phone}</p>
            </div>

            {/* WhatsApp */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{dict.whatsappContact}</h3>
              <a 
                href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-emerald-600 hover:underline font-semibold dir-ltr" 
                dir="ltr"
              >
                {settings.whatsapp}
              </a>
            </div>

            {/* Email */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{dict.emailContact}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{settings.email}</p>
            </div>

            {/* Address */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{dict.addressContact}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {lang === 'ar' ? settings.addressAr : settings.addressEn}
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
