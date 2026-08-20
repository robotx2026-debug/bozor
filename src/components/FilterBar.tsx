import React from 'react';
import { CategoryType } from '../types';
import { 
  Percent, 
  Sparkles, 
  Home, 
  Car,
  ArrowUpDown,
  Zap,
  Gamepad2,
  Flame,
  CheckCircle2
} from 'lucide-react';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

interface FilterBarProps {
  activeCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  productsCount: number;
  selectedFilterTag: string | null;
  onSelectFilterTag: (tag: string | null) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeCategory,
  onSelectCategory,
  productsCount,
  selectedFilterTag,
  onSelectFilterTag,
  sortOption,
  onSortChange,
}) => {
  const filterChips = [
    { id: null, label: 'Barchasi', icon: null },
    { id: 'home', label: "🏡 Uy-ro'zg'or", icon: <Home className="w-3.5 h-3.5 text-emerald-400" /> },
    { id: 'auto', label: '🚗 Avto Zapchastlar', icon: <Car className="w-3.5 h-3.5 text-cyan-400" /> },
    { id: 'beauty', label: '✨ Parfyumeriya & Atirlar', icon: <Sparkles className="w-3.5 h-3.5 text-purple-400" /> },
    { id: '1kunda', label: '⚡ 1 kunda yetkazish', icon: <Zap className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'pubg', label: '🎮 PUBG 120 FPS', icon: <Gamepad2 className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'xit', label: '🔥 Xit savdo', icon: <Flame className="w-3.5 h-3.5 text-rose-500" /> },
    { id: 'nasiya', label: '⚡ 0% Bo\'lib to\'lash', icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> },
    { id: 'arzon', label: '🏷️ 70% Chegirma', icon: <Percent className="w-3.5 h-3.5 text-red-400" /> },
  ];

  return (
    <div className="bg-[#0D1322] border-y border-slate-800/90 py-3 px-4 sm:px-6 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        
        {/* Quick Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 md:pb-0">
          {filterChips.map((chip, idx) => {
            const isActive = selectedFilterTag === chip.id;
            return (
              <button
                key={idx}
                onClick={() => onSelectFilterTag(isActive && chip.id !== null ? null : chip.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer active:scale-95 ${
                  isActive
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-950'
                    : 'bg-[#151F33] hover:bg-[#1E2C48] text-slate-300 border-slate-700/80 hover:text-white'
                }`}
              >
                {chip.icon}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sort & Count Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <div className="text-xs text-slate-400 font-medium">
            Mavjud: <strong className="text-purple-400 font-black">{productsCount} ta</strong> mahsulot
          </div>

          <div className="flex items-center gap-1.5 bg-[#151F33] border border-slate-700/80 rounded-xl px-2.5 py-1.5 shadow-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Saralash turi"
              className="bg-transparent text-xs font-bold text-slate-200 focus:outline-none cursor-pointer [&>option]:bg-[#151F33] [&>option]:text-white"
            >
              <option value="popular">Ommabopligi bo&apos;yicha</option>
              <option value="price-asc">Narx: arzonroq</option>
              <option value="price-desc">Narx: qimmatroq</option>
              <option value="rating">Reytingi yuqori</option>
              <option value="discount">Katta chegirmali</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
