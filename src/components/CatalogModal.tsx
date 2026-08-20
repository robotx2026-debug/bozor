import React, { useState } from 'react';
import { CategoryType } from '../types';
import { 
  X, 
  Smartphone, 
  Tv, 
  Shirt, 
  Footprints, 
  Sparkles, 
  Home, 
  Car, 
  Hammer, 
  Watch, 
  Percent, 
  ChevronRight,
  Flame,
  Gamepad2,
  ShoppingBag
} from 'lucide-react';

interface CatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: CategoryType, searchKeyword?: string) => void;
}

interface CatalogCategory {
  id: CategoryType;
  title: string;
  icon: React.ReactNode;
  popularSearch?: string;
  subcategories: {
    title: string;
    items: { name: string; keyword?: string; categoryId?: CategoryType }[];
  }[];
}

export const CatalogModal: React.FC<CatalogModalProps> = ({
  isOpen,
  onClose,
  onSelectCategory,
}) => {
  const [activeTab, setActiveTab] = useState<CategoryType>('phones');

  if (!isOpen) return null;

  const catalogData: CatalogCategory[] = [
    {
      id: 'household',
      title: "Uy-ro'zg'or buyumlari",
      icon: <Home className="w-5 h-5 text-emerald-400" />,
      subcategories: [
        {
          title: "Oshxona va Idish-tovoqlar",
          items: [
            { name: "Granit Qozon va Tovalar to'plami (7 talik)", keyword: "Qozon" },
            { name: "Luminarc 46 talik Oq Shisha Serviz to'plami", keyword: "Serviz" },
            { name: "Tefal Choynak va Termoslar", keyword: "Choynak" },
            { name: "Zanglamas Chex pichoqlar to'plami", keyword: "Pichoq" },
          ],
        },
        {
          title: "Uy tozalash va Qulaylik",
          items: [
            { name: "360 daraja aylanuvchi Smart Shvabra", keyword: "Shvabra" },
            { name: "Turkiya 100% Paxta Sochiqlar to'plami", keyword: "Sochiq" },
            { name: "Ergonomik Ortopedik Yostiq", keyword: "Yostiq" },
            { name: "Oshxona Shkafi va Organizerlar", keyword: "Organizer" },
          ],
        },
      ],
    },
    {
      id: 'phones',
      title: 'Smartfonlar va Telefonlar',
      icon: <Smartphone className="w-5 h-5 text-purple-400" />,
      popularSearch: 'PUBG',
      subcategories: [
        {
          title: 'PUBG & Gaming Smartfonlar (120 FPS)',
          items: [
            { name: 'ZTE Nubia RedMagic 9 Pro (120 FPS)', keyword: 'RedMagic' },
            { name: 'Asus ROG Phone 8 Pro Flagship', keyword: 'ROG' },
            { name: 'Poco F6 Pro va Poco X6 Pro 5G', keyword: 'Poco' },
            { name: 'Apple iPad Mini 6 PUBG Turnir Plansheti', keyword: 'iPad' },
            { name: 'Xiaomi Black Shark Triggerli telefonlar', keyword: 'Shark' },
          ],
        },
        {
          title: 'Mashhur Brendlar',
          items: [
            { name: 'Apple iPhone (iPhone 16 Pro Max, 15, 13)', keyword: 'iPhone' },
            { name: 'Samsung Galaxy (S24 Ultra, A55, A35)', keyword: 'Samsung' },
            { name: 'Xiaomi va Redmi seriyalari', keyword: 'Xiaomi' },
            { name: 'Gaming aksessuarlar va sovutgich parraklar', keyword: 'PUBG' },
          ],
        },
      ],
    },
    {
      id: 'electronics',
      title: 'Elektronika va Maishiy texnika',
      icon: <Tv className="w-5 h-5 text-blue-400" />,
      subcategories: [
        {
          title: 'Audio va Quloqchinlar',
          items: [
            { name: 'Apple AirPods Pro 2 va Max', keyword: 'AirPods' },
            { name: 'Simsiz bluetooth quloqchinlar', keyword: 'quloqchin' },
            { name: 'JBL PartyBox va portativ karnaylar', keyword: 'JBL' },
          ],
        },
        {
          title: 'Televizorlar va Uy texnikasi',
          items: [
            { name: 'Xiaomi Smart TV 4K UHD televizorlar', keyword: 'Smart TV' },
            { name: 'Roborock aqlli robot-changyutgichlar', keyword: 'Roborock' },
            { name: 'Powerbank 30,000 mAh tezkor quvvatlash', keyword: 'PowerBank' },
          ],
        },
      ],
    },
    {
      id: 'clothing',
      title: 'Kiyim-kechak va Moda',
      icon: <Shirt className="w-5 h-5 text-rose-400" />,
      subcategories: [
        {
          title: 'Erkaklar Kiyimlari',
          items: [
            { name: 'Klassik Kostyum-Shimlar (Italian Style)', keyword: 'Kostyum' },
            { name: 'Nike Tech Fleece sportivkalar', keyword: 'Sportivka' },
            { name: 'Turkiya 100% Cotton Oversize futbolkalar', keyword: 'Futbolka' },
            { name: 'The North Face issiq qishki kurtkalar', keyword: 'Kurtka' },
            { name: 'Turk jinsi sholvarlari (Slim-fit)', keyword: 'Djinsi' },
          ],
        },
        {
          title: 'Ayollar va Bolalar Kiyimlari',
          items: [
            { name: 'Nafis kardigan va ko\'ylaklar to\'plami', keyword: 'Kardigan' },
            { name: 'Zamonaviy trench va kurtkalar', keyword: 'kurtka' },
            { name: 'Bolalar uchun issiq to\'plamlar', keyword: 'bolalar' },
          ],
        },
      ],
    },
    {
      id: 'footwear',
      title: 'Poyabzal va Butsalar',
      icon: <Footprints className="w-5 h-5 text-emerald-400" />,
      subcategories: [
        {
          title: 'Sport va Futbol Butsalari',
          items: [
            { name: 'Nike Mercurial Superfly FG/AG', keyword: 'Mercurial' },
            { name: 'Adidas Predator Elite Strikeskin', keyword: 'Predator' },
            { name: 'Nike Air Jordan 1 Retro Krossovkalar', keyword: 'Jordan' },
          ],
        },
        {
          title: 'Klassik va Kundalik Poyabzallar',
          items: [
            { name: 'Erkaklar tabiiy charm tuflisi (Derby)', keyword: 'Charm Tufli' },
            { name: 'Yozgi va kuzgi qulay krossovkalar', keyword: 'krossovka' },
          ],
        },
      ],
    },
    {
      id: 'auto',
      title: 'Avto Zapchastlar va Aksessuarlar',
      icon: <Car className="w-5 h-5 text-cyan-400" />,
      subcategories: [
        {
          title: 'Cobalt, Gentra, Nexia 3 Original Zapchastlar',
          items: [
            { name: 'GM Original Svecha to\'plami (4 dona)', keyword: 'Svecha' },
            { name: 'Bosch Professional Tormoz Kolodkalari', keyword: 'Kolodka' },
            { name: 'Castrol 5W-30 Sintetik Motor Moyi + Filtr', keyword: 'Moy' },
            { name: 'Gates Original Remen va Roliklar', keyword: 'Remen' },
            { name: 'Varta Blue Dynamic 60Ah Akkumulyator', keyword: 'Akkumulyator' },
          ],
        },
        {
          title: 'Avtotovarlar va Jihozlar',
          items: [
            { name: 'K5C Plus 140W O\'ta yorqin LED Faralar', keyword: 'LED' },
            { name: '70mai A810 4K Ultra HD Videoregistrator', keyword: '70mai' },
            { name: 'EVA 3D Romb Poliklar + Podpyatnik', keyword: 'Polik' },
            { name: 'Cardinar Ortopedik Alcantara Chexol', keyword: 'Chexol' },
            { name: 'Baseus Simsiz Portativ Kompressor Nasos', keyword: 'Nasos' },
          ],
        },
      ],
    },
    {
      id: 'beauty',
      title: 'Parfyumeriya va Go\'zallik',
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      subcategories: [
        {
          title: 'Fransiya & Dubay Parfyumlari (-50%)',
          items: [
            { name: 'Baccarat Rouge 540 Extrait (MFK Paris)', keyword: 'Baccarat' },
            { name: 'Dior Sauvage Elixir Erkaklar Atiri', keyword: 'Sauvage' },
            { name: 'Tom Ford Lost Cherry Olchali Parfyum', keyword: 'Tom Ford' },
            { name: 'Creed Aventus Qirollik Atiri', keyword: 'Creed' },
            { name: 'Lattafa Khamrah Dubay Original Atiri', keyword: 'Khamrah' },
            { name: 'Versace Eros Flame Ehtirosli Atir', keyword: 'Versace' },
            { name: 'Montale Paris Arabians Tonka', keyword: 'Montale' },
          ],
        },
        {
          title: 'Yuz, Soch va Tana Parvarishi',
          items: [
            { name: 'Victoria\'s Secret Bombshell Sprey to\'plami', keyword: 'Victoria' },
            { name: 'Koreya Cosrx Snail Mucin 4-in-1 to\'plam', keyword: 'Cosrx' },
          ],
        },
      ],
    },
    {
      id: 'construction',
      title: 'Qurilish mollari va Asboblar',
      icon: <Hammer className="w-5 h-5 text-yellow-400" />,
      subcategories: [
        {
          title: 'Asboblar va Materiallar',
          items: [
            { name: 'Akfa & Kraft 24V Drel va Perforator to\'plami', keyword: 'Drel' },
            { name: 'M-500 Sement Andijon Brand (Zavod narxi)', keyword: 'Sement' },
            { name: 'Fast-Dry 20L Fasad bo\'yog\'i va emulsiya', keyword: 'Bo\'yoq' },
          ],
        },
      ],
    },
    {
      id: 'watches',
      title: 'Soatlar va Aksessuarlar',
      icon: <Watch className="w-5 h-5 text-indigo-400" />,
      subcategories: [
        {
          title: 'Smart va Klassik Soatlar',
          items: [
            { name: 'Smart Watch Ultra 9 Gold Edition (AMOLED)', keyword: 'Ultra 9' },
            { name: 'Curren Klassik charm tasmali erkaklar soati', keyword: 'Curren' },
          ],
        },
      ],
    },
    {
      id: 'discount70',
      title: '70% Gacha Katta Chegirmalar',
      icon: <Percent className="w-5 h-5 text-red-400" />,
      subcategories: [
        {
          title: 'Super Narxdagi Tovarlar',
          items: [
            { name: 'Barcha -70% aksiyadagi tovarlar ro\'yxati' },
            { name: 'Haftaning eng ko\'p sotilgan xitlari' },
          ],
        },
      ],
    },
  ];

  const currentCategory = catalogData.find((c) => c.id === activeTab) || catalogData[0];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-2 sm:px-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0F172A] w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden border border-slate-800 flex flex-col max-h-[85vh] text-slate-100">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-[#0B0F17]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-black shadow-md shadow-purple-950">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-black text-white text-lg sm:text-xl tracking-tight">
                Shopping Market Katalogi
              </h2>
              <p className="text-xs text-slate-400">
                1 kunda bepul yetkazib berish xizmati bilan &bull; Andijon Oltinko&apos;l
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Categories List */}
          <div className="w-1/3 sm:w-2/5 border-r border-slate-800 overflow-y-auto bg-[#0B0F17]/70 p-2 sm:p-3 space-y-1">
            {catalogData.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#151F33] text-purple-300 shadow-sm border border-purple-600/50'
                      : 'text-slate-400 hover:bg-[#151F33]/60 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="shrink-0">{cat.icon}</span>
                    <span className="truncate">{cat.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-purple-400 translate-x-0.5' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Subcategories Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0F172A] space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-white">
                  {currentCategory.title}
                </span>
              </div>
              <button
                onClick={() => {
                  onSelectCategory(currentCategory.id);
                  onClose();
                }}
                className="text-xs font-bold text-purple-400 hover:text-purple-300 hover:underline flex items-center gap-1 cursor-pointer"
              >
                Barchasini ko&apos;rish <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick PUBG Highlight button if in phones */}
            {currentCategory.id === 'phones' && (
              <div 
                onClick={() => {
                  onSelectCategory('phones', 'PUBG');
                  onClose();
                }}
                className="bg-gradient-to-r from-purple-900 to-indigo-900 border border-purple-700/60 text-white rounded-xl p-3.5 flex items-center justify-between cursor-pointer hover:opacity-95 shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-400 text-black flex items-center justify-center font-black">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-black text-sm flex items-center gap-1.5">
                      <span>PUBG 120 FPS Gaming Telefonlar</span>
                      <span className="bg-amber-400 text-black text-[10px] px-1.5 py-0.5 rounded font-black">120 FPS</span>
                    </div>
                    <p className="text-xs text-purple-200">RedMagic, ROG Phone, Poco F6 va iPad Mini</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-lg">Tanlash</span>
                </div>
              </div>
            )}

            {/* Subcategories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentCategory.subcategories.map((sub, idx) => (
                <div key={idx} className="space-y-2.5">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-purple-400">
                    {sub.title}
                  </h3>
                  <ul className="space-y-2">
                    {sub.items.map((item, iIdx) => (
                      <li key={iIdx}>
                        <button
                          onClick={() => {
                            onSelectCategory(item.categoryId || currentCategory.id, item.keyword);
                            onClose();
                          }}
                          className="text-xs sm:text-sm text-slate-300 hover:text-purple-300 hover:translate-x-1 transition-all text-left font-medium block py-0.5 cursor-pointer"
                        >
                          {item.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Banner info at bottom */}
            <div className="bg-purple-950/50 rounded-xl p-3.5 border border-purple-800/50 flex items-center justify-between text-xs text-purple-200">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Shopping Market &bull; Buyurtmangiz Oltinko&apos;ldan <strong>1 kunda</strong> bepul yetkaziladi!</span>
              </div>
              <a 
                href="tel:+998501016609" 
                className="font-black text-white bg-purple-700 px-2.5 py-1 rounded-lg hover:bg-purple-600 transition-colors shadow-xs"
              >
                📞 +998 50 101 66 09
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
