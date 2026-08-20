import React from 'react';
import { Home, Menu, Heart, PackageCheck, ShoppingBag } from 'lucide-react';
import { CategoryType } from '../types';

interface BottomNavProps {
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  cartCount: number;
  favoritesCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
  onOpenOrders: () => void;
  onOpenCatalog: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeCategory,
  onSelectCategory,
  cartCount,
  favoritesCount,
  ordersCount,
  onOpenCart,
  onOpenFavorites,
  onOpenOrders,
  onOpenCatalog,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B0F17]/95 backdrop-blur-md border-t border-slate-800 px-2 py-1.5 sm:hidden shadow-2xl">
      <div className="grid grid-cols-5 gap-1 text-center">
        {/* Home */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors cursor-pointer ${
            activeCategory === 'all' ? 'text-purple-400 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Bosh sahifa</span>
        </button>

        {/* Katalog */}
        <button
          onClick={onOpenCatalog}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-slate-400 hover:text-purple-400 transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Katalog</span>
        </button>

        {/* Saralanganlar (Favorites) */}
        <button
          onClick={onOpenFavorites}
          className="relative flex flex-col items-center justify-center py-1 rounded-xl text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
        >
          <div className="relative">
            <Heart className={`w-5 h-5 mb-0.5 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-slate-900">
                {favoritesCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">Saralangan</span>
        </button>

        {/* Orders */}
        <button
          onClick={onOpenOrders}
          className="relative flex flex-col items-center justify-center py-1 rounded-xl text-slate-400 hover:text-purple-400 transition-colors cursor-pointer"
        >
          <div className="relative">
            <PackageCheck className="w-5 h-5 mb-0.5" />
            {ordersCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-purple-600 text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-slate-900">
                {ordersCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">Buyurtma</span>
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1 rounded-xl text-slate-300 hover:text-purple-400 cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-0.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-purple-600 text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-slate-900">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold text-purple-400">Savat</span>
        </button>
      </div>
    </div>
  );
};
