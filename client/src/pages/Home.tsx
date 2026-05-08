import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { products } from '@/lib/products';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const { language } = useLanguage();
  const isRtl = language === 'ar';
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqItems = [
    {
      q: t('faqQ1', language),
      a: t('faqA1', language),
    },
    {
      q: t('faqQ2', language),
      a: t('faqA2', language),
    },
    {
      q: t('faqQ3', language),
      a: t('faqA3', language),
    },
    {
      q: t('faqQ4', language),
      a: t('faqA4', language),
    },
  ];

  return (
    <div className={`min-h-screen bg-[#0A0A0A] text-[#F5F5F0] ${isRtl ? 'rtl' : 'ltr'}`}>
      <Header />

      {/* Hero Section */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/manus-storage/hero-collection_7e5d0e0c.jfif)',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/40 z-0" />

        {/* New Collection Banner */}
        <div className="absolute top-24 left-0 right-0 flex justify-center z-20">
          <div className="bg-[#C9A84C]/20 border border-[#C9A84C]/50 px-6 py-2 rounded-full backdrop-blur-sm">
            <p className="text-[#C9A84C] text-xs font-bold uppercase tracking-widest">
              ✨ {t('newCollection', language)}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container text-center space-y-8 z-10 relative">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-bold text-[#F5F5F0] leading-tight drop-shadow-lg">
              AJWAA
            </h1>
            <p className="text-2xl md:text-3xl text-[#C9A84C] font-light tracking-wide drop-shadow-md">
              {t('tagline', language)}
            </p>
            <p className="text-lg text-[#E0E0D8] max-w-2xl mx-auto drop-shadow-md">
              {t('heroSubtitle', language)}
            </p>
          </div>

          <div className="flex justify-center">
            <a
              href="#collection"
              className="bg-[#C9A84C] hover:bg-[#D4B86A] text-[#0A0A0A] px-8 py-4 font-bold uppercase tracking-widest transition-luxury inline-block shadow-lg"
            >
              {t('shopNow', language)}
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
          <ChevronDown size={32} className="text-[#C9A84C] drop-shadow-md" />
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-20 md:py-32 bg-[#0A0A0A]">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className={`flex items-center gap-4 mb-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="accent-line" />
              <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F0]">{t('ourStory', language)}</h2>
            </div>

            <p className={`text-lg text-[#B0B0A8] leading-relaxed mb-8 ${isRtl ? 'text-right' : 'text-left'}`}>
              {t('storyText', language)}
            </p>

            <div className="divider-gold" />
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-20 md:py-32 bg-[#0A0A0A]">
        <div className="container">
          <div className={`flex items-center gap-4 mb-16 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="accent-line" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F0]">{t('theCollection', language)}</h2>
          </div>

          {/* Product Grid - Asymmetric Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`${
                  index === 2 ? 'md:col-span-1 lg:col-start-2' : ''
                }`}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="divider-gold" />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 md:py-32 bg-[#0A0A0A]">
        <div className="container">
          <div className={`flex items-center gap-4 mb-16 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <div className="accent-line" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F0]">{t('faqTitle', language)}</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="border border-[#2A2A2A] hover:border-[#C9A84C] transition-luxury"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className={`w-full p-6 flex items-center justify-between hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] transition-luxury ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <h3 className={`font-semibold text-[#F5F5F0] text-left ${isRtl ? 'text-right' : ''}`}>
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`text-[#C9A84C] transition-luxury ${
                      expandedFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedFaq === index && (
                  <div className={`px-6 pb-6 text-[#B0B0A8] border-t border-[#2A2A2A] ${isRtl ? 'text-right' : 'text-left'}`}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="divider-gold mt-16" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
