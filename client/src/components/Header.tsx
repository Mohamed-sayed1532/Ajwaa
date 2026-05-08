import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { t } from '@/lib/translations';
import { ShoppingBag, Menu, X, Globe } from 'lucide-react';
import { CartDrawer } from './CartDrawer';

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const { items } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const isRtl = language === 'ar';

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#2A2A2A] ${isRtl ? 'rtl' : 'ltr'}`}>
        <div className="container flex items-center justify-between h-20">
          {/* Logo */}
          <div className={`text-2xl font-bold text-[#C9A84C] tracking-widest ${isRtl ? 'order-last' : ''}`}>
            AJWAA
          </div>

          {/* Desktop Navigation */}
          <nav className={`hidden md:flex items-center gap-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <a href="#home" className="text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('home', language)}
            </a>
            <a href="#story" className="text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('story', language)}
            </a>
            <a href="#collection" className="text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('collection', language)}
            </a>
            <a href="#faq" className="text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('faq', language)}
            </a>
          </nav>

          {/* Right Actions */}
          <div className={`flex items-center gap-4 ${isRtl ? 'order-first' : ''}`}>
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 hover:bg-[#1A1A1A] rounded transition-luxury"
              title={language === 'en' ? 'العربية' : 'English'}
            >
              <Globe size={20} className="text-[#C9A84C]" />
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-[#1A1A1A] rounded transition-luxury"
            >
              <ShoppingBag size={20} className="text-[#C9A84C]" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#C9A84C] text-[#0A0A0A] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-[#1A1A1A] rounded transition-luxury"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className={`md:hidden bg-[#1A1A1A] border-t border-[#2A2A2A] py-4 flex flex-col gap-4 ${isRtl ? 'text-right' : 'text-left'}`}>
            <a href="#home" className="px-4 text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('home', language)}
            </a>
            <a href="#story" className="px-4 text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('story', language)}
            </a>
            <a href="#collection" className="px-4 text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('collection', language)}
            </a>
            <a href="#faq" className="px-4 text-[#F5F5F0] hover:text-[#C9A84C] transition-luxury text-sm font-medium uppercase">
              {t('faq', language)}
            </a>
          </nav>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
