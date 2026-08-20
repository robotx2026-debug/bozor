import React from 'react';
import { Product } from '../types';
import { Star, ShoppingBag, Heart, Zap, Tag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isFavorite?: boolean;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleFavorite?: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite = false,
  onSelect,
  onAddToCart,
  onToggleFavorite,
}) => {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  };

  const monthlyPrice = product.monthlyPrice || Math.round(product.discountedPrice / 12);

  return (
    <div
      onClick={() => onSelect(product)}
      className="bg-[#131C2E] rounded-2xl border border-slate-800/90 hover:border-purple-500/80 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-950/40 transition-all duration-300 flex flex-col cursor-pointer group relative"
    >
      {/* Image & Badges Container */}
      <div className="relative aspect-[4/4] sm:aspect-[4/4] w-full bg-[#0E1524] overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="bg-red-600 text-white font-black text-[10px] px-2 py-0.5 rounded-md shadow-md flex items-center gap-0.5">
              <Tag className="w-3 h-3" /> -{product.discountPercent}%
            </span>
          )}
          {product.isSuperDeal && (
            <span className="bg-amber-400 text-black font-black text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider shadow-md">
              XIT SAVDO
            </span>
          )}
          {product.tags && product.tags.includes('PUBG 120 FPS') && (
            <span className="bg-purple-600 text-white font-black text-[9px] px-2 py-0.5 rounded-md shadow-md">
              PUBG 120 FPS
            </span>
          )}
        </div>

        {/* Wishlist Heart Button on Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onToggleFavorite) onToggleFavorite(product, e);
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 z-10 cursor-pointer ${
            isFavorite
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-black/60 backdrop-blur-xs text-slate-300 hover:text-red-400'
          }`}
          title={isFavorite ? "Saralanganlardan o'chirish" : "Saralanganlarga qo'shish"}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white text-white' : ''}`} />
        </button>

        {/* 1 Kunda Yetkazish Delivery Badge */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/75 backdrop-blur-xs px-2 py-0.5 rounded-md shadow-md text-[10px] text-emerald-400 font-bold border border-emerald-500/30">
          <Zap className="w-3 h-3 text-emerald-400 fill-emerald-400" />
          <span>1 kunda yetkazamiz</span>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1.5">
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-semibold text-purple-400 truncate max-w-[130px]">
              {product.categoryNameUz}
            </span>
            <div className="flex items-center gap-1 text-amber-400 font-bold shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-500 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-100 text-xs sm:text-sm line-clamp-2 leading-snug group-hover:text-purple-300 transition-colors h-9">
            {product.title}
          </h3>

          {/* Installment Pill (Bo'lib to'lash) */}
          <div className="pt-0.5">
            <span className="inline-block bg-amber-400/90 hover:bg-amber-400 text-black text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-md shadow-xs">
              Bo&apos;lib to&apos;lash: {formatPrice(monthlyPrice)} / oy
            </span>
          </div>
        </div>

        {/* Price & Action Button */}
        <div className="pt-2 border-t border-slate-800 flex items-end justify-between gap-2 mt-auto">
          <div className="truncate">
            {product.originalPrice > product.discountedPrice && (
              <span className="text-[11px] text-slate-500 line-through block leading-tight">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <div className="text-sm sm:text-base font-black text-white leading-tight">
              {formatPrice(product.discountedPrice)}
            </div>
          </div>

          {/* Cart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, e);
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-950/80 border border-purple-700/60 text-purple-300 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-all duration-200 shrink-0 shadow-md hover:scale-105 cursor-pointer"
            title="Savatga qo'shish"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
