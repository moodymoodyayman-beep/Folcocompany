/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, QuoteCartItem, QuoteRequest, CompanySettings, Language, CategoryType } from './types';
import { 
  getStoredProducts, 
  saveStoredProducts, 
  getStoredQuotes, 
  saveStoredQuotes, 
  getStoredSettings, 
  saveStoredSettings, 
  getStoredCart, 
  saveStoredCart, 
  getStoredLang, 
  saveStoredLang, 
  getStoredAdminAuth, 
  saveStoredAdminAuth 
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { AboutContact } from './components/AboutContact';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLangState] = useState<Language>(getStoredLang());
  const [settings, setSettings] = useState<CompanySettings>(getStoredSettings());
  const [products, setProducts] = useState<Product[]>(getStoredProducts());
  const [quotes, setQuotes] = useState<QuoteRequest[]>(getStoredQuotes());
  const [cart, setCart] = useState<QuoteCartItem[]>(getStoredCart());
  
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(getStoredAdminAuth());
  const [activeTab, setActiveTab] = useState<'catalog' | 'about' | 'contact' | 'admin'>('catalog');
  const [selectedCatalogCategory, setSelectedCatalogCategory] = useState<CategoryType | 'all'>('all');

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  // Sync lang change
  const setLang = (newLang: Language) => {
    setLangState(newLang);
    saveStoredLang(newLang);
    document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', newLang);
  };

  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // Save handlers
  const handleUpdateProducts = (newProds: Product[]) => {
    setProducts(newProds);
    saveStoredProducts(newProds);
  };

  const handleUpdateQuotes = (newQuotes: QuoteRequest[]) => {
    setQuotes(newQuotes);
    saveStoredQuotes(newQuotes);
  };

  const handleUpdateSettings = (newSettings: CompanySettings) => {
    setSettings(newSettings);
    saveStoredSettings(newSettings);
  };

  const handleUpdateCart = (newCart: QuoteCartItem[]) => {
    setCart(newCart);
    saveStoredCart(newCart);
  };

  const handleAddToCart = (
    product: Product, 
    qty: number = 1, 
    approxWidth?: string, 
    approxHeight?: string, 
    notes?: string
  ) => {
    const existingIndex = cart.findIndex((item) => item.productId === product.id);
    let newCart = [...cart];
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += qty;
      if (approxWidth) newCart[existingIndex].approxWidth = approxWidth;
      if (approxHeight) newCart[existingIndex].approxHeight = approxHeight;
      if (notes) newCart[existingIndex].notes = notes;
    } else {
      newCart.push({
        productId: product.id,
        product,
        quantity: qty,
        approxWidth,
        approxHeight,
        notes,
      });
    }
    handleUpdateCart(newCart);
    setIsCartOpen(true);
  };

  const handleQuickAddToCart = (product: Product) => {
    handleAddToCart(product, 1);
  };

  const handleSubmitQuote = (request: QuoteRequest) => {
    const updatedQuotes = [request, ...quotes];
    handleUpdateQuotes(updatedQuotes);
    handleUpdateCart([]); // clear cart
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    saveStoredAdminAuth(true);
    setActiveTab('admin');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    saveStoredAdminAuth(false);
    setActiveTab('catalog');
  };

  // If Admin tab is active
  if (activeTab === 'admin' && isAdminLoggedIn) {
    return (
      <div className={`min-h-screen bg-slate-900 text-slate-100 ${lang === 'ar' ? 'font-sans' : ''}`}>
        <AdminDashboard
          products={products}
          onUpdateProducts={handleUpdateProducts}
          quotes={quotes}
          onUpdateQuotes={handleUpdateQuotes}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          lang={lang}
          onClose={() => setActiveTab('catalog')}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col ${lang === 'ar' ? 'font-sans' : ''}`}>
      
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        settings={settings}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminLoginOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        onAdminLogout={handleAdminLogout}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSelectCategory={(cat) => setSelectedCatalogCategory(cat)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'catalog' && (
          <>
            <Hero
              lang={lang}
              onExploreClick={() => {
                const el = document.getElementById('catalog');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <Catalog
              products={products}
              lang={lang}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              onAddToCart={handleQuickAddToCart}
              selectedCategoryProp={selectedCatalogCategory}
            />
            <AboutContact lang={lang} settings={settings} />
          </>
        )}

        {activeTab === 'about' && (
          <AboutContact lang={lang} settings={settings} />
        )}

        {activeTab === 'contact' && (
          <AboutContact lang={lang} settings={settings} />
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} settings={settings} />

      {/* Modals & Drawers */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          lang={lang}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <QuoteDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateCart={handleUpdateCart}
        lang={lang}
        settings={settings}
        onSubmitQuote={handleSubmitQuote}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        lang={lang}
        onLoginSuccess={handleAdminLoginSuccess}
      />

    </div>
  );
}
