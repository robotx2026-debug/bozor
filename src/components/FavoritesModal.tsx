import React from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Product[];
  onRemoveFavorite: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onSelectProduct: (product: Product) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onAddToCart,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0F172A] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-800 flex flex-col max-h-[85vh] text-slate-100">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#0B0F17]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-950/80 border border-red-800/60 text-red-400 flex items-center justify-center">
              <Heart className="w-5 h-5 fill-red-500 text-red-500" />
            </div>
            <div>
              <h2 className="font-black text-white text-lg">
                Saralangan Mahsulotlar
              </h2>
              <p className="text-xs text-slate-400">
                {favorites.length} ta saqlangan mahsulot
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
          {favorites.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-red-950/60 border border-red-800/40 text-red-400 rounded-full flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-white text-base">
                Saralanganlar ro&apos;yxati bo&apos;sh
              </h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Mahsulot kartasidagi yurakcha ❤️ tugmasini bosib, yoqtirgan tovarlaringizni saqlab qo&apos;ying.
              </p>
            </div>
          ) : (
            favorites.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="bg-[#151F33] hover:bg-[#1E293B] p-3 sm:p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-3 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-14 h-14 object-cover rounded-lg bg-slate-900 border border-slate-700/80"
                  />
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white line-clamp-1">
                      {product.title}
                    </h4>
                    <span className="text-[11px] text-purple-400 font-semibold">
                      {product.categoryNameUz}
                    </span>
                    <div className="text-xs sm:text-sm font-black text-white mt-0.5">
                      {formatPrice(product.discountedPrice)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product, e);
                    }}
                    className="bg-purple-700 hover:bg-purple-600 text-white p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                    title="Savatga qo'shish"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span className="hidden sm:inline">Savatga</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFavorite(product);
                    }}
                    className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                    title="O'chirish"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
