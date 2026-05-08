import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Product } from '@/lib/products';
import { t } from '@/lib/translations';
import { ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useLanguage();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<'50ml' | '100ml'>('50ml');
  const [quantity, setQuantity] = useState(1);

  const productName = language === 'ar' ? product.nameAr : product.nameEn;
  const productNotes = language === 'ar' ? product.notesAr : product.notesEn;
  const productMood = language === 'ar' ? product.moodAr : product.moodEn;
  const price = product.prices[selectedSize];

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: productName,
      size: selectedSize,
      price,
      quantity,
    });
    toast.success(t('addedToCart', language));
    setQuantity(1);
  };

  const isRtl = language === 'ar';

  return (
    <div className={`group flex flex-col h-full transition-luxury ${isRtl ? 'text-right' : 'text-left'}`}>
      {/* Image Container */}
      <div className="relative overflow-hidden bg-[#1A1A1A] aspect-[3/4] mb-6">
        <img
          src={product.image}
          alt={productName}
          className="w-full h-full object-cover transition-luxury group-hover:scale-105"
        />
        {product.isBestSeller && (
          <div className="absolute top-4 right-4 bg-[#C9A84C] text-[#0A0A0A] px-3 py-1 text-xs font-bold uppercase tracking-widest">
            {t('bestSeller', language)}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-luxury" />
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-2xl font-semibold mb-2 text-[#F5F5F0]">{productName}</h3>
        
        <p className="text-sm text-[#B0B0A8] mb-3 leading-relaxed">{productNotes}</p>
        <p className="text-xs text-[#C9A84C] font-medium mb-6 uppercase tracking-widest">{productMood}</p>

        {/* Size & Quantity Selection */}
        <div className="mb-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#B0B0A8] uppercase tracking-widest block mb-2">
              {t('size', language)}
            </label>
            <div className="flex gap-2">
              {(['50ml', '100ml'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 py-2 px-3 text-sm font-medium transition-luxury border ${
                    selectedSize === size
                      ? 'bg-[#C9A84C] text-[#0A0A0A] border-[#C9A84C]'
                      : 'bg-transparent text-[#F5F5F0] border-[#2A2A2A] hover:bg-[#C9A84C]/20 hover:text-[#C9A84C] hover:border-[#C9A84C]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#B0B0A8] uppercase tracking-widest block mb-2">
              {t('quantity', language)}
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center border border-[#2A2A2A] hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:border-[#C9A84C] transition-luxury"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="flex-1 text-center bg-[#1A1A1A] text-[#F5F5F0] border border-[#2A2A2A] py-2 px-3 text-sm"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center border border-[#2A2A2A] hover:bg-[#C9A84C] hover:text-[#0A0A0A] hover:border-[#C9A84C] transition-luxury"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Price & Button */}
        <div className="mt-auto">
          <p className="text-lg font-semibold text-[#C9A84C] mb-4">
            {price} {t('egp', language)}
          </p>
          <Button
            onClick={handleAddToCart}
            className="w-full bg-[#C9A84C] hover:bg-[#D4B86A] text-[#0A0A0A] font-semibold uppercase tracking-widest py-3 transition-luxury flex items-center justify-center gap-2"
          >
            <ShoppingBag size={18} />
            {t('addToCart', language)}
          </Button>
        </div>
      </div>
    </div>
  );
}
