import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { MessageCircle, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <footer className={`bg-[#0A0A0A] border-t border-[#2A2A2A] py-12 md:py-16 ${isRtl ? 'rtl' : 'ltr'}`}>
      <div className="container">
        {/* Divider */}
        <div className="divider-gold mb-12" />

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-bold text-[#C9A84C] mb-4 tracking-widest">AJWAA</h3>
            <p className="text-[#B0B0A8] text-sm leading-relaxed">
              {language === 'ar'
                ? 'عطور فاخرة مصرية. مش بتشتري عطر — بتشتري جوّك'
                : 'Luxury Egyptian fragrances. It\'s not just a scent — it\'s your vibe'}
            </p>
          </div>

          {/* Quick Links */}
          <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
            <h4 className="text-sm font-bold text-[#C9A84C] mb-4 uppercase tracking-widest">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm">
                  {t('home', language)}
                </a>
              </li>
              <li>
                <a href="#story" className="text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm">
                  {t('story', language)}
                </a>
              </li>
              <li>
                <a href="#collection" className="text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm">
                  {t('collection', language)}
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm">
                  {t('faq', language)}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
            <h4 className="text-sm font-bold text-[#C9A84C] mb-4 uppercase tracking-widest">
              {t('contactUs', language)}
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/201554960305"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm"
              >
                <MessageCircle size={16} />
                +20 155 496 0305
              </a>
              <a
                href="https://instagram.com/ajwaafregrances"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm"
              >
                <Instagram size={16} />
                @ajwaafregrances
              </a>
              <a
                href="https://facebook.com/ajwaafrgrances"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#B0B0A8] hover:text-[#C9A84C] transition-luxury text-sm"
              >
                <Facebook size={16} />
                Ajwaa Fragrances
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-gold my-8" />

        {/* Bottom */}
        <div className={`flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#B0B0A8] ${isRtl ? 'text-right' : 'text-left'}`}>
          <p>
            © 2026 Ajwaa Reserve. {t('allRightsReserved', language)}.
          </p>
          <p>
            {language === 'ar' ? 'صنع بـ ❤️ في القاهرة' : 'Made with ❤️ in Cairo'}
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/201554960305"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-lg transition-luxury z-40 flex items-center justify-center"
        title="WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </footer>
  );
}
