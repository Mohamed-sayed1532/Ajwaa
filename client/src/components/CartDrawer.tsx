import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/translations';
import { X, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CheckoutModal } from './CheckoutModal';
import { useState } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, total } = useCart();
  const { language } = useLanguage();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const isRtl = language === 'ar';

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 bottom-0 w-full max-w-md bg-[#0A0A0A] border-l border-[#2A2A2A] z-50 flex flex-col transition-luxury ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${isRtl ? 'right-0 border-l-0 border-r' : 'right-0'}`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b border-[#2A2A2A] ${isRtl ? 'flex-row-reverse' : ''}`}>
          <h2 className="text-2xl font-bold text-[#C9A84C]">{t('cart', language)}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#C9A84C] hover:text-[#0A0A0A] rounded transition-luxury"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <p className="text-center text-[#B0B0A8] py-8">{t('cartEmpty', language)}</p>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className={`flex gap-4 pb-6 border-b border-[#2A2A2A] ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#F5F5F0] mb-1">{item.name}</h3>
                    <p className="text-sm text-[#B0B0A8] mb-3">{item.size}</p>
                    <p className="text-[#C9A84C] font-semibold mb-3">
                      {item.price} {t('egp', language)}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center border border-[#2A2A2A] hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:border-[#C9A84C] transition-luxury text-xs"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, item.size, Math.max(1, parseInt(e.target.value) || 1))
                        }
                        className="w-10 text-center bg-[#1A1A1A] text-[#F5F5F0] border border-[#2A2A2A] py-1 px-2 text-xs"
                      />
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center border border-[#2A2A2A] hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:border-[#C9A84C] transition-luxury text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id, item.size)}
                    className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded transition-luxury"
                  >
                    <Trash2 size={18} className="text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#2A2A2A] p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[#B0B0A8] font-medium">{t('cartTotal', language)}:</span>
              <span className="text-2xl font-bold text-[#C9A84C]">
                {total} {t('egp', language)}
              </span>
            </div>
            <Button
              onClick={() => {
                setIsCheckoutOpen(true);
              }}
              className="w-full bg-[#C9A84C] hover:bg-[#D4B86A] text-[#0A0A0A] font-semibold uppercase tracking-widest py-3 transition-luxury"
            >
              {t('checkout', language)}
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-[#2A2A2A] text-[#F5F5F0] hover:bg-[#1A1A1A] font-semibold uppercase tracking-widest py-3 transition-luxury"
            >
              {t('continueShopping', language)}
            </Button>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onCheckoutClose={() => {
          setIsCheckoutOpen(false);
          onClose();
        }}
      />
    </>
  );
}
