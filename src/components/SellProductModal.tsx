import React, { useState } from 'react';
import { Product, CategoryType, ColorOption } from '../types';
import { PlusCircle, Store } from 'lucide-react';

interface SellProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (newProduct: Product) => void;
}

export const SellProductModal: React.FC<SellProductModalProps> = ({
  isOpen,
  onClose,
  onAddProduct,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('construction');
  const [originalPrice, setOriginalPrice] = useState<number>(200000);
  const [discountedPrice, setDiscountedPrice] = useState<number>(60000);
  const [description, setDescription] = useState('');
  const [colorsInput, setColorsInput] = useState('Qora, Oq, Ko\'k');
  const [stock, setStock] = useState<number>(100);
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('+998 90 ');
  const [sellerLocation] = useState("Oltinko'l tumani markazi");
  const [selectedImagePreset, setSelectedImagePreset] = useState<string>(
    'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&auto=format&fit=crop&q=80'
  );

  if (!isOpen) return null;

  const imagePresets = [
    { label: 'Qurilish / Asbob', url: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&auto=format&fit=crop&q=80' },
    { label: 'Oyoq kiyim / Butsa', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80' },
    { label: 'Soat / Aksessuar', url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80' },
    { label: 'Elektronika', url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=80' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !discountedPrice || !sellerName || !sellerPhone) {
      alert("Iltimos, barcha zaruriy maydonlarni to'ldiring!");
      return;
    }

    const categoryNames: Record<CategoryType, string> = {
      all: 'Barcha',
      household: "Uy-ro'zg'or buyumlari",
      phones: 'Telefonlar & Smartfonlar',
      clothing: 'Kiyim-kechak & Moda',
      discount70: '-70% Chegirma',
      construction: 'Qurilish mollari',
      footwear: 'Oyoq kiyimlar & Butsalar',
      electronics: 'Elektronika & Gadjetlar',
      watches: 'Soatlar va Aksessuarlar',
      beauty: "Go'zallik va Parvarish",
      home: "Uy-ro'zg'or va Oshxona",
      auto: 'Avtotovarlar va jihozlar',
    };

    // Calculate discount percent
    const orig = Math.max(originalPrice, discountedPrice);
    const discPercent = Math.round(((orig - discountedPrice) / orig) * 100);

    // Parse colors
    const colorList: ColorOption[] = colorsInput
      .split(',')
      .map((c, idx) => {
        const trimmed = c.trim() || 'Standart';
        const colorClasses = ['bg-slate-900', 'bg-blue-600', 'bg-red-600', 'bg-emerald-600', 'bg-amber-500'];
        return {
          name: trimmed,
          code: '#333333',
          bgClass: colorClasses[idx % colorClasses.length],
        };
      });

    const newProd: Product = {
      id: `user-prod-${Date.now()}`,
      title,
      category,
      categoryNameUz: categoryNames[category] || "Boshqa",
      originalPrice: orig,
      discountedPrice,
      discountPercent: Math.max(10, discPercent),
      rating: 5.0,
      reviewsCount: 1,
      colors: colorList,
      image: selectedImagePreset,
      description: description || "Sotuvchi tomonidan taqdim etilgan kafolatli mahsulot.",
      inStock: Math.min(100, Math.max(1, stock)),
      isUserProduct: true,
      sellerName,
      sellerPhone,
      sellerLocation,
      isSuperDeal: discPercent >= 50,
    };

    onAddProduct(newProd);
    alert("Tabriklaymiz! Mahsulotingiz Shopping Market ga muvaffaqiyatli joylandi.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0F172A] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-800 my-auto text-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 p-5 text-white flex items-center justify-between rounded-t-3xl border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black shadow-md">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black">Sotuvchi Bo&apos;ling (Mahsulot Sotish)</h2>
              <p className="text-xs text-slate-300">
                O&apos;z mahsulotingizni Shopping Market platformasiga joylang!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          {/* Product Title */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">
              Mahsulot Nomi *
            </label>
            <input
              type="text"
              required
              placeholder="Masalan: Erkaklar Futbol Butsasi / M-500 Sement / Smart Soat"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium text-white placeholder-slate-500"
            />
          </div>

          {/* Category & Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Kategoriya *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryType)}
                className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-semibold text-white cursor-pointer"
              >
                <option value="household" className="bg-slate-900">🏡 Uy-ro'zg'or buyumlari</option>
                <option value="phones" className="bg-slate-900">📱 Telefonlar (iPhone, Samsung, Xiaomi...)</option>
                <option value="clothing" className="bg-slate-900">👕 Kiyim-kechak (Kostyum, Sportivka, Futbolka...)</option>
                <option value="footwear" className="bg-slate-900">👟 Oyoq kiyimlar & Butsalar</option>
                <option value="electronics" className="bg-slate-900">💻 Elektronika & Gadjetlar</option>
                <option value="beauty" className="bg-slate-900">💄 Go'zallik va Parvarish</option>
                <option value="auto" className="bg-slate-900">🚗 Avtotovarlar va Jihozlar</option>
                <option value="construction" className="bg-slate-900">🏗️ Qurilish mollari</option>
                <option value="watches" className="bg-slate-900">⌚ Soatlar & Aksessuarlar</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Ombordagi miqdori (Max 100 tagacha) *
              </label>
              <input
                type="number"
                min={1}
                max={100}
                required
                value={stock}
                onChange={(e) => setStock(parseInt(e.target.value) || 1)}
                className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-bold text-white"
              />
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#151F33] p-3 rounded-2xl border border-slate-700/80">
            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">
                Asl Narxi (so&apos;mda)
              </label>
              <input
                type="number"
                required
                value={originalPrice}
                onChange={(e) => setOriginalPrice(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-200"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-purple-300 block mb-1">
                Arzon Sotish Narxi (so&apos;mda) *
              </label>
              <input
                type="number"
                required
                value={discountedPrice}
                onChange={(e) => setDiscountedPrice(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-900 border border-purple-600/60 rounded-xl px-3 py-2 text-xs sm:text-sm font-black text-purple-300"
              />
            </div>
          </div>

          {/* Color Switchers */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">
              Mavjud Ranglar (vergul bilan):
            </label>
            <input
              type="text"
              placeholder="Qora, Oq, Ko'k, Qizil"
              value={colorsInput}
              onChange={(e) => setColorsInput(e.target.value)}
              className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">
              Batafsil ma&apos;lumot (Tavsifi):
            </label>
            <textarea
              rows={2}
              placeholder="Mahsulot haqida ma'lumotlar, holati va kafolati..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500"
            />
          </div>

          {/* Image Presets Selector */}
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">
              Mahsulot rasmini tanlang:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {imagePresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImagePreset(preset.url)}
                  className={`border rounded-xl p-1 text-left transition-all overflow-hidden cursor-pointer ${
                    selectedImagePreset === preset.url
                      ? 'border-purple-500 ring-2 ring-purple-500/40 bg-purple-950/40'
                      : 'border-slate-700 bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    className="w-full h-16 object-cover rounded-lg mb-1"
                  />
                  <span className="text-[10px] font-bold text-slate-300 block truncate text-center">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Seller Details */}
          <div className="border-t border-slate-800 pt-3 space-y-3">
            <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
              Sotuvchi Bog&apos;lanish Ma&apos;lumotlari:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Ismingiz / Do&apos;kon nomi *</label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Olimjon Usto"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Telefon raqam *</label>
                <input
                  type="text"
                  required
                  placeholder="+998 90 123 45 67"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-black py-3.5 px-4 rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-5 h-5 text-amber-300" />
            <span>Mahsulotni Sotuvga Joylash</span>
          </button>
        </form>
      </div>
    </div>
  );
};
