import React, { useState } from 'react';
import { Product, ColorOption } from '../types';
import { 
  Star, 
  ShieldCheck, 
  Tag, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  User, 
  Phone,
  Zap,
  CreditCard
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedColor: ColorOption, quantity: number) => void;
  onBuyNow: (product: Product, selectedColor: ColorOption, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(
    product?.colors?.[0] || null
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [installmentMonths, setInstallmentMonths] = useState<number>(12);

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0];

  const handleQtyChange = (val: number) => {
    if (isNaN(val)) return;
    const clamped = Math.max(1, Math.min(100, val));
    setQuantity(clamped);
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  };

  const totalPrice = product.discountedPrice * quantity;
  const isBulkDiscount = quantity >= 10;
  const bulkExtraDiscount = isBulkDiscount ? Math.round(totalPrice * 0.05) : 0;
  const finalPrice = totalPrice - bulkExtraDiscount;
  const monthlyCalculated = Math.round(finalPrice / installmentMonths);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0F172A] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-800 relative my-auto text-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors shadow-md cursor-pointer"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-8">
          {/* Left Column: Image Gallery & Delivery Features */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#090D16] border border-slate-800 shadow-inner">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {product.discountPercent > 0 && (
                  <span className="bg-red-600 text-white font-black text-xs px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" /> -{product.discountPercent}% CHEGIRMA
                  </span>
                )}
                {product.isSuperDeal && (
                  <span className="bg-amber-400 text-black font-black text-[10px] px-2.5 py-0.5 rounded-lg shadow-md uppercase">
                    XIT SAVDO
                  </span>
                )}
              </div>
            </div>

            {/* Delivery Info Box */}
            <div className="bg-[#151F33] border border-slate-800 rounded-2xl p-4 text-xs space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                <span>1 kunda bepul yetkazib berish</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Andijon viloyati Oltinko&apos;l markazidan eshigingiz oldigacha tezkor yetkazib beriladi. Mahsulotni ko&apos;rib, tekshirib to&apos;lov qilasiz.
              </p>
              <div className="flex items-center justify-between text-slate-300 font-semibold pt-1.5 border-t border-slate-700/60">
                <span className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> Rasmiy sifat kafolati
                </span>
                <a 
                  href="tel:+998501016609" 
                  className="text-purple-400 font-black hover:text-purple-300 flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" /> +998 50 101 66 09
                </a>
              </div>
            </div>

            {/* Seller info if custom user product */}
            {product.isUserProduct && (
              <div className="bg-[#151F33] border border-slate-800 rounded-2xl p-4 text-xs space-y-1">
                <h4 className="font-bold text-white flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-purple-400" /> Sotuvchi do&apos;koni:
                </h4>
                <p className="text-slate-200 font-semibold">{product.sellerName || 'Shopping Market Hamkori'}</p>
                <p className="text-slate-300 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-purple-400" /> {product.sellerPhone || '+998 50 101 66 09'}
                </p>
                <p className="text-slate-400">{product.sellerLocation || "Andijon, Oltinko'l tumani"}</p>
              </div>
            )}
          </div>

          {/* Right Column: Title, Installment Calculator, Color Switcher & Actions */}
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="bg-purple-950/80 text-purple-300 border border-purple-800/50 font-bold px-2.5 py-1 rounded-lg">
                  {product.categoryNameUz}
                </span>
                <div className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-slate-500 font-medium">({product.reviewsCount} sharh)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-base sm:text-lg md:text-xl font-black text-white leading-snug">
                {product.title}
              </h1>

              {/* Pricing Breakdown */}
              <div className="bg-[#151F33] p-4 rounded-2xl border border-slate-800 flex items-baseline justify-between gap-2">
                <div>
                  {product.originalPrice > product.discountedPrice && (
                    <span className="text-xs text-slate-500 line-through block font-medium">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  <div className="text-xl sm:text-2xl font-black text-white">
                    {formatPrice(product.discountedPrice)}
                    <span className="text-xs font-medium text-slate-400 ml-1">/ 1 dona</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    Omborda: {product.inStock} dona
                  </span>
                </div>
              </div>

              {/* Installment Calculator */}
              <div className="bg-[#162035] border border-amber-500/30 rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-amber-400" />
                    <span>0% Bo&apos;lib to&apos;lash rejasi:</span>
                  </span>
                  <span className="bg-amber-400 text-black font-black text-xs px-2.5 py-0.5 rounded-md shadow-xs">
                    {formatPrice(monthlyCalculated)} / oy
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {[3, 6, 12, 24].map((months) => (
                    <button
                      key={months}
                      type="button"
                      onClick={() => setInstallmentMonths(months)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        installmentMonths === months
                          ? 'bg-purple-600 text-white shadow-md shadow-purple-950'
                          : 'bg-[#0E1524] text-slate-300 border border-slate-700/80 hover:bg-slate-800'
                      }`}
                    >
                      {months} oy
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                    <span>Mavjud ranglar:</span>
                    <span className="text-purple-400 font-bold">{activeColor.name}</span>
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    {product.colors.map((color, idx) => {
                      const isSelected = activeColor.name === color.name;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedColor(color)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? 'border-purple-500 bg-purple-950/70 text-purple-200 ring-2 ring-purple-500/30 font-bold'
                              : 'border-slate-700/80 bg-[#151F33] hover:bg-slate-800 text-slate-300'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full border border-slate-600 ${color.bgClass}`} />
                          <span>{color.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    Miqdor (dona):
                  </label>
                  {quantity >= 10 && (
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
                      <Sparkles className="w-3.5 h-3.5" /> Ulguji -5% Qo&apos;shimcha Chegirma!
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-slate-700/80 rounded-xl bg-[#151F33] p-1">
                    <button
                      type="button"
                      onClick={() => handleQtyChange(quantity - 1)}
                      disabled={quantity <= 1}
                      className="w-8 h-8 rounded-lg bg-[#0F172A] border border-slate-700/80 hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center font-bold text-slate-200 transition-colors shadow-2xs cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={quantity}
                      onChange={(e) => handleQtyChange(parseInt(e.target.value))}
                      className="w-14 text-center bg-transparent font-black text-base text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleQtyChange(quantity + 1)}
                      disabled={quantity >= 100}
                      className="w-8 h-8 rounded-lg bg-[#0F172A] border border-slate-700/80 hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center font-bold text-slate-200 transition-colors shadow-2xs cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs">
                    {[1, 2, 5, 10, 20, 50].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQuantity(preset)}
                        className={`px-2.5 py-1 rounded-lg border font-bold text-[11px] transition-colors cursor-pointer ${
                          quantity === preset
                            ? 'bg-purple-600 text-white border-purple-500'
                            : 'bg-[#151F33] border-slate-700/80 hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        {preset}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Specifications / Description */}
              <div className="border-t border-slate-800 pt-3 space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Mahsulot tavsifi:
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {product.description}
                </p>

                {product.specifications && (
                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#151F33] p-3 rounded-xl border border-slate-800 mt-2">
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div key={key}>
                        <span className="text-slate-500 block">{key}:</span>
                        <strong className="text-slate-200 font-semibold">{val}</strong>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Total Calculation & Buy Actions */}
            <div className="border-t border-slate-800 pt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400 font-medium">Jami hisob ({quantity} dona):</span>
                <div className="text-right">
                  {isBulkDiscount && (
                    <span className="text-xs text-slate-500 line-through block">
                      {formatPrice(totalPrice)}
                    </span>
                  )}
                  <span className="text-xl font-black text-white">
                    {formatPrice(finalPrice)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onAddToCart(product, activeColor, quantity);
                    onClose();
                  }}
                  className="bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-300 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-purple-400" />
                  <span>Savatga qo&apos;shish</span>
                </button>

                <button
                  onClick={() => {
                    onBuyNow(product, activeColor, quantity);
                  }}
                  className="bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-lg shadow-purple-950 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>1 bosishda xarid</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
