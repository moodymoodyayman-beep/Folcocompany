import React, { useState } from 'react';
import { Product, CategoryType, Language } from '../types';
import { t } from '../translations';
import { Search, SlidersHorizontal, Eye, Plus, Check, Sparkles } from 'lucide-react';

interface CatalogProps {
  products: Product[];
  lang: Language;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  selectedCategoryProp?: CategoryType | 'all';
}

export const Catalog: React.FC<CatalogProps> = ({
  products,
  lang,
  onSelectProduct,
  onAddToCart,
  selectedCategoryProp = 'all',
}) => {
  const dict = t[lang];
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>(selectedCategoryProp);

  React.useEffect(() => {
    setSelectedCategory(selectedCategoryProp);
  }, [selectedCategoryProp]);
  const [searchQuery, setSearchQuery] = useState('');
  const [addedIds, setAddedIds] = useState<{ [key: string]: boolean }>({});

  const categories: { id: CategoryType | 'all'; labelAr: string; labelEn: string }[] = [
    { id: 'all', labelAr: dict.allCategories, labelEn: 'All Categories' },
    { id: 'automatic_doors', labelAr: dict.automaticDoors, labelEn: 'Automatic Doors' },
    { id: 'glass', labelAr: dict.glass, labelEn: 'Glass Facades' },
    { id: 'aluminum', labelAr: dict.aluminum, labelEn: 'Aluminum Systems' },
    { id: 'iron_steel', labelAr: dict.ironSteel, labelEn: 'Iron & Steel' },
  ];

  const filteredProducts = products.filter((p) => {
    if (!p.isVisible) return false;
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const name = (lang === 'ar' ? p.nameAr : p.nameEn).toLowerCase();
    const desc = (lang === 'ar' ? p.descriptionAr : p.descriptionEn).toLowerCase();
    const matchesSearch = name.includes(q) || desc.includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <section id="catalog" className="py-16 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold text-sm mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'ar' ? 'كتالوج المنتجات والأنظمة' : 'Products & Systems Catalog'}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {lang === 'ar' ? 'حلول معمارية مبتكرة لجميع مشاريعك' : 'Innovative Architectural Solutions for Your Projects'}
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={dict.searchPlaceholder}
              className={`w-full py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-600 transition-all ${lang === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
            />
          </div>
        </div>

        {/* Category Filter Tabs (Interactive buttons) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-600/50'
                }`}
              >
                {lang === 'ar' ? cat.labelAr : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-base">
              {lang === 'ar' ? 'لم يتم العثور على منتجات مطابقة لبحثك.' : 'No products found matching your search.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isAdded = addedIds[product.id];
              return (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Product Image Frame */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={product.images[0] || '/src/assets/images/category_automatic_doors_1796833566732.jpg'}
                      alt={lang === 'ar' ? product.nameAr : product.nameEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Category Badge (Clean unboxed text metadata) */}
                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium px-3 py-1 rounded-lg">
                      {lang === 'ar' ? (
                        product.category === 'automatic_doors' ? 'أبواب أوتوماتيكية' :
                        product.category === 'glass' ? 'زجاج' :
                        product.category === 'aluminum' ? 'ألمنتال' : 'حديد وصلب'
                      ) : (
                        product.category.replace('_', ' ').toUpperCase()
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {lang === 'ar' ? product.nameAr : product.nameEn}
                    </h3>
                    
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 flex-grow">
                      {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
                    </p>

                    {/* Price & Actions */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 mt-auto">
                      <div>
                        <span className="text-[11px] text-slate-400 block">{lang === 'ar' ? 'يبدأ من' : 'Starts from'}</span>
                        <span className="text-base font-bold text-slate-900 dark:text-white tabular-nums">
                          {product.startingPriceSar ? `${product.startingPriceSar.toLocaleString()} SAR` : dict.priceOnRequest}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProduct(product);
                          }}
                          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                          title={dict.viewDetails}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={(e) => handleQuickAdd(product, e)}
                          className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                            isAdded
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>{lang === 'ar' ? 'تمت الإضافة' : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>{lang === 'ar' ? 'طلب سعر' : 'Quote'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
