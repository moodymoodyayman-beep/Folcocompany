import React, { useState } from 'react';
import { Product, QuoteRequest, CompanySettings, Language, CategoryType, QuoteStatus } from '../types';
import { t } from '../translations';
import { Plus, Edit, Trash2, CheckCircle, Clock, XCircle, Send, Settings, Package, FileText, Eye, Save, X } from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  quotes: QuoteRequest[];
  onUpdateQuotes: (quotes: QuoteRequest[]) => void;
  settings: CompanySettings;
  onUpdateSettings: (settings: CompanySettings) => void;
  lang: Language;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  onUpdateProducts,
  quotes,
  onUpdateQuotes,
  settings,
  onUpdateSettings,
  lang,
  onClose,
}) => {
  const dict = t[lang];
  const [activeTab, setActiveTab] = useState<'products' | 'quotes' | 'settings'>('products');

  // Product modal state for add/edit
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Quote detail modal state
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);

  // Settings form state
  const [currentSettings, setCurrentSettings] = useState<CompanySettings>(settings);

  // Product form fields
  const [formNameAr, setFormNameAr] = useState('');
  const [formNameEn, setFormNameEn] = useState('');
  const [formCategory, setFormCategory] = useState<CategoryType>('automatic_doors');
  const [formDescAr, setFormDescAr] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [formPrice, setFormPrice] = useState('3000');
  const [formImage, setFormImage] = useState('/src/assets/images/category_automatic_doors_1796833566732.jpg');

  const openAddProduct = () => {
    setEditingProduct(null);
    setFormNameAr('');
    setFormNameEn('');
    setFormCategory('automatic_doors');
    setFormDescAr('');
    setFormDescEn('');
    setFormPrice('3000');
    setFormImage('/src/assets/images/category_automatic_doors_1796833566732.jpg');
    setIsProductModalOpen(true);
  };

  const openEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setFormNameAr(prod.nameAr);
    setFormNameEn(prod.nameEn);
    setFormCategory(prod.category);
    setFormDescAr(prod.descriptionAr);
    setFormDescEn(prod.descriptionEn);
    setFormPrice(prod.startingPriceSar?.toString() || '3000');
    setFormImage(prod.images[0] || '/src/assets/images/category_automatic_doors_1796833566732.jpg');
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formPrice) || 0;
    if (editingProduct) {
      const updated = products.map((p) => 
        p.id === editingProduct.id
          ? {
              ...p,
              nameAr: formNameAr,
              nameEn: formNameEn,
              category: formCategory,
              descriptionAr: formDescAr,
              descriptionEn: formDescEn,
              startingPriceSar: priceNum,
              images: [formImage],
            }
          : p
      );
      onUpdateProducts(updated);
    } else {
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        nameAr: formNameAr,
        nameEn: formNameEn,
        category: formCategory,
        descriptionAr: formDescAr,
        descriptionEn: formDescEn,
        specsAr: ['مواصفات قياسية معتمدة', 'ضمان شامل'],
        specsEn: ['Standard certified specs', 'Full warranty'],
        colorsAr: ['فضي', 'أسود'],
        colorsEn: ['Silver', 'Black'],
        images: [formImage],
        startingPriceSar: priceNum,
        isVisible: true,
        createdAt: new Date().toISOString(),
      };
      onUpdateProducts([newProd, ...products]);
    }
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا المنتج؟' : 'Are you sure you want to delete this product?')) {
      onUpdateProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleToggleVisibility = (id: string) => {
    onUpdateProducts(
      products.map((p) => (p.id === id ? { ...p, isVisible: !p.isVisible } : p))
    );
  };

  const handleUpdateQuoteStatus = (quoteId: string, status: QuoteStatus) => {
    const updated = quotes.map((q) => (q.id === quoteId ? { ...q, status } : q));
    onUpdateQuotes(updated);
    if (selectedQuote && selectedQuote.id === quoteId) {
      setSelectedQuote({ ...selectedQuote, status });
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(currentSettings);
    alert(lang === 'ar' ? 'تم حفظ الإعدادات بنجاح' : 'Settings saved successfully');
  };

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen pb-20 transition-colors">
      
      {/* Dashboard Top Navigation / Header */}
      <div className="bg-slate-900 text-white py-8 px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{dict.adminDashboard}</h1>
            <p className="text-xs text-slate-400 mt-1">{lang === 'ar' ? 'إدارة منتجات شركة فولكو وطلبات عروض الأسعار الواردة من العملاء' : 'Manage Folco products and incoming quote requests'}</p>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-colors self-start md:self-auto"
          >
            {lang === 'ar' ? 'العودة للموقع الرئيسي' : 'Back to Website'}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{dict.tabProducts} ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'quotes'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{dict.tabQuotes} ({quotes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'settings'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>{dict.tabSettings}</span>
          </button>
        </div>

        {/* Tab 1: Products Management */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{dict.tabProducts}</h3>
              <button
                onClick={openAddProduct}
                className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>{dict.addProduct}</span>
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs font-semibold border-b border-slate-200 dark:border-slate-800">
                      <th className="p-4">{lang === 'ar' ? 'المنتج' : 'Product'}</th>
                      <th className="p-4">{lang === 'ar' ? 'القسم' : 'Category'}</th>
                      <th className="p-4">{lang === 'ar' ? 'السعر التقديري' : 'Price'}</th>
                      <th className="p-4">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                      <th className="p-4 text-center">{lang === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img
                            src={product.images[0] || '/src/assets/images/category_automatic_doors_1796833566732.jpg'}
                            alt=""
                            className="w-12 h-12 object-cover rounded-xl shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white block">{lang === 'ar' ? product.nameAr : product.nameEn}</span>
                            <span className="text-xs text-slate-400">{product.id}</span>
                          </div>
                        </td>
                        <td className="p-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                          {product.category.replace('_', ' ').toUpperCase()}
                        </td>
                        <td className="p-4 text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                          {product.startingPriceSar ? `${product.startingPriceSar} SAR` : '-'}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleVisibility(product.id)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              product.isVisible
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                            }`}
                          >
                            {product.isVisible ? (lang === 'ar' ? 'ظاهر' : 'Visible') : (lang === 'ar' ? 'مخفي' : 'Hidden')}
                          </button>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openEditProduct(product)}
                              className="p-2 text-blue-600 bg-blue-50 dark:bg-blue-950/40 rounded-xl hover:bg-blue-100 transition-colors"
                              title={dict.editProduct}
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-2 text-red-600 bg-red-50 dark:bg-red-950/40 rounded-xl hover:bg-red-100 transition-colors"
                              title={dict.deleteProduct}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Quote Requests Management */}
        {activeTab === 'quotes' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{dict.tabQuotes}</h3>

            {quotes.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800">
                <p className="text-slate-500">{dict.noQuotes}</p>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs font-semibold border-b border-slate-200 dark:border-slate-800">
                        <th className="p-4">{lang === 'ar' ? 'المرجع' : 'Reference'}</th>
                        <th className="p-4">{lang === 'ar' ? 'العميل' : 'Client'}</th>
                        <th className="p-4">{lang === 'ar' ? 'المدينة / المشروع' : 'City / Project'}</th>
                        <th className="p-4">{lang === 'ar' ? 'المنتجات' : 'Items'}</th>
                        <th className="p-4">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                        <th className="p-4 text-center">{lang === 'ar' ? 'التفاصيل' : 'Details'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                      {quotes.map((q) => (
                        <tr key={q.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                          <td className="p-4 font-mono font-bold text-amber-600 dark:text-amber-400">
                            {q.referenceNumber}
                          </td>
                          <td className="p-4">
                            <span className="font-bold text-slate-900 dark:text-white block">{q.clientName}</span>
                            <span className="text-xs text-slate-500 dir-ltr" dir="ltr">{q.phone}</span>
                          </td>
                          <td className="p-4 text-xs">
                            <span className="font-medium text-slate-900 dark:text-white block">{q.city}</span>
                            <span className="text-slate-400">{q.projectType}</span>
                          </td>
                          <td className="p-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
                            {q.items.length} {lang === 'ar' ? 'منتج' : 'items'}
                          </td>
                          <td className="p-4">
                            <select
                              value={q.status}
                              onChange={(e) => handleUpdateQuoteStatus(q.id, e.target.value as QuoteStatus)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                q.status === 'new' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                q.status === 'under_review' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                q.status === 'quote_sent' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                q.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                'bg-red-50 text-red-700 border-red-200'
                              }`}
                            >
                              <option value="new">{dict.statusNew}</option>
                              <option value="under_review">{dict.statusUnderReview}</option>
                              <option value="quote_sent">{dict.statusQuoteSent}</option>
                              <option value="completed">{dict.statusCompleted}</option>
                              <option value="cancelled">{dict.statusCancelled}</option>
                            </select>
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => setSelectedQuote(q)}
                              className="p-2 text-slate-600 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 transition-colors"
                              title={dict.customerDetails}
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Company Settings */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">{dict.tabSettings}</h3>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'اسم الشركة (بالعربية)' : 'Company Name (Arabic)'}
                </label>
                <input
                  type="text"
                  value={currentSettings.companyNameAr}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, companyNameAr: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'رقم الهاتف المباشر' : 'Direct Phone'}
                </label>
                <input
                  type="text"
                  value={currentSettings.phone}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, phone: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'رقم الواتساب (للتواصل السريع)' : 'WhatsApp Number'}
                </label>
                <input
                  type="text"
                  value={currentSettings.whatsapp}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, whatsapp: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  value={currentSettings.email}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, email: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'عنوان المقر بالدمام' : 'Dammam Address'}
                </label>
                <input
                  type="text"
                  value={currentSettings.addressAr}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, addressAr: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'السجل التجاري' : 'Commercial Register'}
                </label>
                <input
                  type="text"
                  value={currentSettings.commercialRegister || ''}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, commercialRegister: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'الرقم الضريبي' : 'VAT Number'}
                </label>
                <input
                  type="text"
                  value={currentSettings.vatNumber || ''}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, vatNumber: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'رقم الآيبان (IBAN)' : 'IBAN'}
                </label>
                <input
                  type="text"
                  value={currentSettings.iban || ''}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, iban: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'اسم البنك' : 'Bank Name'}
                </label>
                <input
                  type="text"
                  value={currentSettings.bankName || ''}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, bankName: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'رقم السويفت (Swift Code)' : 'Swift Code'}
                </label>
                <input
                  type="text"
                  value={currentSettings.swiftCode || ''}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, swiftCode: e.target.value })}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs shadow-md transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>{dict.save}</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* Product Add/Edit Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingProduct ? dict.editProduct : dict.addProduct}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'اسم المنتج (بالعربية)' : 'Product Name (Arabic)'}
                </label>
                <input
                  type="text"
                  required
                  value={formNameAr}
                  onChange={(e) => setFormNameAr(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'اسم المنتج (بالإنجليزية)' : 'Product Name (English)'}
                </label>
                <input
                  type="text"
                  required
                  value={formNameEn}
                  onChange={(e) => setFormNameEn(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'القسم' : 'Category'}
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as CategoryType)}
                  className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                >
                  <option value="automatic_doors">{dict.automaticDoors}</option>
                  <option value="glass">{dict.glass}</option>
                  <option value="aluminum">{dict.aluminum}</option>
                  <option value="iron_steel">{dict.ironSteel}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'الوصف (بالعربية)' : 'Description (Arabic)'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={formDescAr}
                  onChange={(e) => setFormDescAr(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'الوصف (بالإنجليزية)' : 'Description (English)'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={formDescEn}
                  onChange={(e) => setFormDescEn(e.target.value)}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'السعر التقديري (ريال سعودي)' : 'Starting Price (SAR)'}
                </label>
                <input
                  type="number"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'رابط الصورة' : 'Image URL'}
                </label>
                <input
                  type="text"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 rounded-xl"
                >
                  {dict.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs shadow-md"
                >
                  {dict.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quote Detail Modal */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-amber-600">{selectedQuote.referenceNumber}</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedQuote.clientName}</h3>
              </div>
              <button onClick={() => setSelectedQuote(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                <div>
                  <span className="text-slate-400 block">{dict.phoneLabel}</span>
                  <span className="font-bold text-slate-900 dark:text-white dir-ltr" dir="ltr">{selectedQuote.phone}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">{dict.cityLabel}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{selectedQuote.city}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">{lang === 'ar' ? 'المنتجات المطلوبة' : 'Requested Items'}</h4>
                <div className="space-y-2">
                  {selectedQuote.items.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs flex justify-between items-center">
                      <span>{idx + 1}. {lang === 'ar' ? item.product.nameAr : item.product.nameEn} (الكمية: {item.quantity})</span>
                      {item.approxWidth && <span className="text-amber-600">{item.approxWidth}</span>}
                    </div>
                  ))}
                </div>
              </div>

              {selectedQuote.additionalNotes && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-1">{dict.additionalNotesLabel}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl">{selectedQuote.additionalNotes}</p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedQuote(null)}
                className="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-semibold"
              >
                {dict.close}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
