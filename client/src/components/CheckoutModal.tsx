import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckoutClose: () => void;
}

const PAYMENT_METHODS = [
  {
    id: 'instapay',
    nameEn: 'InstaPay',
    nameAr: 'إنستا باي',
    link: 'https://ipn.eg/S/hachiman3/instapay/3ROd03',
  },
  {
    id: 'vodafone',
    nameEn: 'Vodafone Cash',
    nameAr: 'فودافون كاش',
    link: null,
  },
  {
    id: 'orange',
    nameEn: 'Orange Cash',
    nameAr: 'أورنج كاش',
    link: null,
  },
  {
    id: 'etisalat',
    nameEn: 'Etisalat Cash',
    nameAr: 'اتصالات كاش',
    link: null,
  },
  {
    id: 'cod',
    nameEn: 'Cash on Delivery (Cairo only)',
    nameAr: 'الدفع عند الاستلام (القاهرة فقط)',
    link: null,
  },
];

export function CheckoutModal({ isOpen, onClose, onCheckoutClose }: CheckoutModalProps) {
  const { items, total, clearCart } = useCart();
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  if (!isOpen) return null;

  const handlePaymentMethod = (method: typeof PAYMENT_METHODS[0]) => {
    const orderDetails = items
      .map((item) => `${item.name} (${item.size}) x${item.quantity} - ${item.price * item.quantity} ${t('egp', language)}`)
      .join('\n');

    const message = `Hello! I would like to place an order:\n\n${orderDetails}\n\nTotal: ${total} ${t('egp', language)}\n\nPayment Method: ${language === 'ar' ? method.nameAr : method.nameEn}`;

    const whatsappUrl = `https://wa.me/201554960305?text=${encodeURIComponent(message)}`;

    if (method.link) {
      window.open(method.link, '_blank');
    }

    // Always open WhatsApp
    window.open(whatsappUrl, '_blank');

    clearCart();
    toast.success(t('orderPlaced', language));
    onCheckoutClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/70 z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#0A0A0A] border border-[#2A2A2A] z-50 max-h-[90vh] overflow-y-auto ${isRtl ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b border-[#2A2A2A] sticky top-0 bg-[#0A0A0A] ${isRtl ? 'flex-row-reverse' : ''}`}>
          <h2 className="text-2xl font-bold text-[#C9A84C]">{t('checkout', language)}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#C9A84C] hover:text-[#0A0A0A] rounded transition-luxury"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Order Summary */}
          <div>
            <h3 className="text-lg font-semibold text-[#C9A84C] mb-4 uppercase tracking-widest">
              {t('orderSummary', language)}
            </h3>
            <div className={`space-y-3 pb-4 border-b border-[#2A2A2A] ${isRtl ? 'text-right' : 'text-left'}`}>
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex justify-between text-sm text-[#B0B0A8]">
                  <span>{item.name} ({item.size}) x{item.quantity}</span>
                  <span>{item.price * item.quantity} {t('egp', language)}</span>
                </div>
              ))}
              <div className="flex justify-between text-lg font-bold text-[#C9A84C] pt-3">
                <span>{t('cartTotal', language)}:</span>
                <span>{total} {t('egp', language)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="text-lg font-semibold text-[#C9A84C] mb-4 uppercase tracking-widest">
              {t('paymentMethods', language)}
            </h3>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.id}
                  onClick={() => handlePaymentMethod(method)}
                  className="w-full p-4 border border-[#2A2A2A] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 hover:text-[#C9A84C] transition-luxury text-left text-[#F5F5F0] font-medium"
                >
                  {language === 'ar' ? method.nameAr : method.nameEn}
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className={`bg-[#1A1A1A] border border-[#2A2A2A] p-4 text-sm text-[#B0B0A8] ${isRtl ? 'text-right' : 'text-left'}`}>
            <p className="mb-2 font-semibold text-[#C9A84C]">ℹ️ {language === 'ar' ? 'ملاحظة مهمة' : 'Important Note'}</p>
            <p>
              {language === 'ar'
                ? 'سيتم فتح واتساب تلقائياً لتأكيد طلبك. يرجى التأكد من تفاصيل الطلب قبل الإرسال.'
                : 'WhatsApp will open automatically to confirm your order. Please verify the order details before sending.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#2A2A2A] bg-[#0A0A0A] sticky bottom-0">
          <Button
            onClick={onClose}
            variant="outline"
            className="w-full border-[#2A2A2A] text-[#F5F5F0] hover:bg-[#1A1A1A] font-semibold uppercase tracking-widest py-3 transition-luxury"
          >
            {t('continueShopping', language)}
          </Button>
        </div>
      </div>
    </>
  );
}
