import React, { useState } from 'react';
import { QuoteCartItem, Language, ProjectType, QuoteRequest, CompanySettings } from '../types';
import { t } from '../translations';
import { X, Trash2, ShoppingCart, Send, CheckCircle2, MessageSquare, Building, User, Phone, MapPin } from 'lucide-react';

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: QuoteCartItem[];
  onUpdateCart: (cart: QuoteCartItem[]) => void;
  lang: Language;
  settings: CompanySettings;
  onSubmitQuote: (request: QuoteRequest) => void;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateCart,
  lang,
  settings,
  onSubmitQuote,
}) => {
  const dict = t[lang];
  const [step, setStep] = useState<'cart' | 'form' | 'success'>('cart');
  
  // Form state
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('residential');
  const [additionalNotes, setAdditionalNotes] = useState('');
  
  const [submittedRef, setSubmittedRef] = useState('');

  if (!isOpen) return null;

  const handleRemoveItem = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    onUpdateCart(newCart);
  };

  const handleQuantityChange = (index: number, newQty: number) => {
    if (newQty < 1) return;
    const newCart = [...cart];
    newCart[index].quantity = newQty;
    onUpdateCart(newCart);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !phone || !city) {
      alert(lang === 'ar' ? 'يرجى إكمال الحقول الأساسية (الاسم، الجوال، المدينة)' : 'Please fill required fields');
      return;
    }

    const refNumber = `FOLCO-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRequest: QuoteRequest = {
      id: `quote-${Date.now()}`,
      referenceNumber: refNumber,
      clientName,
      phone,
      city,
      projectType,
      items: [...cart],
      additionalNotes,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    onSubmitQuote(newRequest);
    setSubmittedRef(refNumber);
    setStep('success');
  };

  const generateWhatsAppMessage = () => {
    const itemsList = cart.map((item, i) => 
      `• ${i + 1}. ${lang === 'ar' ? item.product.nameAr : item.product.nameEn} (الكمية: ${item.quantity})${item.approxWidth ? ` - المقاس: ${item.approxWidth}×${item.approxHeight || ''}` : ''}`
    ).join('\n');

    const text = `*طلب عرض سعر جديد - شركة فولكو (الدمام)*\n` +
      `📌 المرجع: ${submittedRef}\n` +
      `👤 العميل: ${clientName}\n` +
      `📱 الجوال: ${phone}\n` +
      `📍 المدينة: ${city}\n` +
      `🏗️ نوع المشروع: ${projectType}\n\n` +
      `*المنتجات المطلوبة:*\n${itemsList}\n\n` +
      `ملاحظات: ${additionalNotes || 'لا توجد'}`;

    return encodeURIComponent(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg h-full flex flex-col shadow-2xl border-l border-slate-200 dark:border-slate-800">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {dict.quoteCart} ({cart.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          
          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/40 text-amber-600 rounded-2xl flex items-center justify-center mx-auto">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{dict.emptyCart}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">{dict.emptyCartDesc}</p>
                  <button
                    onClick={onClose}
                    className="mt-4 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs transition-all shadow-md"
                  >
                    {dict.browseProducts}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex gap-4">
                      <img
                        src={item.product.images[0] || '/src/assets/images/category_automatic_doors_1796833566732.jpg'}
                        alt=""
                        className="w-20 h-20 object-cover rounded-xl shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-grow">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {lang === 'ar' ? item.product.nameAr : item.product.nameEn}
                          </h4>
                          <button
                            onClick={() => handleRemoveItem(idx)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title={dict.remove}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {item.approxWidth && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {dict.approxDimensions}: {item.approxWidth} {item.approxHeight ? `× ${item.approxHeight}` : ''}
                          </p>
                        )}
                        {item.notes && (
                          <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">
                            {item.notes}
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">{dict.quantity}:</span>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(idx, parseInt(e.target.value) || 1)}
                              className="w-16 px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white text-center font-bold"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'form' && (
            <form onSubmit={handleFormSubmit} id="quote-form" className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
                {dict.quoteFormTitle}
              </h3>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {dict.clientName} *
                </label>
                <div className="relative">
                  <User className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${lang === 'ar' ? 'right-3' : 'left-3'}`} />
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={lang === 'ar' ? 'م. عبدالله القحطاني' : 'Full Name'}
                    className={`w-full py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white ${lang === 'ar' ? 'pr-10 pl-3' : 'pl-10 pr-3'}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {dict.phoneLabel} *
                </label>
                <div className="relative">
                  <Phone className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${lang === 'ar' ? 'right-3' : 'left-3'}`} />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={dict.phonePlaceholder}
                    className={`w-full py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white ${lang === 'ar' ? 'pr-10 pl-3' : 'pl-10 pr-3'}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {dict.cityLabel} *
                </label>
                <div className="relative">
                  <MapPin className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${lang === 'ar' ? 'right-3' : 'left-3'}`} />
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={dict.cityPlaceholder}
                    className={`w-full py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white ${lang === 'ar' ? 'pr-10 pl-3' : 'pl-10 pr-3'}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {dict.projectTypeLabel}
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value as ProjectType)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                >
                  <option value="residential">{dict.projectResidential}</option>
                  <option value="commercial">{dict.projectCommercial}</option>
                  <option value="contracting">{dict.projectContracting}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {dict.additionalNotesLabel}
                </label>
                <textarea
                  rows={3}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder={dict.additionalNotesPlaceholder}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white resize-none"
                />
              </div>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center py-12 space-y-6">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{dict.successTitle}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{dict.successMessage}</p>
                <div className="inline-block px-4 py-2 bg-amber-50 dark:bg-amber-950/45 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-700 dark:text-amber-300 text-lg font-mono font-bold">
                  {submittedRef}
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}?text=${generateWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm shadow-lg transition-all"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>{dict.sendViaWhatsApp}</span>
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        {cart.length > 0 && step !== 'success' && (
          <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-4">
            {step === 'form' ? (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="px-5 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                {lang === 'ar' ? 'العودة للسلة' : 'Back to Cart'}
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                {dict.close}
              </button>
            )}

            {step === 'cart' ? (
              <button
                onClick={() => setStep('form')}
                className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs shadow-md transition-all"
              >
                <span>{lang === 'ar' ? 'متابعة لطلب العرض' : 'Proceed to Request'}</span>
                <Send className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              <button
                type="submit"
                form="quote-form"
                className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs shadow-md transition-all"
              >
                <span>{dict.submitQuoteRequest}</span>
                <Send className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
