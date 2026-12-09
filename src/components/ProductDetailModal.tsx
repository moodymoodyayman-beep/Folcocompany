import React, { useState } from 'react';
import { Product, Language } from '../types';
import { t } from '../translations';
import { X, CheckCircle, Plus, ShieldCheck, Palette, Layers, Ruler } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  lang: Language;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number, width: string, height: string, notes: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  onClose,
  onAddToCart,
}) => {
  const dict = t[lang];
  const [qty, setQty] = useState(1);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [notes, setNotes] = useState('');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const dim = width || height ? `${width} × ${height}` : '';
    onAddToCart(product, qty, width, height, notes);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-lg">
            {lang === 'ar' ? (
              product.category === 'automatic_doors' ? 'أبواب أوتوماتيكية' :
              product.category === 'glass' ? 'زجاج' :
              product.category === 'aluminum' ? 'ألمنتال' : 'حديد وصلب'
            ) : (
              product.category.replace('_', ' ').toUpperCase()
            )}
          </span>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Image */}
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner">
            <img
              src={product.images[0] || '/src/assets/images/category_automatic_doors_1796833566732.jpg'}
              alt={lang === 'ar' ? product.nameAr : product.nameEn}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              {lang === 'ar' ? product.nameAr : product.nameEn}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-amber-600" />
              <span>{dict.specs}</span>
            </h4>
            <ul className="space-y-2">
              {(lang === 'ar' ? product.specsAr : product.specsEn).map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Available Colors / Finishes */}
          {product.colorsAr && product.colorsAr.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
                <Palette className="w-4 h-4 text-amber-600" />
                <span>{dict.colors}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {(lang === 'ar' ? product.colorsAr : product.colorsEn).map((col, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700">
                    {col}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Dimensions & Quantity Customizer */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Ruler className="w-4 h-4 text-amber-600" />
              <span>{lang === 'ar' ? 'تخصيص المقاسات والكمية لطلب السعر' : 'Customize Dimensions & Quantity'}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'العرض التقريبي' : 'Approx. Width'}
                </label>
                <input
                  type="text"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="مثال: 3 متر"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'الارتفاع التقريبي' : 'Approx. Height'}
                </label>
                <input
                  type="text"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="مثال: 2.5 متر"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {dict.quantity}
                </label>
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                {dict.itemNotes}
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={dict.itemNotesPlaceholder}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-400 block">{lang === 'ar' ? 'السعر التقديري' : 'Estimated Price'}</span>
            <span className="text-base font-bold text-slate-900 dark:text-white">
              {product.startingPriceSar ? `${(product.startingPriceSar * qty).toLocaleString()} SAR` : dict.priceOnRequest}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              {dict.close}
            </button>
            <button
              onClick={handleAdd}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold text-white transition-all shadow-md ${
                added ? 'bg-emerald-600' : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {added ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تمت الإضافة للسلة' : 'Added to Cart'}</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>{dict.addToQuote}</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
