import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // =========================================================================
  // 1. AUTO PARTS & ACCESSORIES / MOSHINA ZAPCHASTLARI VA AVTOTOVARLAR
  // (Cobalt, Gentra, Nexia, Tracker, Onix, Damas uchun original ehtiyot qismlar)
  // =========================================================================
  {
    id: 'auto-part-1',
    title: 'GM Original Svecha To\'plami (Cobalt, Gentra, Nexia 3, Spark uchun 4 dona)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 280000,
    discountedPrice: 135000,
    discountPercent: 52,
    monthlyPrice: 11250,
    rating: 4.98,
    reviewsCount: 1840,
    brand: 'General Motors Original',
    tags: ['Zapchast', 'GM Original', 'Cobalt / Gentra', '-52%'],
    colors: [
      { name: 'Standart (Nickel-Iridium)', code: '#94A3B8', bgClass: 'bg-slate-400' }
    ],
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80',
    description: 'Cobalt, Gentra, Nexia 3 va Spark 1.25 motorlar uchun 100% zavodskoy GM original o\'t oldirish svechalari. Benzin sarfini kamaytiradi va qishda darhol o\'t oladi. Tel: +998 50 101 66 09.',
    inStock: 5000,
    isSuperDeal: true,
    specifications: {
      "Mos keladi": "Cobalt, Gentra, Nexia 3, Spark 1.25, Ravon R3/R4",
      "Komplekt": "4 dona original zavod qutisida",
      "Kafolat": "40,000 km kafolatlangan resurs",
      "Murojaat": "+998 50 101 66 09"
    }
  },
  {
    id: 'auto-part-2',
    title: 'Bosch Professional Tormoz Kolodkalari To\'plami (Cobalt / Gentra / Lacetti Oldi)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 360000,
    discountedPrice: 165000,
    discountPercent: 54,
    monthlyPrice: 13750,
    rating: 4.96,
    reviewsCount: 1420,
    brand: 'BOSCH Germany',
    tags: ['Zapchast', 'Tormoz kolodka', 'Ovozsiz', '1 kunda'],
    colors: [
      { name: 'Premium Ceramic Qora', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80',
    description: 'Germaniya texnologiyasi asosida ishlab chiqarilgan ovoz chiqarmaydigan (g\'ijirlamaydigan) va diskni yemaydigan keramik old tormoz kolodkalari.',
    inStock: 3200,
    isSuperDeal: true,
    specifications: {
      "Turi": "Oldingi g'ildiraklar tormoz kolodkasi",
      "Material": "Kevlar + Keramika qorishmasi",
      "O'rnatish": "Cobalt, Gentra, Nexia-3, Lacetti"
    }
  },
  {
    id: 'auto-part-3',
    title: 'Castrol Magnatec 5W-30 Dvigatel Moyi (4L) + Mannol Moy & Havo Filtrlari To\'plami',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 580000,
    discountedPrice: 290000,
    discountPercent: 50,
    monthlyPrice: 24100,
    rating: 4.99,
    reviewsCount: 2600,
    brand: 'Castrol & Mann',
    tags: ['Zapchast', 'Motor Moyi', 'Top to\'plam', '-50%'],
    colors: [
      { name: 'Oltin Kanistra 4L', code: '#EAB308', bgClass: 'bg-yellow-500' }
    ],
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&auto=format&fit=crop&q=80',
    description: '100% original sintetik Castrol 5W-30 moyi. Dvigatelni sovuqda ishga tushganda yeyilishdan asraydi. To\'plamda GM original moy filtri va havo filtri bepul beriladi.',
    inStock: 4200,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "4 Litr kanistra + 2 ta Filtr sovg'a",
      "Yopishqoqlik": "5W-30 Full Synthetic",
      "Standart": "API SP / ILSAC GF-6 (GM dexos1)"
    }
  },
  {
    id: 'auto-part-4',
    title: 'K5C Plus 140W LED Fara Lampalari (H4, H7, H1 - 6500K Kristal Oq Yorug\'lik)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 420000,
    discountedPrice: 195000,
    discountPercent: 53,
    monthlyPrice: 16250,
    rating: 4.97,
    reviewsCount: 3100,
    brand: 'Dawnknight K5C',
    tags: ['Zapchast', 'LED Fara', 'O\'ta yorqin', '1 kunda'],
    colors: [
      { name: 'Kristal Oq (6500K)', code: '#F8FAFC', bgClass: 'bg-slate-100' }
    ],
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80',
    description: 'Qarama-qarshi kelayotgan haydovchining ko\'zini qamashtirmaydigan aniq svetotenyevoy liniya (STG). Ikki mis trubkali faol kulerli sovitish tizimi. Barcha mashinalarga mos.',
    inStock: 3800,
    isSuperDeal: true,
    specifications: {
      "Quvvati": "140W (Jufti uchun)",
      "Sokit turlari": "H4 (Cobalt, Nexia, Damas), H7 (Gentra, Tracker)",
      "Yorug'lik kuchi": "25,000 Lumen"
    }
  },
  {
    id: 'auto-part-5',
    title: 'Varta Blue Dynamic 60Ah Avtomobil Akkumulyatori (Nemis Texnologiyasi)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 1100000,
    discountedPrice: 660000,
    discountPercent: 40,
    monthlyPrice: 55000,
    rating: 4.95,
    reviewsCount: 950,
    brand: 'VARTA Germany',
    tags: ['Zapchast', 'Akkumulyator', 'Kafolat 2 yil'],
    colors: [
      { name: 'Ko\'k / Qora', code: '#1E40AF', bgClass: 'bg-blue-800' }
    ],
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?w=800&auto=format&fit=crop&q=80',
    description: 'Qattiq sovuqda ham dvigatelni bir urinishda o\'t oldiruvchi ishonchli nemis akkumulyatori. 2 yillik rasmiy kafolat taloniga ega.',
    inStock: 1600,
    isSuperDeal: true,
    specifications: {
      "Sig'imi": "60 Ah (540A boshlang'ich tok)",
      "Qutb": "To'g'ri va teskari qutb mavjud",
      "Kafolat": "24 oy kafolat"
    }
  },
  {
    id: 'auto-part-6',
    title: 'EVA 3D Avtomobil Poliklari + Podpyatnik (Cobalt, Gentra, Tracker, Onix uchun)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 380000,
    discountedPrice: 185000,
    discountPercent: 51,
    monthlyPrice: 15400,
    rating: 4.93,
    reviewsCount: 3890,
    brand: 'AutoElite Polik',
    tags: ['Avtotovar', 'EVA Polik', 'O\'lchovli', '-51%'],
    colors: [
      { name: 'Qora romli Qora', code: '#000000', bgClass: 'bg-black' },
      { name: 'Qizil romli Qora', code: '#DC2626', bgClass: 'bg-red-600' },
      { name: 'Ko\'k romli Qora', code: '#2563EB', bgClass: 'bg-blue-600' },
      { name: 'Shokolad Jigarrang', code: '#78350F', bgClass: 'bg-amber-900' },
    ],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
    description: 'Mashina poliga 100% aniq tushadigan, chang va suvni ushlab qoluvchi romb shaklidagi EVA poliklar to\'plami. Metall podpyatnik sovg\'a.',
    inStock: 6500,
    isSuperDeal: true,
    specifications: {
      "Komplekt": "Oldi 2 ta + Orqa yaxlit + Bagaj opsiyasi",
      "Material": "Rossiya Premium EVA polimeri",
      "Moslik": "Cobalt, Gentra, Nexia-3, Tracker-2, Onix, Malibu-2, Damas"
    }
  },
  {
    id: 'auto-part-7',
    title: 'Gates Original Remen va Roliklar To\'plami (Gentra / Cobalt / Lacetti 1.5 & 1.6)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 450000,
    discountedPrice: 225000,
    discountPercent: 50,
    monthlyPrice: 18750,
    rating: 4.94,
    reviewsCount: 880,
    brand: 'GATES Belgium',
    tags: ['Zapchast', 'Generator Remen', 'GRM'],
    colors: [
      { name: 'Standart Qora', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80',
    description: 'Belgiya brendining mustahkam, uzilmaydigan generator va konditsioner remenlari hamda podshipnikli roliklari to\'plami.',
    inStock: 2400,
    isSuperDeal: false,
    specifications: {
      "Brend": "Gates PowerGrip",
      "Moslik": "Gentra 1.5, Cobalt 1.5, Nexia 3 1.5, Lacetti 1.6",
      "Kafolat": "60,000 km yurish kafolati"
    }
  },
  {
    id: 'auto-part-8',
    title: 'Cardinar Ortopedik Avtomobil O\'rindiq Chexollari (Havo O\'tkazuvchi Alcantara)',
    category: 'auto',
    categoryNameUz: 'Avto Zapchastlar & Jihozlar',
    originalPrice: 1200000,
    discountedPrice: 590000,
    discountPercent: 50,
    monthlyPrice: 49100,
    rating: 4.96,
    reviewsCount: 1620,
    brand: 'Cardinar Auto',
    tags: ['Avtotovar', 'Chexol', 'Alcantara', '-50%'],
    colors: [
      { name: 'Klassik Qora', code: '#18181B', bgClass: 'bg-zinc-900' },
      { name: 'Moxoviy Qora / Qizil', code: '#DC2626', bgClass: 'bg-red-600' },
      { name: 'Och Kulrang / Grafit', code: '#4B5563', bgClass: 'bg-gray-600' },
      { name: 'Kofe Jigarrang', code: '#78350F', bgClass: 'bg-amber-900' },
    ],
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80',
    description: 'Yozda terlatmaydigan va qishda sovuq o\'tkazmaydigan ortopedik yostiqli alkantara chexollar. O\'rnatish oson va qulay.',
    inStock: 3100,
    isSuperDeal: true,
    specifications: {
      "Material": "Eco-Charm + Nafas oluvchi Alcantara",
      "Komplekt": "5 ta o'rindiq uchun to'liq to'plam",
      "Moslik": "Barcha Chevrolet modellariga universal"
    }
  },
  {
    id: 'auto-1',
    title: '70mai A810 4K Ultra HD Ikki Kamerali Videoregistrator (Sony Starvis 2 Sensor)',
    category: 'auto',
    categoryNameUz: 'Avtotovarlar & Aksessuarlar',
    originalPrice: 1900000,
    discountedPrice: 1190000,
    discountPercent: 37,
    monthlyPrice: 99100,
    rating: 4.98,
    reviewsCount: 940,
    brand: '70mai (Xiaomi)',
    tags: ['4K Video', 'Tungi ko\'rish', '1 kunda'],
    colors: [
      { name: 'Matviy Qora', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
    description: 'Kechasi ham raqamlarni aniq ko\'rsatuvchi Sony Starvis 2 sensori, oldi va orqa kamera to\'plami, GPS va to\'xtash joyi 24/7 qo\'riqlash.',
    inStock: 1400,
    isSuperDeal: true,
    specifications: {
      "Sifati": "4K UHD (3840x2160) + 1080p Orqa",
      "Sensor": "Sony IMX678 STARVIS 2",
      "Kafolat": "1 Yil kafolat"
    }
  },
  {
    id: 'auto-2',
    title: 'Baseus Portativ Simsiz Avtomobil Kompressor Nasos (Raqamli Manometr)',
    category: 'auto',
    categoryNameUz: 'Avtotovarlar & Aksessuarlar',
    originalPrice: 480000,
    discountedPrice: 240000,
    discountPercent: 50,
    monthlyPrice: 20000,
    rating: 4.92,
    reviewsCount: 1650,
    brand: 'Baseus Auto',
    tags: ['Nasos', 'Simsiz', '-50%'],
    colors: [
      { name: 'Qora Metall', code: '#000000', bgClass: 'bg-black' }
    ],
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80',
    description: 'Avtomobil balonini 3 daqiqada avtomatik kerakli bosimgacha damlaydi. O\'rnatilgan kuchli fonar va powerbank funksiyasi.',
    inStock: 2700,
    isSuperDeal: true,
    specifications: {
      "Batareya": "6000 mAh Li-Ion",
      "Bosim": "0-150 PSI Avto to'xtash"
    }
  },

  // =========================================================================
  // 2. PERFUMERY & FRAGRANCES / PARFYUMERIYA VA ATIRLAR (KATALOGDA KO'P VA HAMYONBOB!)
  // =========================================================================
  {
    id: 'perfume-1',
    title: 'Maison Francis Kurkdjian Baccarat Rouge 540 Extrait de Parfum (70ml Original)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 3800000,
    discountedPrice: 1900000,
    discountPercent: 50,
    monthlyPrice: 158000,
    rating: 4.99,
    reviewsCount: 2150,
    brand: 'MFK Paris',
    tags: ['Fransuz Atiri', 'Parfyum', 'Shleyf', '-50%'],
    colors: [
      { name: 'Qizil Shisha (Extrait)', code: '#B91C1C', bgClass: 'bg-red-700' },
      { name: 'Shaffof Oltin (EDP)', code: '#EAB308', bgClass: 'bg-yellow-500' }
    ],
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80',
    description: 'Dunyoning eng mashhur va jozibador parfyumi. Amber, za\'faron va sadr daraxti notalari. Kiyimda 3-4 kungacha turg\'un saqlanadi.',
    inStock: 1200,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "70 ml Original Flakon",
      "Turi": "Extrait de Parfum (Kuchaytirilgan)",
      "Notalar": "Za'faron, Achchiq bodom, Amber, Kedr",
      "Turg'unlik": "72 soatdan ortiq"
    }
  },
  {
    id: 'perfume-2',
    title: 'Dior Sauvage Elixir Erkaklar Premium Parfumi (100ml Original France)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 2600000,
    discountedPrice: 1300000,
    discountPercent: 50,
    monthlyPrice: 108000,
    rating: 4.98,
    reviewsCount: 3400,
    brand: 'Dior',
    tags: ['Erkaklar Atiri', 'Dior Sauvage', 'Xit', '-50%'],
    colors: [
      { name: 'To\'q Ko\'k Kristal', code: '#0F172A', bgClass: 'bg-slate-900' }
    ],
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&auto=format&fit=crop&q=80',
    description: 'Jasur va o\'ziga ishongan erkaklar uchun yorqin ifor. Dolchin, muskat yong\'og\'i, kardamon va lavanda notalari bilan boyitilgan.',
    inStock: 1850,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "100 ml",
      "Turi": "Elixir Parfum Konsentrati",
      "Ishlab chiqarilgan": "Fransiya"
    }
  },
  {
    id: 'perfume-3',
    title: 'Tom Ford Lost Cherry Eau de Parfum (50ml Qizil Olcha Notalari)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 3200000,
    discountedPrice: 1600000,
    discountPercent: 50,
    monthlyPrice: 133000,
    rating: 4.97,
    reviewsCount: 1980,
    brand: 'Tom Ford',
    tags: ['Parfyum', 'Tom Ford', 'Uniseks', '-50%'],
    colors: [
      { name: 'To\'q Olcha Qizil', code: '#881337', bgClass: 'bg-rose-900' }
    ],
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&auto=format&fit=crop&q=80',
    description: 'Yetilgan shirin olcha, likyor, achchiq bodom va vanil uyg\'unlashgan xushbo\'y elita ifori. Ayollar va erkaklar uchun teng darajada mos.',
    inStock: 1400,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "50 ml",
      "Guruh": "Sharqona mevali guldasta",
      "Turg'unlik": "48 soat"
    }
  },
  {
    id: 'perfume-4',
    title: 'Creed Aventus Eau de Parfum Erkaklar Qirollik Atiri (100ml)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 3900000,
    discountedPrice: 1950000,
    discountPercent: 50,
    monthlyPrice: 162500,
    rating: 4.99,
    reviewsCount: 1720,
    brand: 'Creed',
    tags: ['Parfyum', 'Qirollik Atiri', 'Aventus', '-50%'],
    colors: [
      { name: 'Qora / Kumush Flakon', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&auto=format&fit=crop&q=80',
    description: 'Ananas, bergamot, qayin po\'stlog\'i va mushk uyg\'unligi. Muvaffaqiyatli yetakchilar uchun maxsus ifor.',
    inStock: 950,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "100 ml",
      "Ishlab chiqarilgan": "Fransiya (Creed Boutique)",
      "Notalar": "Ananas, Qora smorodina, Eman moxi"
    }
  },
  {
    id: 'perfume-5',
    title: 'Lattafa Khamrah Eau de Parfum (100ml Dubai Original Sharqona Atir)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 650000,
    discountedPrice: 280000,
    discountPercent: 57,
    monthlyPrice: 23300,
    rating: 4.98,
    reviewsCount: 4500,
    brand: 'Lattafa Perfumes Dubai',
    tags: ['Hamyonbop', 'Dubai Atiri', 'Khamrah', '-57%'],
    colors: [
      { name: 'Kristal Qahva Flakon', code: '#78350F', bgClass: 'bg-amber-900' }
    ],
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800&auto=format&fit=crop&q=80',
    description: 'Angels Share analogi sifatida dunyoni lol qoldirgan eng mashhur Dubay atiri. Dolchin, vanil, praline va xurmo ifori.',
    inStock: 5800,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "100 ml Hashamatli billur qutida",
      "Ishlab chiqarilgan": "BAA (Dubay)",
      "Turg'unlik": "48 soat kiyimda"
    }
  },
  {
    id: 'perfume-6',
    title: 'Versace Eros Flame Eau de Parfum Erkaklar Atiri (100ml Qizil Alanga)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 1500000,
    discountedPrice: 690000,
    discountPercent: 54,
    monthlyPrice: 57500,
    rating: 4.95,
    reviewsCount: 2200,
    brand: 'Versace Italy',
    tags: ['Parfyum', 'Versace', 'Eros Flame', '-54%'],
    colors: [
      { name: 'Olovrang Qizil', code: '#DC2626', bgClass: 'bg-red-600' }
    ],
    image: 'https://images.unsplash.com/photo-1583445013765-46c20c4a6772?w=800&auto=format&fit=crop&q=80',
    description: 'Sitrus, qora murch, bibariya va tonka loviyalari uyg\'unligi. Ehtirosli va jozibali italyan atiri.',
    inStock: 2400,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "100 ml",
      "Mamlakat": "Italiya (Milan)",
      "Turg'unlik": "36 soat"
    }
  },
  {
    id: 'perfume-7',
    title: 'Victoria\'s Secret Bombshell & Bare Vanilla Tana Spreyi va Parfumi To\'plami',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 380000,
    discountedPrice: 165000,
    discountPercent: 56,
    monthlyPrice: 13750,
    rating: 4.96,
    reviewsCount: 3900,
    brand: 'Victoria\'s Secret USA',
    tags: ['Ayollar Atiri', 'Bodyspray', 'Shirin ifor', '-56%'],
    colors: [
      { name: 'Pushti Bombshell', code: '#F472B6', bgClass: 'bg-pink-400' },
      { name: 'Oltin Bare Vanilla', code: '#FCD34D', bgClass: 'bg-amber-300' }
    ],
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80',
    description: 'Nafis gullar, marakuya va vanil iforiga ega eng xaridorgir ayollar spreylar to\'plami. Terini mayinlashtiradi va uzoq vaqt xushbo\'y saqlaydi.',
    inStock: 4600,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "250 ml Spray + 75 ml Mini Parfyum",
      "Ishlab chiqarilgan": "AQSH (USA)",
      "Notalar": "Binafsha, Marakuya, Vanil"
    }
  },
  {
    id: 'perfume-8',
    title: 'Montale Paris Arabians Tonka Eau de Parfum (100ml Ot Boshli Flakon)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 2100000,
    discountedPrice: 990000,
    discountPercent: 53,
    monthlyPrice: 82500,
    rating: 4.97,
    reviewsCount: 1650,
    brand: 'Montale Paris',
    tags: ['Nishevaya', 'Montale', 'Arabians Tonka', '-53%'],
    colors: [
      { name: 'Tilla / Qora Alyuminiy', code: '#D97706', bgClass: 'bg-amber-600' }
    ],
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800&auto=format&fit=crop&q=80',
    description: 'Arab otlarining kuch-qudratini ifodalovchi ud, tonka loviyalari, jigarrang shakar va atirgul notalari bilan boyitilgan eng kuchli shleyfli atir.',
    inStock: 1700,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "100 ml Alyuminiy flakon",
      "Ishlab chiqarilgan": "Fransiya",
      "Turg'unlik": "3 kundan ortiq"
    }
  },
  {
    id: 'beauty-3',
    title: 'Koreya Cosrx Snail Mucin va Gialuronik Yuz Parvarish To\'plami (4 tasi 1 da)',
    category: 'beauty',
    categoryNameUz: 'Parfyumeriya & Go\'zallik',
    originalPrice: 450000,
    discountedPrice: 198000,
    discountPercent: 56,
    monthlyPrice: 16500,
    rating: 4.94,
    reviewsCount: 4200,
    brand: 'COSRX Korea',
    tags: ['Koreys kosmetikasi', 'Yuz parvarishi', '-56%'],
    colors: [
      { name: 'Oq / Shaffof', code: '#FFFFFF', bgClass: 'bg-white border' }
    ],
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
    description: 'Yuz terisini chuqur namlantiruvchi, ajinlarni tekislovchi va dog\'larni ketkazuvchi original Koreya shilliqurti ekstrakti to\'plami.',
    inStock: 4500,
    isSuperDeal: true,
    specifications: {
      "To'plam tarkibi": "Gel, Essensiya, Krem va Ko'z atrofi kremi",
      "Mamlakat": "Janubiy Koreya (Original)"
    }
  },

  // =========================================================================
  // 3. SMARTPHONES & PUBG GAMING (120 FPS / 90 FPS)
  // =========================================================================
  {
    id: 'pubg-phone-1',
    title: 'ZTE Nubia RedMagic 9 Pro 512GB / 16GB RAM Gaming (PUBG Mobile 120 FPS)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 11500000,
    discountedPrice: 8625000,
    discountPercent: 25,
    monthlyPrice: 718750,
    rating: 4.99,
    reviewsCount: 1560,
    brand: 'Nubia RedMagic',
    tags: ['PUBG 120 FPS', 'Kibersport', '1 kunda', 'Katta savdo'],
    colors: [
      { name: 'Sleet Shaffof Qora', code: '#18181B', bgClass: 'bg-zinc-900' },
      { name: 'Snowfall Oq', code: '#F8FAFC', bgClass: 'bg-slate-100' },
      { name: 'Cyclone RGB', code: '#3B82F6', bgClass: 'bg-blue-600' },
    ],
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=80',
    description: 'PUBG Mobile o\'yini uchun maxsus yaratilgan 120 FPS kibersport smartfoni. O\'rnatilgan 20,000 RPM RGB aktiv sovitish parraklari, 520Hz sensorli trigger knopkalar va Snapdragon 8 Gen 3 protsessori. Telefon qizimaydi va lag bo\'lmaydi. Savol va buyurtma uchun: +998 50 101 66 09.',
    inStock: 1450,
    isSuperDeal: true,
    specifications: {
      "PUBG FPS": "120 FPS Ultra Smooth barqaror",
      "Kuller ventilyator": "20,000 RPM RGB Active Fan",
      "Sensorli Triggerlar": "520Hz javob tezligi (L1/R1)",
      "Protsessor": "Snapdragon 8 Gen 3 (3.3 GHz)",
      "Batareya": "6500 mAh (80W tezkor zaryad)",
      "Aloqa": "+998 50 101 66 09"
    }
  },
  {
    id: 'pubg-phone-2',
    title: 'Asus ROG Phone 8 Pro 1TB / 24GB RAM Gaming Flagship (PUBG 120 FPS)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 16000000,
    discountedPrice: 12000000,
    discountPercent: 25,
    monthlyPrice: 1000000,
    rating: 4.98,
    reviewsCount: 980,
    brand: 'ASUS ROG',
    tags: ['PUBG 120 FPS', 'Top Flagman', '1 kunda'],
    colors: [
      { name: 'Phantom Black', code: '#000000', bgClass: 'bg-black' },
    ],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    description: 'Dunyodagi eng kuchli eSports o\'yin smartfoni. 24GB operativ xotira, 1TB ichki xotira, AirTrigger ultra-tovushli sensor tugmalar va 165Hz AMOLED displey. Sovg\'aga AeroActive Cooler sovitkich beriladi. Tel: +998 50 101 66 09.',
    inStock: 920,
    isSuperDeal: true,
    specifications: {
      "PUBG FPS": "120 FPS barqaror maksimal",
      "Xotira": "24GB RAM + 1024GB UFS 4.0",
      "Displey": "6.78 dyuym 165Hz Samsung LTPO",
      "AirTrigger": "4 ta ultra-tovushli o'yin tugmasi",
      "Murojaat": "+998 50 101 66 09"
    }
  },
  {
    id: 'pubg-phone-3',
    title: 'Apple iPad Mini 6 256GB Cellular A15 Bionic (PUBG Mobile 90 FPS Turnir Plansheti)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 8800000,
    discountedPrice: 6160000,
    discountPercent: 30,
    monthlyPrice: 513000,
    rating: 4.99,
    reviewsCount: 3100,
    brand: 'Apple',
    tags: ['PUBG 90 FPS', 'Strimerlar tanlovi', '1 kunda'],
    colors: [
      { name: 'Space Gray', code: '#374151', bgClass: 'bg-gray-700' },
      { name: 'Starlight Oq', code: '#F8FAFC', bgClass: 'bg-slate-100' },
      { name: 'Purple Binafsha', code: '#A855F7', bgClass: 'bg-purple-500' },
    ],
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
    description: 'PUBG Mobile rasmiy turnirlarining rasmiy plansheti. 8.3 dyuym o\'ta qulay qo\'lga mos o\'lcham, A15 Bionic kuchli protsessor va hech qanday qizishsiz 90 FPS barqaror FPS. Aloqa: +998 50 101 66 09.',
    inStock: 2100,
    isSuperDeal: true,
    specifications: {
      "PUBG FPS": "90 FPS Doimiy Qotmasdan",
      "Protsessor": "Apple A15 Bionic 6-core",
      "Ekran": "8.3 dyuym Liquid Retina True Tone",
      "SIM-karta": "Nano-SIM + eSIM 5G",
      "Murojaat": "+998 50 101 66 09"
    }
  },
  {
    id: 'pubg-phone-4',
    title: 'Poco F6 Pro 5G 512GB / 16GB RAM Gaming Flagship (PUBG 120 FPS)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 6800000,
    discountedPrice: 4420000,
    discountPercent: 35,
    monthlyPrice: 368000,
    rating: 4.94,
    reviewsCount: 2200,
    brand: 'Xiaomi POCO',
    tags: ['PUBG 120 FPS', '120W Zaryad', '1 kunda'],
    colors: [
      { name: 'Black Velvet', code: '#18181B', bgClass: 'bg-zinc-900' },
      { name: 'White Marble', code: '#FFFFFF', bgClass: 'bg-white border' },
    ],
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&auto=format&fit=crop&q=80',
    description: 'Hamyonbop narxdagi eng kuchli PUBG Mobile 120 FPS smartfoni. Snapdragon 8 Gen 2, LiquidCool 4.0 muzlatgich sovitish tizimi va 120W giper zaryad. Tel: +998 50 101 66 09.',
    inStock: 3100,
    isSuperDeal: true,
    specifications: {
      "PUBG Mobile": "120 FPS Barqaror Freym",
      "Sovitish": "LiquidCool Technology 4.0 IceLoop",
      "Zaryadlash": "120W HyperCharge (18 daqiqada 100%)",
      "Aloqa": "+998 50 101 66 09"
    }
  },
  {
    id: 'phone-1',
    title: 'Apple iPhone 16 Pro Max 1TB Natural Titanium (Original Dual SIM)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 22000000,
    discountedPrice: 17600000,
    discountPercent: 20,
    monthlyPrice: 1466000,
    rating: 4.98,
    reviewsCount: 890,
    brand: 'Apple',
    tags: ['Top Premium', '1 kunda', 'Rasmiy Kafolat'],
    colors: [
      { name: 'Natural Titanium', code: '#A29E9A', bgClass: 'bg-stone-400' },
      { name: 'Desert Titanium', code: '#C2B29F', bgClass: 'bg-amber-200' },
      { name: 'Black Titanium', code: '#2D2D2D', bgClass: 'bg-zinc-800' },
      { name: 'White Titanium', code: '#F5F5F7', bgClass: 'bg-slate-100' },
    ],
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80',
    description: 'A18 Pro chip, 48MP Fusion kamera, Camera Control tugmasi va 1200+ dona tayyor zaxira. Rasmiy 1 yil IMEI va kafolati bilan bepul yetkazib beriladi. Aloqa: +998 50 101 66 09.',
    inStock: 1250,
    isSuperDeal: true,
    specifications: {
      "Xotira": "1 Terabayt (1024 GB)",
      "Protsessor": "Apple A18 Pro 3nm",
      "Kamera": "48 MP + 48 MP Ultra-Wide + 12 MP 5x Telephoto",
      "Kafolat": "1 Yil rasmiy servis kafolati",
      "Murojaat": "+998 50 101 66 09"
    }
  },
  {
    id: 'phone-2',
    title: 'Samsung Galaxy S24 Ultra 512GB Titanium Gray (S-Pen & Galaxy AI)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 18500000,
    discountedPrice: 13875000,
    discountPercent: 25,
    monthlyPrice: 1156000,
    rating: 4.96,
    reviewsCount: 1240,
    brand: 'Samsung',
    tags: ['Galaxy AI', '200MP Kamera', '1 kunda'],
    colors: [
      { name: 'Titanium Gray', code: '#6B7280', bgClass: 'bg-gray-500' },
      { name: 'Titanium Black', code: '#1F2937', bgClass: 'bg-zinc-900' },
      { name: 'Titanium Violet', code: '#6D28D9', bgClass: 'bg-purple-700' },
      { name: 'Titanium Yellow', code: '#EAB308', bgClass: 'bg-yellow-400' },
    ],
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=80',
    description: 'Galaxy AI sun\'iy intellekti, 200MP kamera, 100x Zoom va o\'rnatilgan S-Pen ruchka. 1 kunda yetkazib beriladi.',
    inStock: 1800,
    isSuperDeal: true,
    specifications: {
      "Xotira": "12GB RAM / 512GB ROM",
      "Protsessor": "Snapdragon 8 Gen 3 for Galaxy",
      "Ekran": "6.8 dyuym Dynamic AMOLED 2X 120Hz",
      "Aloqa": "+998 50 101 66 09"
    }
  },
  {
    id: 'phone-7',
    title: 'Poco X6 Pro 5G 512GB / 12GB RAM Gaming Smartphone (PUBG 90 FPS)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 4800000,
    discountedPrice: 3120000,
    discountPercent: 35,
    monthlyPrice: 260000,
    rating: 4.92,
    reviewsCount: 2900,
    brand: 'Xiaomi POCO',
    tags: ['Ommabop', 'PUBG 90 FPS', 'Arzon narx'],
    colors: [
      { name: 'Poco Yellow', code: '#EAB308', bgClass: 'bg-yellow-400' },
      { name: 'Black', code: '#000000', bgClass: 'bg-black' },
      { name: 'Grey', code: '#6B7280', bgClass: 'bg-gray-500' },
    ],
    image: 'https://images.unsplash.com/photo-1574944985070-8f30c4397e3c?w=800&auto=format&fit=crop&q=80',
    description: 'Dimensity 8300-Ultra o\'yin protsessori, 1.5K Flow AMOLED displey va WildBoost Optimization. PUBG uchun eng ommabop tanlov.',
    inStock: 2800,
    isSuperDeal: true,
    specifications: {
      "Protsessor": "MediaTek Dimensity 8300-Ultra",
      "Antutu ball": "1,460,000+",
      "Displey": "6.67 dyuym 1.5K 120Hz AMOLED",
      "Omborda": "2800+ dona"
    }
  },
  {
    id: 'phone-9',
    title: 'Apple iPhone 13 128GB Midnight (Rasmiy IMEI Ulangan)',
    category: 'phones',
    categoryNameUz: 'Smartfonlar & PUBG',
    originalPrice: 9200000,
    discountedPrice: 6440000,
    discountPercent: 30,
    monthlyPrice: 536000,
    rating: 4.96,
    reviewsCount: 5600,
    brand: 'Apple',
    tags: ['Xit savdo', 'Klassika', '1 kunda'],
    colors: [
      { name: 'Midnight Qora', code: '#0F172A', bgClass: 'bg-slate-900' },
      { name: 'Starlight Oq', code: '#F8FAFC', bgClass: 'bg-slate-100' },
      { name: 'Pink Pushti', code: '#F472B6', bgClass: 'bg-pink-400' },
      { name: 'Blue Ko\'k', code: '#2563EB', bgClass: 'bg-blue-600' },
    ],
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop&q=80',
    description: 'Eng xaridorgir va ishonchli iPhone modeli. A15 Bionic chip, Kinematografiya rejimi va 1 kunda yetkazib berish xizmati.',
    inStock: 5000,
    isSuperDeal: true,
    specifications: {
      "Xotira": "128 GB",
      "Protsessor": "A15 Bionic 6-core",
      "Holati": "Yangi qutida, 1 yil kafolat"
    }
  },

  // =========================================================================
  // 4. CLOTHING & FASHION / KIYIM-KECHAK VA MODA (HAMYONBOB VA SIFATLI!)
  // =========================================================================
  {
    id: 'cloth-1',
    title: 'Erkaklar Klassik Kostyum-Shim Premium Italian Style (To\'y va Marosimlar)',
    category: 'clothing',
    categoryNameUz: 'Kiyim-kechak & Moda',
    originalPrice: 1800000,
    discountedPrice: 890000,
    discountPercent: 50,
    monthlyPrice: 74000,
    rating: 4.96,
    reviewsCount: 1420,
    brand: 'Milano Tailor',
    tags: ['Premium', 'To\'y libosi', '-50%'],
    colors: [
      { name: 'To\'q Ko\'k Navy', code: '#1E3A8A', bgClass: 'bg-blue-900' },
      { name: 'Klassik Qora', code: '#000000', bgClass: 'bg-black' },
      { name: 'To\'q Kulrang', code: '#374151', bgClass: 'bg-gray-700' },
    ],
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&auto=format&fit=crop&q=80',
    description: 'Yuqori sifatli turk matosidan tikilgan klassik kostyum va shim to\'plami. G\'ijim bo\'lmaydi, qulay va kelishgan fason. Galstuk sovg\'a qilinadi.',
    inStock: 3500,
    isSuperDeal: true,
    specifications: {
      "Mato": "90% Jun (Wool) + 10% Elastan",
      "O'lchamlar": "46, 48, 50, 52, 54, 56, 58",
      "To'plam": "Pijak + Shim + Galstuk sovg'a"
    }
  },
  {
    id: 'cloth-2',
    title: 'Nike Tech Fleece Sportivka Dvoika (Xudi va Shtany To\'plami)',
    category: 'clothing',
    categoryNameUz: 'Kiyim-kechak & Moda',
    originalPrice: 650000,
    discountedPrice: 280000,
    discountPercent: 57,
    monthlyPrice: 23300,
    rating: 4.94,
    reviewsCount: 2800,
    brand: 'Nike',
    tags: ['Xit savdo', 'Sportivka', '-57%'],
    colors: [
      { name: 'Och Kulrang Melanj', code: '#9CA3AF', bgClass: 'bg-gray-400' },
      { name: 'Matviy Qora', code: '#18181B', bgClass: 'bg-zinc-900' },
      { name: 'To\'q Yashil Khaki', code: '#15803D', bgClass: 'bg-emerald-700' },
    ],
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
    description: 'Sport va kundalik kiyish uchun qulay va yumshoq Nike dvoika kostyum. Issiq, nafas oluvchi turk matosi.',
    inStock: 5200,
    isSuperDeal: true,
    specifications: {
      "Mato": "100% Turkiya Paxtasi (Fleece)",
      "O'lchamlar": "S, M, L, XL, XXL, 3XL",
      "Mavsum": "Bahor, Kuz, Qish"
    }
  },
  {
    id: 'cloth-3',
    title: 'Turkiya Premium Cotton Oversize Futbolka (100% Suprim Paxta)',
    category: 'clothing',
    categoryNameUz: 'Kiyim-kechak & Moda',
    originalPrice: 180000,
    discountedPrice: 72000,
    discountPercent: 60,
    monthlyPrice: 6000,
    rating: 4.91,
    reviewsCount: 3900,
    brand: 'Uzum Basic',
    tags: ['Super narx', '100% Paxta', '-60%'],
    colors: [
      { name: 'Oq (White)', code: '#FFFFFF', bgClass: 'bg-white border border-gray-300' },
      { name: 'Qora (Black)', code: '#000000', bgClass: 'bg-black' },
      { name: 'Bej / Krem', code: '#FEF3C7', bgClass: 'bg-amber-100' },
      { name: 'Havorang', code: '#BAE6FD', bgClass: 'bg-sky-200' },
    ],
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
    description: 'Yumshoq, yuvilganda tushib ketmaydigan va rangi o\'chmaydigan zamonaviy oversize futbolka. Barcha o\'lchamlar mavjud.',
    inStock: 8500,
    isSuperDeal: true,
    specifications: {
      "Mato": "100% Suprim Paxta (Turkiya)",
      "Fason": "Oversize / Loose fit"
    }
  },
  {
    id: 'cloth-4',
    title: 'The North Face Qishki Issiq Kurtka (Gore-Tex Suv va Shamol O\'tkazmas)',
    category: 'clothing',
    categoryNameUz: 'Kiyim-kechak & Moda',
    originalPrice: 1100000,
    discountedPrice: 495000,
    discountPercent: 55,
    monthlyPrice: 41250,
    rating: 4.95,
    reviewsCount: 1650,
    brand: 'The North Face',
    tags: ['Qishki kurtka', 'Gore-Tex', '-55%'],
    colors: [
      { name: 'Qora / Sariq Kombinatsiya', code: '#EAB308', bgClass: 'bg-yellow-500' },
      { name: 'To\'q Qora Gortex', code: '#000000', bgClass: 'bg-black' },
      { name: 'Qizil va Qora', code: '#DC2626', bgClass: 'bg-red-600' },
    ],
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&auto=format&fit=crop&q=80',
    description: 'Shamol va yomg\'irdan 100% himoya qiluvchi, ichi fluff (par) bilan to\'ldirilgan yengil va juda issiq qishki kurtka.',
    inStock: 2800,
    isSuperDeal: true,
    specifications: {
      "Material": "Gore-Tex Membrane + Down Fluff",
      "Xususiyat": "Suv va shamol o'tkazmaydi"
    }
  },
  {
    id: 'cloth-5',
    title: 'Erkaklar Turkish Denim Slim-Fit Djinsi Sholvar (Klassik & Modniy)',
    category: 'clothing',
    categoryNameUz: 'Kiyim-kechak & Moda',
    originalPrice: 380000,
    discountedPrice: 171000,
    discountPercent: 55,
    monthlyPrice: 14250,
    rating: 4.89,
    reviewsCount: 2200,
    brand: 'Colin\'s Style',
    tags: ['Djinsi', 'Turkiya', '-55%'],
    colors: [
      { name: 'To\'q Ko\'k Denim', code: '#1E3A8A', bgClass: 'bg-blue-900' },
      { name: 'Och Ko\'k Vintage', code: '#60A5FA', bgClass: 'bg-blue-400' },
      { name: 'Qora Denim', code: '#18181B', bgClass: 'bg-zinc-900' },
    ],
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80',
    description: "Cho'ziluvchan va chidamli turk djinsi sholvari. Tizzasi cho'zilib qolmaydi va yuvilganda kichraymaydi.",
    inStock: 4800,
    isSuperDeal: true,
    specifications: {
      "Mato": "98% Cotton Denim, 2% Elastane",
      "O'lcham": "29, 30, 31, 32, 33, 34, 36, 38"
    }
  },

  // =========================================================================
  // 5. FOOTWEAR & SPORTS / POYABZAL & BUTSALAR
  // =========================================================================
  {
    id: 'prod-2',
    title: 'Nike Mercurial Superfly 9 Elite Futbol Butsasi (FG/AG Universal)',
    category: 'footwear',
    categoryNameUz: 'Poyabzal & Butsalar',
    originalPrice: 650000,
    discountedPrice: 195000,
    discountPercent: 70,
    monthlyPrice: 16250,
    rating: 4.95,
    reviewsCount: 489,
    brand: 'Nike Football',
    tags: ['Futbol Butsa', 'Arzonchilik -70%', '1 kunda'],
    colors: [
      { name: 'Salatviy / Yashil', code: '#22C55E', bgClass: 'bg-green-500' },
      { name: 'Yorqin Ko\'k', code: '#3B82F6', bgClass: 'bg-blue-500' },
      { name: 'Qizil', code: '#EF4444', bgClass: 'bg-red-500' },
      { name: 'Tilla-qora', code: '#EAB308', bgClass: 'bg-yellow-500' },
    ],
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80',
    description: 'Professional futbol butsasi. Yengil va sirpanmaydigan shipalar (FG/AG). Yuqori tezlikda manevr qilish uchun maxsus yaratilgan.',
    inStock: 3000,
    isSuperDeal: true,
    specifications: {
      "O'lchamlar": "38 dan 45 gacha",
      "Ship turi": "FG / AG universal",
      "Vazni": "185 gramm o'ta yengil"
    }
  },
  {
    id: 'prod-6',
    title: 'Adidas Predator Elite Professional Futbol Boots (Strikeskin Kauchuk)',
    category: 'footwear',
    categoryNameUz: 'Poyabzal & Butsalar',
    originalPrice: 720000,
    discountedPrice: 216000,
    discountPercent: 70,
    monthlyPrice: 18000,
    rating: 4.92,
    reviewsCount: 340,
    brand: 'Adidas',
    tags: ['Predator', 'Zarba aniqligi', '-70%'],
    colors: [
      { name: 'Qora va Qizil', code: '#DC2626', bgClass: 'bg-red-600' },
      { name: 'Oq va Ko\'k', code: '#2563EB', bgClass: 'bg-blue-600' },
      { name: 'Sariq Neon', code: '#EAB308', bgClass: 'bg-yellow-500' }
    ],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    description: 'To\'pni aniq nazorat qilish va zarba berish uchun Strikeskin kauchuk zonalari bo\'lgan professional futbol butsasi.',
    inStock: 2200,
    isSuperDeal: true,
    specifications: {
      "Turi": "Futbol butsasi",
      "Og'irligi": "O'ta yengil 190g",
      "O'lcham": "39, 40, 41, 42, 43, 44"
    }
  },
  {
    id: 'foot-3',
    title: 'Nike Air Jordan 1 Retro High Krossovka (Klassik Qizil-Qora)',
    category: 'footwear',
    categoryNameUz: 'Poyabzal & Butsalar',
    originalPrice: 850000,
    discountedPrice: 340000,
    discountPercent: 60,
    monthlyPrice: 28300,
    rating: 4.97,
    reviewsCount: 1890,
    brand: 'Jordan',
    tags: ['Krossovka', 'Klassika', 'Xit'],
    colors: [
      { name: 'Chicago Qizil-Qora', code: '#DC2626', bgClass: 'bg-red-600' },
      { name: 'Royal Ko\'k-Qora', code: '#2563EB', bgClass: 'bg-blue-600' },
      { name: 'Shadow Kulrang', code: '#4B5563', bgClass: 'bg-gray-600' },
    ],
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80',
    description: 'Afsonaviy Air Jordan 1 dizayni. Haqiqiy qalin charm, qulay taglik va ko\'chada o\'zgacha ko\'rinish beruvchi top model.',
    inStock: 2600,
    isSuperDeal: true,
    specifications: {
      "Material": "Yuqori sifatli charm",
      "Taglik": "Air-Sole amortizatsiyasi",
      "O'lchamlar": "40 dan 45 gacha"
    }
  },
  {
    id: 'foot-4',
    title: 'Erkaklar Klassik Tabiiy Charm Tuflisi (Derby Wedding Shoes)',
    category: 'footwear',
    categoryNameUz: 'Poyabzal & Butsalar',
    originalPrice: 580000,
    discountedPrice: 260000,
    discountPercent: 55,
    monthlyPrice: 21600,
    rating: 4.90,
    reviewsCount: 820,
    brand: 'Turk Shoes',
    tags: ['Tabiiy Charm', 'To\'y va Ish', '-55%'],
    colors: [
      { name: 'Yaltiroq Qora', code: '#000000', bgClass: 'bg-black' },
      { name: 'To\'q Jigarrang', code: '#78350F', bgClass: 'bg-amber-900' },
    ],
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&auto=format&fit=crop&q=80',
    description: '100% tabiiy charmdan ishlangan klassik tufli. Oyog\'ingizni qismaydi, nafas oladi va yillar davomida xizmat qiladi.',
    inStock: 1900,
    isSuperDeal: true,
    specifications: {
      "Mato": "100% Tabiiy Buzoq Charmi",
      "Taglik": "Sirpanmas kauchuk",
      "O'lcham": "39, 40, 41, 42, 43, 44"
    }
  },

  // =========================================================================
  // 6. ELECTRONICS & HOME APPLIANCES / ELEKTRONIKA
  // =========================================================================
  {
    id: 'elec-1',
    title: 'Apple AirPods Pro 2 (USB-C Case & Active Noise Cancelling ANC)',
    category: 'electronics',
    categoryNameUz: 'Elektronika & Texnika',
    originalPrice: 3200000,
    discountedPrice: 2240000,
    discountPercent: 30,
    monthlyPrice: 186000,
    rating: 4.98,
    reviewsCount: 3800,
    brand: 'Apple',
    tags: ['AirPods Pro', 'Shovqin bosuvchi', '1 kunda'],
    colors: [
      { name: 'Glossy White', code: '#FFFFFF', bgClass: 'bg-white border' }
    ],
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&auto=format&fit=crop&q=80',
    description: 'Eng so\'nggi H2 chipi, shovqinni 2 barobar ko\'proq bosish (Active Noise Cancellation), fazoviy audio va 30 soatgacha batareya quvvati.',
    inStock: 3400,
    isSuperDeal: true,
    specifications: {
      "Chipi": "Apple H2 Headphone Chip",
      "Ulagich": "USB-C MagSafe Case",
      "Kafolat": "1 Yil rasmiy kafolat"
    }
  },
  {
    id: 'elec-2',
    title: 'Xiaomi Smart TV A Pro 55" 4K Ultra HD HDR10+ Android TV (Frameless)',
    category: 'electronics',
    categoryNameUz: 'Elektronika & Texnika',
    originalPrice: 5900000,
    discountedPrice: 3835000,
    discountPercent: 35,
    monthlyPrice: 319000,
    rating: 4.95,
    reviewsCount: 1450,
    brand: 'Xiaomi',
    tags: ['4K Smart TV', 'Dolby Audio', '1 kunda'],
    colors: [
      { name: 'Metallic Black', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop&q=80',
    description: 'Romkasi yo\'q 55 dyuymli 4K UHD ekran, Dolby Audio ovoz tizimi, YouTube, Netflix va barcha ilovalarni qo\'llab-quvvatlovchi Google TV.',
    inStock: 1200,
    isSuperDeal: true,
    specifications: {
      "Ekran": "55 dyuym 4K UHD (3840x2160)",
      "Ovoz": "24W Dolby Audio + DTS-X",
      "Tizim": "Google TV Android"
    }
  },
  {
    id: 'prod-9',
    title: 'PowerBank 30,000 mAh 65W Fast Charger (LED Displey & 3 Chiqish)',
    category: 'electronics',
    categoryNameUz: 'Elektronika & Texnika',
    originalPrice: 390000,
    discountedPrice: 117000,
    discountPercent: 70,
    monthlyPrice: 9750,
    rating: 4.91,
    reviewsCount: 430,
    brand: 'Baseus Power',
    tags: ['-70% Chegirma', '30000 mAh', '1 kunda'],
    colors: [
      { name: 'To\'q Qora', code: '#000000', bgClass: 'bg-black' },
      { name: 'Oq', code: '#FFFFFF', bgClass: 'bg-white border border-gray-300' }
    ],
    image: 'https://images.unsplash.com/photo-1609592424089-8d752f483868?w=800&auto=format&fit=crop&q=80',
    description: '3 ta qurilmani bir vaqtning o\'zida 65W tezkor quvvatlash imkoniyati. Chiroq va foiz ko\'rsatkichli raqamli displey.',
    inStock: 4000,
    isSuperDeal: true,
    specifications: {
      "Sig'imi": "30,000 mAh",
      "Quvvati": "65W PD Fast Charge",
      "Omborda": "4000+ dona"
    }
  },

  // =========================================================================
  // 7. HOME & KITCHEN / UY-RO'ZG'OR VA OSHXONA (BOYITILGAN RO'YXAT)
  // =========================================================================
  {
    id: 'home-1',
    title: 'Granit Qoplamali 7 Bo\'lakli Nemis Qozon-Tova To\'plami (Kafolatlangan)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 1400000,
    discountedPrice: 590000,
    discountPercent: 58,
    monthlyPrice: 49100,
    rating: 4.96,
    reviewsCount: 1890,
    brand: 'Hoffmann Germany',
    tags: ['Granit qozon', 'Kuyib qolmaydi', '-58%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Qora Marmar', code: '#18181B', bgClass: 'bg-zinc-900' },
      { name: 'Krem / Qahva', code: '#D97706', bgClass: 'bg-amber-600' },
      { name: 'Kulrang Granit', code: '#4B5563', bgClass: 'bg-gray-600' },
    ],
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop&q=80',
    description: 'Yopishmaydigan 5 qavatli granit qoplama. Yog\'siz pishirish mumkin, idish yuvish mashinasida yuviladi va qopqoqlari zarbaga chidamli shisha.',
    inStock: 2400,
    isSuperDeal: true,
    specifications: {
      "To'plam": "3 ta qozon + 1 ta tova + 3 ta oyna qopqoq",
      "Material": "5-qavatli qalin Granit quyma",
      "Kafolat": "2 Yil rasmiy kafolat"
    }
  },
  {
    id: 'home-2',
    title: 'Xiaomi Smart Air Fryer 6.5L Aerogril (Yog\'siz Sog\'lom Pishirgich)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 1300000,
    discountedPrice: 780000,
    discountPercent: 40,
    monthlyPrice: 65000,
    rating: 4.95,
    reviewsCount: 1200,
    brand: 'Xiaomi Smart Home',
    tags: ['Aerogril', 'Yog\'siz tovuq', '1 kunda', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Oq (White)', code: '#FFFFFF', bgClass: 'bg-white border' },
      { name: 'Qora (Black)', code: '#000000', bgClass: 'bg-black' }
    ],
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
    description: 'Tovuq, go\'sht, fri va pishiriqlarni yog\'siz 360 daraja issiq havoda qarsildoq qilib pishiradi. Telefon orqali boshqarish funksiyasi mavjud.',
    inStock: 1600,
    isSuperDeal: true,
    specifications: {
      "Hajmi": "6.5 Litr katta sig'im",
      "Quvvati": "1800W",
      "Ilova": "Mi Home Wi-Fi boshqaruv"
    }
  },
  {
    id: 'home-3',
    title: 'Philips PerfectCare 3000W Bug\'li Dazmol & Bug\' Generatori (Kuyishdan Himoyalangan)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 950000,
    discountedPrice: 465000,
    discountPercent: 51,
    monthlyPrice: 38750,
    rating: 4.97,
    reviewsCount: 2150,
    brand: 'Philips',
    tags: ['Bug\'li Dazmol', 'Kafolatlangan', '-51%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Moviy / Binafsha', code: '#3B82F6', bgClass: 'bg-blue-600' },
      { name: 'Qora / Oltin', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&auto=format&fit=crop&q=80',
    description: 'OptimalTEMP texnologiyasi bilan har qanday matoni kuyish xavfisiz tez va oson dazmollaydi. Vertikal bug\' berish va o\'z-o\'zini tozalash funksiyasi.',
    inStock: 3100,
    isSuperDeal: true,
    specifications: {
      "Quvvati": "3000 Watt tez isish",
      "Bug' zarbasi": "240 g/min kuchli oqim",
      "Taglik": "SteamGlide Plus keramik"
    }
  },
  {
    id: 'home-4',
    title: 'Roborock Q7 Max Robot Changyutgich (Lidar Lazer Navigatsiya & Namlab Yuvuvchi)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 4600000,
    discountedPrice: 2850000,
    discountPercent: 38,
    monthlyPrice: 237500,
    rating: 4.98,
    reviewsCount: 1480,
    brand: 'Roborock',
    tags: ['Robot Changyutgich', 'Namlab tozalash', 'Smart Home'],
    colors: [
      { name: 'Oq Kristal', code: '#FFFFFF', bgClass: 'bg-white border' },
      { name: 'Matviy Qora', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&auto=format&fit=crop&q=80',
    description: '4200 Pa kuchli tortish kuchi, gilam va polni bir vaqtda quruq va namlab yuvish. Telefon orqali xonalar xaritasi va jadval bo\'yicha tozalash.',
    inStock: 1100,
    isSuperDeal: true,
    specifications: {
      "Tortish kuchi": "4200 Pa HyperForce",
      "Navigatsiya": "PreciSense LiDAR Lazer",
      "Akkumulyator": "5200 mAh (180 daqiqa uzluksiz)"
    }
  },
  {
    id: 'home-5',
    title: 'Dyson V15 Style Simsiz Vertikal Changyutgich (Lazer Chang Ko\'rsatkich & 5 Nasadka)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 2400000,
    discountedPrice: 1150000,
    discountPercent: 52,
    monthlyPrice: 95800,
    rating: 4.96,
    reviewsCount: 1890,
    brand: 'ProClean Cyclone',
    tags: ['Simsiz Changyutgich', 'O\'ta kuchli', '-52%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Nickel / Binafsha', code: '#A855F7', bgClass: 'bg-purple-500' },
      { name: 'Oltin / Qora', code: '#EAB308', bgClass: 'bg-yellow-500' }
    ],
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&auto=format&fit=crop&q=80',
    description: 'Simsiz yengil va juda kuchli motor. Pol, gilam, divan, pardalar va avtomobil saloni uchun 5 xil nasadka bilan to\'liq ta\'minlangan.',
    inStock: 2200,
    isSuperDeal: true,
    specifications: {
      "Quvvati": "28,000 Pa turbo tortish",
      "Batareya": "60 daqiqa ishlash vaqti",
      "Filtr": "HEPA H13 (99.97% mikroblarni ushlaydi)"
    }
  },
  {
    id: 'home-6',
    title: 'Luminarc Royal Edition 24 Bo\'lakli Billur & Chinni Tushlik Idishlari To\'plami',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 1200000,
    discountedPrice: 580000,
    discountPercent: 51,
    monthlyPrice: 48300,
    rating: 4.97,
    reviewsCount: 3200,
    brand: 'Luminarc France',
    tags: ['Chinni Idishlar', 'To\'y va Mehmonxona', '-51%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Oq Marmar Oltin Romli', code: '#FEF3C7', bgClass: 'bg-amber-100 border-amber-400 border' },
      { name: 'Zumrad Yashil Oltin', code: '#065F46', bgClass: 'bg-emerald-800' },
      { name: 'Klassik Sof Oq', code: '#FFFFFF', bgClass: 'bg-white border' }
    ],
    image: 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?w=800&auto=format&fit=crop&q=80',
    description: '6 kishilik hashamatli chinni tushlik to\'plami: chuqur laganlar, sho\'rva kosalari, desert likopchalari va salat idishlari. Zarba va issiqqa chidamli.',
    inStock: 3500,
    isSuperDeal: true,
    specifications: {
      "Komplekt": "24 bo'lak (6 ta chuqur + 6 ta tekis + 6 ta kosa + 6 ta desert)",
      "Material": "Yuqori sifatli zarbaga chidamli shisha-chinni",
      "Xususiyat": "Mikrotolqinda va idish yuvgichda yuvish mumkin"
    }
  },
  {
    id: 'home-7',
    title: 'Solingen Pro Nemis Zanglamas Po\'lat 6 Talik Oshxona Pichoqlari To\'plami + Magnit Stend',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 550000,
    discountedPrice: 245000,
    discountPercent: 55,
    monthlyPrice: 20400,
    rating: 4.95,
    reviewsCount: 2780,
    brand: 'Solingen Pro Germany',
    tags: ['Pichoq to\'plami', 'O\'tkir po\'lat', '-55%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Qora Dastali Po\'lat', code: '#18181B', bgClass: 'bg-zinc-900' },
      { name: 'Yog\'och / Eko Dasta', code: '#78350F', bgClass: 'bg-amber-900' }
    ],
    image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800&auto=format&fit=crop&q=80',
    description: 'Go\'sht, sabzavot, non va suyaklarni qulay kesuvchi lazer charxlangan o\'tkir po\'lat pichoqlar, oshxona qaychisi va yog\'och magnit podstavka.',
    inStock: 4200,
    isSuperDeal: true,
    specifications: {
      "To'plam": "Shef pichoq, Santoku, universal, non pichoq, qaychi, stend",
      "Po'lat markasi": "German 1.4116 High Carbon Stainless Steel",
      "Kafolat": "5 yil zanglamaslik kafolati"
    }
  },
  {
    id: 'home-8',
    title: 'Bosch Multi-Kombayn 1500W Oshxona Blender & Go\'sht Maydalagich (8 tasi 1 da)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 1100000,
    discountedPrice: 490000,
    discountPercent: 55,
    monthlyPrice: 40800,
    rating: 4.94,
    reviewsCount: 1950,
    brand: 'BOSCH Kitchen',
    tags: ['Blender & Mikser', 'Oshxona Kombayni', '-55%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Zanglamas Kumush / Qora', code: '#94A3B8', bgClass: 'bg-slate-400' }
    ],
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80',
    description: 'Go\'sht qiymalagich, kokteyl blenderi, xamir qorgich, qirg\'ich va mikser vazifasini bir o\'zi bajaruvchi 1500W quvvatli zamonaviy kombayn.',
    inStock: 2800,
    isSuperDeal: true,
    specifications: {
      "Quvvati": "1500 Watt o'ta kuchli mis motor",
      "Kosa sig'imi": "2.0 Litr zanglamas metall",
      "Tezliklar": "2 tezlik + Pulse rejimi"
    }
  },
  {
    id: 'home-9',
    title: 'Turkiya Premium 100% Satina Shoyi Yotoqxona Ko\'rpa-To\'shak To\'plami (King Size)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 750000,
    discountedPrice: 345000,
    discountPercent: 54,
    monthlyPrice: 28750,
    rating: 4.96,
    reviewsCount: 3800,
    brand: 'TAC Istanbul',
    tags: ['Yotoq to\'plami', 'Satina Shoyi', 'Turkiya', '-54%'],
    colors: [
      { name: 'Grafit / To\'q Kulrang', code: '#374151', bgClass: 'bg-gray-700' },
      { name: 'Krem / Qahva', code: '#D97706', bgClass: 'bg-amber-600' },
      { name: 'Zumrad Yashil', code: '#047857', bgClass: 'bg-emerald-700' },
      { name: 'Pushti Kvars', code: '#F472B6', bgClass: 'bg-pink-400' }
    ],
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80',
    description: '100% paxta satina matosidan tikilgan yaltiroq, nafas oluvchi va yuvilganda tushib ketmaydigan er-xotinlar uchun yotoqxona to\'shak to\'plami.',
    inStock: 5100,
    isSuperDeal: true,
    specifications: {
      "O'lcham": "King Size (Ko'rpa jildi: 200x220cm, Choyshab: 240x260cm, Yostiq jildi: 2 ta 50x70cm)",
      "Mato": "100% Turkiya Paxta Satini",
      "Mavsum": "Barcha fasllarga mos"
    }
  },
  {
    id: 'home-10',
    title: 'Memory Foam Ortopedik Anatomik Uyqu Yostiqlari To\'plami (2 dona Boyin Himoyasi)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 420000,
    discountedPrice: 195000,
    discountPercent: 53,
    monthlyPrice: 16250,
    rating: 4.95,
    reviewsCount: 2340,
    brand: 'SleepWell Pro',
    tags: ['Ortopedik Yostiq', 'Shirin Uyqu', '-53%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Oq Bambuk G\'ilof', code: '#FFFFFF', bgClass: 'bg-white border' }
    ],
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80',
    description: 'Bo\'yin va umurtqa pog\'onasi og\'rishining oldini oluvchi xotirali memory-foam anatomik yostiqlar. Xurrak otishni kamaytiradi.',
    inStock: 4600,
    isSuperDeal: true,
    specifications: {
      "Komplekt": "2 dona yostiq + yuviladigan bambuk g'ilof",
      "Material": "Memory Foam (Xotirali ko'pik)",
      "O'lchami": "50x30x10 cm"
    }
  },
  {
    id: 'home-11',
    title: 'Smart Ultratovushli Havo Namlantirgich 4L & Efir Moyli Aromatizator (RGB Tungi Chiroq)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 380000,
    discountedPrice: 175000,
    discountPercent: 54,
    monthlyPrice: 14580,
    rating: 4.93,
    reviewsCount: 2900,
    brand: 'AromaAir Smart',
    tags: ['Havo Namlantirgich', 'Aromaterapiya', '-54%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Oq / Oltin', code: '#FFFFFF', bgClass: 'bg-white border' },
      { name: 'Qora / Yog\'och', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&auto=format&fit=crop&q=80',
    description: 'Xonadagi quruq havoni namlantiradi, bolalarning shamollashini oldini oladi va xushbo\'y ifor taratadi. Ovoz chiqarmasdan tuni bilan ishlaydi.',
    inStock: 3900,
    isSuperDeal: true,
    specifications: {
      "Bok sig'imi": "4 Litr (24 soat uzluksiz)",
      "Ovozsiz": "< 25 dB jim ishlash",
      "Avto to'xtash": "Suv tugaganda avtomatik o'chadi"
    }
  },
  {
    id: 'home-12',
    title: 'Zarafshon Oltin Naqshli 6 Kishilik Choynak-Piyola To\'plami (Samovar & Qanddon Bilan)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 520000,
    discountedPrice: 240000,
    discountPercent: 54,
    monthlyPrice: 20000,
    rating: 4.97,
    reviewsCount: 1680,
    brand: 'Zarafshon Chinni',
    tags: ['Choynak Piyola', 'Milliy Naqsh', '-54%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Paxtagul Ko\'k-Oltin', code: '#1E3A8A', bgClass: 'bg-blue-900' },
      { name: 'Klassik Oq-Oltin', code: '#FEF3C7', bgClass: 'bg-amber-100' }
    ],
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&auto=format&fit=crop&q=80',
    description: 'O\'zbekiston milliy uslubidagi oltin zar naqshli 1 litrlik choynak, 6 ta piyola, lagan va qanddon to\'plami. Chiroyli sovg\'a qutisida.',
    inStock: 3300,
    isSuperDeal: true,
    specifications: {
      "Komplekt": "1 ta Choynak + 6 ta Piyola + 1 ta Lagan + 1 ta Qanddon",
      "Material": "Oliy navli Zarafshon chinnisi"
    }
  },
  {
    id: 'home-13',
    title: 'Universal Oshxona & Shkaf Organizerlari To\'plami (Joy Tejovchi 6 Qavatli Polka)',
    category: 'home',
    categoryNameUz: 'Uy-ro\'zg\'or & Oshxona',
    originalPrice: 290000,
    discountedPrice: 135000,
    discountPercent: 53,
    monthlyPrice: 11250,
    rating: 4.91,
    reviewsCount: 1840,
    brand: 'HomeOrganize',
    tags: ['Organizer', 'Oshxona javoni', '-53%', 'Uy-ro\'zg\'or'],
    colors: [
      { name: 'Oq Metall', code: '#FFFFFF', bgClass: 'bg-white border' },
      { name: 'Matviy Qora', code: '#18181B', bgClass: 'bg-zinc-900' }
    ],
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&auto=format&fit=crop&q=80',
    description: 'Oshxona ziravorlari, idish-tovoqlar va mahsulotlarni tartibli saqlash uchun mustahkam zanglamas metall organizatorlar to\'plami.',
    inStock: 4800,
    isSuperDeal: true,
    specifications: {
      "Material": "Zanglamas qalin karbon po'lat",
      "Xususiyat": "Oson yig'iladi va to'liq yuviladi"
    }
  },

  // =========================================================================
  // 8. CONSTRUCTION & HARDWARE / QURILISH VA ASBOBLAR
  // =========================================================================
  {
    id: 'prod-3',
    title: 'Akfa & Kraft Professional Elektrik Asboblar To\'plami (Drill + Perforator 24V)',
    category: 'construction',
    categoryNameUz: 'Qurilish mollari & Asboblar',
    originalPrice: 1200000,
    discountedPrice: 360000,
    discountPercent: 70,
    monthlyPrice: 30000,
    rating: 4.88,
    reviewsCount: 178,
    brand: 'Kraft Pro',
    tags: ['-70% Chegirma', '24V Li-ion', 'Chemodan'],
    colors: [
      { name: 'Qora va Yashil', code: '#15803D', bgClass: 'bg-emerald-700' },
      { name: 'Sariq-Qora', code: '#CA8A04', bgClass: 'bg-yellow-600' },
    ],
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&auto=format&fit=crop&q=80',
    description: 'Uylaringiz va ob\'yektlar qurilishi uchun 2 ta akkumulyatorli kuchli shurupovyort va drel to\'plami. Chemodani va 24 ta nasadka sovg\'a!',
    inStock: 1500,
    isSuperDeal: true,
    specifications: {
      "Kuchlanish": "24V Li-ion (2 ta akkumulyator)",
      "Aylanma tezlik": "0-1400 rpm",
      "Omborda": "1500+ to'plam"
    }
  },
  {
    id: 'prod-4',
    title: 'M-500 Sement Andijon Brand (50 kg qopda Zavod Narxida)',
    category: 'construction',
    categoryNameUz: 'Qurilish mollari & Asboblar',
    originalPrice: 95000,
    discountedPrice: 57000,
    discountPercent: 40,
    monthlyPrice: 4750,
    rating: 4.97,
    reviewsCount: 650,
    brand: 'Andijon Sement',
    tags: ['Sement', 'Zavod narxi', 'Tekin yetkazish'],
    colors: [
      { name: 'Standart Kulrang', code: '#6B7280', bgClass: 'bg-gray-500' }
    ],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=80',
    description: 'Yuqori markali M-500 portlandsement. Uy qurilishi va fundament quyish uchun kafolatlangan mustahkam sement. Xonadoningizgacha yetkaziladi.',
    inStock: 10000,
    isSuperDeal: false,
    specifications: {
      "Og'irligi": "50 kg qop",
      "Markasi": "M-500 Portland",
      "Omborda": "10,000+ qop zaxirada"
    }
  },

  // =========================================================================
  // 9. WATCHES & ACCESSORIES / SOATLAR
  // =========================================================================
  {
    id: 'prod-1',
    title: 'Smart Watch Ultra 9 Gold Edition - Sensorli Aqlli Soat (AMOLED + Qo\'ng\'iroq)',
    category: 'watches',
    categoryNameUz: 'Soatlar & Aksessuarlar',
    originalPrice: 480000,
    discountedPrice: 144000,
    discountPercent: 70,
    monthlyPrice: 12000,
    rating: 4.9,
    reviewsCount: 312,
    brand: 'Ultra Watch',
    tags: ['-70% Chegirma', 'NFC & Qo\'ng\'iroq', '1 kunda'],
    colors: [
      { name: 'Oltin (Gold)', code: '#D4AF37', bgClass: 'bg-amber-400' },
      { name: 'Qora (Black)', code: '#1A1A1A', bgClass: 'bg-zinc-900' },
      { name: 'Kumush (Silver)', code: '#E5E7EB', bgClass: 'bg-slate-200' },
      { name: 'To\'q sariq (Orange)', code: '#F97316', bgClass: 'bg-orange-500' },
    ],
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=80',
    description: 'NFC, Bluetooth qo\'ng\'iroqlar, puls o\'lchash, sport rejimlar va 7 kunlik batareya quvvati. 1 kunda xonadoningizga yetkaziladi.',
    inStock: 2500,
    isSuperDeal: true,
    specifications: {
      "Ekran": "2.02 dyuym AMOLED Touch",
      "Batareya": "380 mAh (5-7 kun)",
      "Kafolat": "1 Yil rasmiy kafolat",
      "Omborda": "2500+ dona tayyor"
    }
  },
  {
    id: 'prod-5',
    title: 'Klassik Erkaklar Mexanik Soati Curren Leather Gold (Suvga Chidamli)',
    category: 'watches',
    categoryNameUz: 'Soatlar & Aksessuarlar',
    originalPrice: 380000,
    discountedPrice: 114000,
    discountPercent: 70,
    monthlyPrice: 9500,
    rating: 4.82,
    reviewsCount: 215,
    brand: 'Curren',
    tags: ['Mexanik soat', 'Charm tasma', '-70%'],
    colors: [
      { name: 'Jigarrang Tasmali', code: '#78350F', bgClass: 'bg-amber-900' },
      { name: 'Qora Tasmali', code: '#000000', bgClass: 'bg-black' },
      { name: 'Ko\'k Tsiferblat', code: '#1E3A8A', bgClass: 'bg-blue-900' }
    ],
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80',
    description: 'Suvga chidamli premium charm tasmali soat. Kalendar sanasi va uslubiy dizaynga ega. Sovg\'a qutisi bilan birga yuboriladi.',
    inStock: 1800,
    isSuperDeal: true,
    specifications: {
      "Korpus": "Zanglamas po'lat",
      "Tasma": "Haqiqiy charm",
      "Omborda": "1800+ dona"
    }
  }
];
