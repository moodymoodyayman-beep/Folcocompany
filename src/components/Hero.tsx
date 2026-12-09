import React from 'react';
import { Language } from '../types';
import { t } from '../translations';
import { Shield, MapPin, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onExploreClick }) => {
  const dict = t[lang];

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-28">
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_folco_architecture_1796833566416.jpg"
          alt="Folco Company Dammam Architecture"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-6">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>{lang === 'ar' ? 'المقر الرئيسي: الدمام، المملكة العربية السعودية' : 'Headquarters: Dammam, Saudi Arabia'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            {lang === 'ar' ? (
              <>
                شركة <span className="text-amber-500">فولكو</span>
              </>
            ) : (
              <>
                Folco <span className="text-amber-500">Company</span>
              </>
            )}
          </h1>

          <div className="bg-slate-950/70 dark:bg-slate-900/80 border border-slate-700/60 shadow-inner rounded-2xl p-6 mb-8 backdrop-blur-md">
            <p className="text-base sm:text-lg text-amber-100 leading-relaxed font-medium">
              {dict.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreClick}
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center gap-3 text-base"
            >
              <span>{dict.browseProducts}</span>
              <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
            <a
              href="#about-section"
              className="px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold rounded-xl transition-all text-base"
            >
              {dict.navAbout}
            </a>
          </div>

          {/* Key Trust Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-slate-800">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-white">{lang === 'ar' ? 'ضمان معتمد' : 'Certified Warranty'}</h3>
                <p className="text-xs text-slate-400">{lang === 'ar' ? 'على كافة الأعمال والتركيبات' : 'On all works & installations'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-white">{lang === 'ar' ? 'خبرة تنفيذية' : 'Engineering Expertise'}</h3>
                <p className="text-xs text-slate-400">{lang === 'ar' ? 'مشاريع كبرى بالشرقية' : 'Major Eastern Province projects'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 col-span-2 sm:col-span-1">
              <Award className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-white">{lang === 'ar' ? 'معايير سعودية' : 'SASO Compliant'}</h3>
                <p className="text-xs text-slate-400">{lang === 'ar' ? 'مطابق لكود البناء' : 'Building code standards'}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
