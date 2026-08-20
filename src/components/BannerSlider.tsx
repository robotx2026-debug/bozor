import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Award, ShieldCheck, Zap, Gamepad2, ArrowRight } from 'lucide-react';
import { CategoryType } from '../types';

interface BannerSliderProps {
  onSelectCategory: (cat: CategoryType, search?: string) => void;
  onOpenGiveawayModal: () => void;
}

export const BannerSlider: React.FC<BannerSliderProps> = ({
  onSelectCategory,
  onOpenGiveawayModal,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Cobalt, Gentra, Nexia 3 Uchun Original Zapchastlar!",
      subtitle: "GM Svechalar, Bosch Kolodkalar, Castrol 5W-30 Motor Moyi, LED Faralar va EVA Poliklar zavod narxida!",
      badge: "🚗 AVTO ZAPCHASTLAR",
      badgeColor: "bg-cyan-400 text-black",
      bgGradient: "from-[#0A1128] via-[#101F42] to-[#0369A1]",
      ctaText: "Zapchastlarni Tanlash",
      action: () => onSelectCategory('auto'),
      image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80",
      extraInfo: "Original GM & Bosch kafolati",
    },
    {
      id: 2,
      title: "Granit Qozonlar, Aerogril & Uy-Ro'zg'or Buyumlari (-55%)",
      subtitle: "Nemis sifatidagi Hoffmann qozonlar to'plami, Philips bug'li dazmol, robot changyutgich va chinni idishlar!",
      badge: "🏡 UY-RO'ZG'OR VA OSHXONA",
      badgeColor: "bg-emerald-400 text-black",
      bgGradient: "from-[#064E3B] via-[#047857] to-[#0D9488]",
      ctaText: "Uy Buyumlarini Ko'rish",
      action: () => onSelectCategory('home'),
      image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop&q=80",
      extraInfo: "0% Bo'lib to'lash rejasi mavjud",
    },
    {
      id: 3,
      title: "Fransiya & Dubay Parfyumeriya Kolleksiyasi (-50%)",
      subtitle: "Baccarat Rouge 540, Dior Sauvage, Tom Ford, Creed Aventus, Lattafa Khamrah va ayollar spreylari.",
      badge: "✨ ELITA ATIRLARI",
      badgeColor: "bg-purple-300 text-purple-950",
      bgGradient: "from-[#3B0764] via-[#581C87] to-[#7E22CE]",
      ctaText: "Atirlarni Ko'rish",
      action: () => onSelectCategory('beauty'),
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80",
      extraInfo: "72 soatgacha mustahkam shleyf",
    },
    {
      id: 4,
      title: "PUBG Mobile 120 FPS Gaming Telefonlar",
      subtitle: "Snapdragon 8 Gen 3, o'rnatilgan aktiv kuller parrak va triggerlar bilan qotmasdan o'ynang!",
      badge: "🎮 KIBERSPORT TANLOVI",
      badgeColor: "bg-amber-400 text-black",
      bgGradient: "from-[#1E1B4B] via-[#312E81] to-[#4338CA]",
      ctaText: "Gaming Modellarni Ko'rish",
      action: () => onSelectCategory('phones', 'PUBG'),
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=80",
      extraInfo: "Aloqa: +998 50 101 66 09",
    },
    {
      id: 5,
      title: "iPhone 17 Pro Max & Chevrolet Cobalt Yutuqlari!",
      subtitle: "Har bir xaridingiz uchun rasmiy omadli lotereya chiptasi bepul beriladi.",
      badge: "🎁 YUTUQLI AKSIYA",
      badgeColor: "bg-amber-300 text-purple-950 font-black",
      bgGradient: "from-[#831843] via-[#9F1239] to-[#6B21A8]",
      ctaText: "Aksiya Shartlarini Ko'rish",
      action: onOpenGiveawayModal,
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80",
      extraInfo: "Andijon viloyati Oltinko'l tumani",
    },
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  // Quick category shortcuts / stories bar below banner
  const quickStories = [
    { label: "PUBG 120 FPS", cat: 'phones' as CategoryType, keyword: 'PUBG', icon: "🎮", highlight: true },
    { label: "Smartfonlar", cat: 'phones' as CategoryType, icon: "📱" },
    { label: "Elektronika", cat: 'electronics' as CategoryType, icon: "💻" },
    { label: "Kiyim-kechak", cat: 'clothing' as CategoryType, icon: "👕" },
    { label: "Poyabzallar", cat: 'footwear' as CategoryType, icon: "👟" },
    { label: "Go'zallik", cat: 'beauty' as CategoryType, icon: "💄" },
    { label: "Uy-ro'zg'or", cat: 'home' as CategoryType, icon: "🏡" },
    { label: "Avtotovarlar", cat: 'auto' as CategoryType, icon: "🚗" },
    { label: "Qurilish mollari", cat: 'construction' as CategoryType, icon: "🏗️" },
    { label: "Soatlar", cat: 'watches' as CategoryType, icon: "⌚" },
    { label: "Chegirmalar", cat: 'discount70' as CategoryType, icon: "🔥", highlight: true },
  ];

  return (
    <div className="space-y-4">
      {/* Main Banner Slider */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg group">
        <div className={`bg-gradient-to-r ${slide.bgGradient} text-white transition-all duration-500 min-h-[220px] sm:min-h-[280px] md:min-h-[320px] flex items-center`}>
          <div className="max-w-7xl mx-auto px-5 sm:px-10 py-6 sm:py-8 w-full flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left Content */}
            <div className="flex-1 space-y-3 sm:space-y-4 text-left z-10">
              <div className="flex items-center gap-2">
                <span className={`${slide.badgeColor} font-black text-[10px] sm:text-xs px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm`}>
                  <Sparkles className="w-3.5 h-3.5" />
                  {slide.badge}
                </span>
                <span className="text-xs text-purple-200 font-medium hidden sm:inline">
                  {slide.extraInfo}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight drop-shadow-sm">
                {slide.title}
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-purple-100 max-w-xl line-clamp-2 leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={slide.action}
                  className="bg-white text-[#7000FF] hover:bg-yellow-400 hover:text-black font-extrabold px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all transform hover:scale-105 shadow-md flex items-center gap-2"
                >
                  <span>{slide.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:+998501016609"
                  className="bg-purple-900/60 hover:bg-purple-900 text-purple-100 border border-purple-400/30 font-bold px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-colors flex items-center gap-1.5 backdrop-blur-sm"
                >
                  <span>📞 +998 50 101 66 09</span>
                </a>
              </div>
            </div>

            {/* Right Image Feature */}
            <div className="hidden sm:flex relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl shrink-0 group-hover:scale-105 transition-transform duration-300">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <span className="text-[11px] font-bold text-white bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/20">
                  ⚡ 1 Kunda Bepul Yetkazish
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
          aria-label="Oldingi slayd"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
          aria-label="Keyingi slayd"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === idx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Quick Category Stories bar */}
      <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none py-1 px-1">
        {quickStories.map((story, index) => (
          <button
            key={index}
            onClick={() => onSelectCategory(story.cat, story.keyword)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all border cursor-pointer active:scale-95 ${
              story.highlight
                ? 'bg-purple-950/80 text-purple-300 border-purple-700/60 hover:bg-purple-900/90 hover:text-white shadow-md shadow-purple-950/50'
                : 'bg-[#131C2E] text-slate-300 border-slate-700/80 hover:border-purple-500 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span className="text-base">{story.icon}</span>
            <span>{story.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
