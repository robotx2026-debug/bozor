import React from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  PackageCheck, 
  MapPin, 
  Truck, 
  Sparkles, 
  Menu, 
  PlusCircle, 
  Award,
  Phone,
  Zap
} from 'lucide-react';
import { CategoryType } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cartCount: number;
  favoritesCount: number;
  ordersCount: number;
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType, search?: string) => void;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
  onOpenOrders: () => void;
  onOpenCatalog: () => void;
  onOpenSellModal: () => void;
  onOpenGiveawayModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  cartCount,
  favoritesCount,
  ordersCount,
  activeCategory,
  onSelectCategory,
  onOpenCart,
  onOpenFavorites,
  onOpenOrders,
  onOpenCatalog,
  onOpenSellModal,
  onOpenGiveawayModal,
}) => {
  const navCategories: { id: CategoryType; label: string; keyword?: string; highlight?: boolean; badge?: string }[] = [
    { id: 'auto', label: '🚗 Avto Zapchastlar', highlight: true, badge: 'GM' },
    { id: 'beauty', label: '✨ Parfyumeriya & Atirlar', highlight: true, badge: 'Fransiya' },
    { id: 'home', label: "🏡 Uy-ro'zg'or & Idishlar", highlight: true, badge: 'Top 1' },
    { id: 'phones', label: '🎮 PUBG 120 FPS', keyword: 'PUBG', highlight: true, badge: '120FPS' },
    { id: 'phones', label: 'Smartfonlar' },
    { id: 'clothing', label: 'Kiyim-kechak' },
    { id: 'footwear', label: 'Poyabzal & Butsa' },
    { id: 'electronics', label: 'Elektronika' },
    { id: 'construction', label: 'Qurilish mollari' },
    { id: 'watches', label: 'Soatlar' },
    { id: 'discount70', label: 'Chegirmalar (-70%)', highlight: true, badge: '-70%' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B0F17]/95 backdrop-blur-md border-b border-slate-800 shadow-xl">
      {/* Top Utility Strip */}
      <div className="bg-[#06090F] text-slate-400 text-xs py-1.5 px-4 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs font-medium">
            <div className="flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              <span>Shahar: <strong className="text-white font-bold underline cursor-pointer">Andijon (Oltinko&apos;l)</strong></span>
            </div>
            <span className="text-slate-700 hidden md:inline">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Buyurtmangizni <strong className="text-emerald-400">1 kunda bepul</strong> yetkazib beramiz!</span>
            </div>
            <span className="text-slate-700 hidden lg:inline">|</span>
            <div className="hidden lg:flex items-center gap-1 text-amber-400 font-semibold">
              <Zap className="w-3.5 h-3.5" />
              <span>0% Foizsiz Bo&apos;lib To&apos;lash Imkoniyati</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 text-xs font-medium">
            <a 
              href="tel:+998501016609"
              className="flex items-center gap-1.5 text-purple-400 hover:text-purple-300 font-black"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+998 50 101 66 09</span>
            </a>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <button
              onClick={onOpenSellModal}
              className="text-slate-300 hover:text-purple-300 hidden sm:flex items-center gap-1 transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sotuvchi bo&apos;lish</span>
            </button>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <button
              onClick={onOpenGiveawayModal}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
            >
              <Award className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">Cobalt & iPhone 17 Yutuqlari</span>
              <span className="sm:hidden">Yutuqlar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          
          {/* Logo */}
          <div 
            onClick={() => onSelectCategory('all')} 
            className="flex items-center gap-2.5 cursor-pointer select-none shrink-0 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-700 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/50 group-hover:scale-105 transition-all">
              <ShoppingBag className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl tracking-tight text-white leading-none">
                  Shopping
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-300 to-indigo-400 font-black text-xl leading-none">
                  Market
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase mt-0.5">
                Oltinko&apos;l Bozor &bull; Dunyo #1 Do&apos;koni
              </p>
            </div>
          </div>

          {/* "Katalog" Button */}
          <button
            onClick={onOpenCatalog}
            className="bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-purple-950/60 border border-purple-500/30 shrink-0 cursor-pointer active:scale-95"
          >
            <Menu className="w-4 h-4" />
            <span className="hidden sm:inline">Katalog</span>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mahsulotlar va toifalarni qidirish (Qozon, Dazmol, Poco, Atir, Zapchast)..."
                className="w-full bg-[#131C2E] border border-slate-700/80 hover:border-slate-600 focus:border-purple-500 rounded-xl py-2.5 pl-10 pr-10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40 text-white placeholder-slate-400 transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-slate-400 hover:text-white text-xs bg-slate-700/80 rounded-full w-5 h-5 flex items-center justify-center font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            
            {/* Orders */}
            <button
              onClick={onOpenOrders}
              className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-300 hover:text-purple-400 hover:bg-slate-800/60 transition-colors relative"
              title="Buyurtmalarim"
            >
              <div className="relative">
                <PackageCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                {ordersCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-purple-600 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {ordersCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium hidden md:inline mt-0.5">Buyurtmalar</span>
            </button>

            {/* Favorites (Wishlist) */}
            <button
              onClick={onOpenFavorites}
              className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-300 hover:text-red-400 hover:bg-slate-800/60 transition-colors relative"
              title="Saralanganlar"
            >
              <div className="relative">
                <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {favoritesCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium hidden md:inline mt-0.5">Saralangan</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-purple-950/80 border border-purple-500/30 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#0B0F17]">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">Savat</span>
            </button>
          </div>
        </div>

        {/* Sub-header Categories Navigation Strip */}
        <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
              activeCategory === 'all' && !searchQuery
                ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            Barchasi
          </button>
          {navCategories.map((item, idx) => {
            const isSelected = activeCategory === item.id && (!item.keyword || searchQuery.includes(item.keyword));
            return (
              <button
                key={idx}
                onClick={() => onSelectCategory(item.id, item.keyword)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40'
                    : item.highlight
                    ? 'bg-purple-950/60 border border-purple-800/40 text-purple-300 hover:bg-purple-900/50 hover:text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] font-black px-1.5 py-0.2 rounded ${
                    isSelected ? 'bg-white text-purple-700' : 'bg-red-500 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
