import React, { useState, useEffect, useMemo } from 'react';
import { Product, CartItem, Order, CategoryType, ColorOption } from './types';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import { Header } from './components/Header';
import { BannerSlider } from './components/BannerSlider';
import { FilterBar, SortOption } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CatalogModal } from './components/CatalogModal';
import { FavoritesModal } from './components/FavoritesModal';
import { CartModal } from './components/CartModal';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { SellProductModal } from './components/SellProductModal';
import { GiveawayModal } from './components/GiveawayModal';
import { OrdersModal } from './components/OrdersModal';
import { BottomNav } from './components/BottomNav';
import { 
  ShoppingBag, 
  Truck, 
  Award, 
  Phone, 
  ShieldCheck, 
  CreditCard, 
  Sparkles
} from 'lucide-react';

export default function App() {
  // Main state
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shopping_market_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return [...parsed, ...INITIAL_PRODUCTS.filter(ip => !parsed.some((p: Product) => p.id === ip.id))];
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('shopping_market_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('shopping_market_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [favorites, setFavorites] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shopping_market_favorites');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // UI Navigation states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [selectedFilterTag, setSelectedFilterTag] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('popular');
  const [visibleCount, setVisibleCount] = useState(20);

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isGiveawayModalOpen, setIsGiveawayModalOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);

  // Sync state to localstorage
  useEffect(() => {
    localStorage.setItem('shopping_market_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('shopping_market_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shopping_market_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('shopping_market_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Add to cart handler
  const handleAddToCart = (product: Product, selectedColor?: ColorOption, quantity = 1) => {
    const colorToUse = selectedColor || product.colors?.[0] || { name: 'Standart', code: '#000', bgClass: 'bg-black' };
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (ci) => ci.product.id === product.id && ci.selectedColor.name === colorToUse.name
      );
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity = Math.min(100, updated[existingIdx].quantity + quantity);
        return updated;
      } else {
        return [...prevCart, { product, selectedColor: colorToUse, quantity: Math.min(100, quantity) }];
      }
    });
  };

  // Buy now handler
  const handleBuyNow = (product: Product, selectedColor: ColorOption, quantity: number) => {
    handleAddToCart(product, selectedColor, quantity);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  // Toggle favorite handler
  const handleToggleFavorite = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  // Cart actions
  const handleUpdateCartQty = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = Math.min(100, newQty);
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Checkout completed handler
  const handleCompleteOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setLastCompletedOrder(newOrder);
  };

  // Add seller product handler
  const handleAddUserProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  // Category select with optional search query
  const handleSelectCategory = (cat: CategoryType, search?: string) => {
    setActiveCategory(cat);
    if (search !== undefined) {
      setSearchQuery(search);
    }
  };

  // Filtered & Sorted products list
  const filteredProducts = useMemo(() => {
    let result = products.filter((prod) => {
      const matchesSearch =
        searchQuery === '' ||
        prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.categoryNameUz.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (prod.tags && prod.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))) ||
        (prod.brand && prod.brand.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      // Category matching
      if (activeCategory === 'discount70') {
        if (prod.discountPercent < 50) return false;
      } else if (activeCategory !== 'all') {
        if (prod.category !== activeCategory) return false;
      }

      // Filter tag matching
      if (selectedFilterTag === 'auto') {
        const isAuto = prod.category === 'auto' || (prod.tags && (prod.tags.includes('Zapchast') || prod.tags.includes('Avtotovar')));
        if (!isAuto) return false;
      } else if (selectedFilterTag === 'beauty') {
        const isBeauty = prod.category === 'beauty' || (prod.tags && (prod.tags.includes('Parfyum') || prod.tags.includes('Atiri')));
        if (!isBeauty) return false;
      } else if (selectedFilterTag === 'household') {
        const isHouse = prod.category === 'household' || prod.category === 'home';
        if (!isHouse) return false;
      } else if (selectedFilterTag === '1kunda') {
        // all products deliver in 1 day
      } else if (selectedFilterTag === 'pubg') {
        const isPubg = (prod.tags && prod.tags.includes('PUBG 120 FPS')) || prod.title.toLowerCase().includes('pubg') || prod.description.toLowerCase().includes('120 fps');
        if (!isPubg) return false;
      } else if (selectedFilterTag === 'arzon') {
        if (prod.discountPercent < 40) return false;
      } else if (selectedFilterTag === 'nasiya') {
        if (!prod.monthlyPrice && !prod.discountedPrice) return false;
      }

      return true;
    });

    // Sorting
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.discountedPrice - b.discountedPrice);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.discountedPrice - a.discountedPrice);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortOption === 'discount') {
      result.sort((a, b) => b.discountPercent - a.discountPercent);
    } else {
      // popular
      result.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));
    }

    return result;
  }, [products, searchQuery, activeCategory, selectedFilterTag, sortOption]);

  const cartTotalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalUserTicketsCount = orders.length + Math.floor(cartTotalItemsCount / 2);

  return (
    <div className="min-h-screen bg-[#0B0F17] font-sans text-slate-100 pb-20 sm:pb-12 selection:bg-purple-900 selection:text-purple-200">
      {/* Shopping Market Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartTotalItemsCount}
        favoritesCount={favorites.length}
        ordersCount={orders.length}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenOrders={() => setIsOrdersModalOpen(true)}
        onOpenCatalog={() => setIsCatalogOpen(true)}
        onOpenSellModal={() => setIsSellModalOpen(true)}
        onOpenGiveawayModal={() => setIsGiveawayModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 space-y-6">
        
        {/* Banner Slider Carousel & Quick Categories */}
        {!searchQuery && activeCategory === 'all' && !selectedFilterTag && (
          <BannerSlider
            onSelectCategory={handleSelectCategory}
            onOpenGiveawayModal={() => setIsGiveawayModalOpen(true)}
          />
        )}

        {/* Filter & Sort Bar */}
        <FilterBar
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
          productsCount={filteredProducts.length}
          selectedFilterTag={selectedFilterTag}
          onSelectFilterTag={setSelectedFilterTag}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />

        {/* Product Grid Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
              <span>
                {activeCategory === 'all' && !searchQuery && 'Barcha Mahsulotlar'}
                {activeCategory === 'household' && "🏡 Uy-ro'zg'or buyumlari & Oshxona idishlari"}
                {activeCategory === 'phones' && '📱 Smartfonlar va PUBG Gaming Telefonlar'}
                {activeCategory === 'clothing' && '👕 Kiyim-kechak & Zamonaviy Moda'}
                {activeCategory === 'discount70' && '🔥 70% Gacha Katta Chegirmalar'}
                {activeCategory === 'footwear' && '👟 Oyoq kiyimlar & Futbol butsalari'}
                {activeCategory === 'beauty' && "💄 Go'zallik va Parvarish vositalari"}
                {activeCategory === 'auto' && '🚗 Avtotovarlar va jihozlar'}
                {activeCategory === 'construction' && '🏗️ Qurilish mollari va asboblar'}
                {activeCategory === 'watches' && '⌚ Smart va Klassik Soatlar'}
                {activeCategory === 'electronics' && '💻 Elektronika va Maishiy texnika'}
                {searchQuery && `"${searchQuery}" bo'yicha qidiruv natijalari`}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                ({filteredProducts.length} ta)
              </span>
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#131C2E] rounded-2xl p-12 text-center border border-slate-800 space-y-4 shadow-lg">
              <div className="w-16 h-16 bg-purple-950/80 border border-purple-800 text-purple-400 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-black text-white text-lg">
                Hech qanday mahsulot topilmadi
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto">
                Qidiruv so&apos;rovini yoki filtrlarni o&apos;zgartirib ko&apos;ring.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setSelectedFilterTag(null);
                }}
                className="bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Barcha mahsulotlarni ko&apos;rish
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {filteredProducts.slice(0, visibleCount).map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    isFavorite={favorites.some((f) => f.id === prod.id)}
                    onSelect={(p) => setSelectedProduct(p)}
                    onAddToCart={(p, e) => {
                      e.stopPropagation();
                      handleAddToCart(p);
                    }}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>

              {/* Endless / Load More Exploration Button */}
              {visibleCount < filteredProducts.length ? (
                <div className="pt-6 pb-2 text-center">
                  <button
                    onClick={() => setVisibleCount((prev) => prev + 15)}
                    className="bg-[#151F33] hover:bg-purple-700 text-purple-300 hover:text-white border-2 border-purple-600/70 font-black text-sm sm:text-base px-8 py-3.5 rounded-2xl shadow-lg hover:shadow-purple-900/50 transition-all duration-300 transform hover:scale-[1.02] flex items-center gap-2.5 mx-auto cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span>Yana {Math.min(15, filteredProducts.length - visibleCount)} ta mahsulot ko&apos;rish</span>
                    <span className="bg-purple-950/80 text-purple-300 border border-purple-700 text-xs px-2.5 py-0.5 rounded-full font-black">
                      {filteredProducts.length - visibleCount} ta qoldi
                    </span>
                  </button>
                  <p className="text-xs text-slate-400 mt-2 font-medium">
                    Shopping Market da minglab hamyonbop mahsulotlar mavjud
                  </p>
                </div>
              ) : (
                <div className="py-6 text-center text-xs text-slate-500 font-semibold flex items-center justify-center gap-2">
                  <span className="w-8 h-[1px] bg-slate-800" />
                  <span>Barcha {filteredProducts.length} ta mahsulot ko&apos;rsatildi</span>
                  <span className="w-8 h-[1px] bg-slate-800" />
                </div>
              )}
            </>
          )}
        </div>

        {/* Shopping Market Guarantee & Service Info Footer */}
        <footer className="bg-[#131C2E] rounded-2xl border border-slate-800 p-6 shadow-xl mt-10 space-y-6 text-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-purple-950/80 border border-purple-800/80 text-purple-400 flex items-center justify-center shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">1 kunda bepul yetkazish</h4>
                <p className="text-xs text-slate-400">Andijon, Oltinko&apos;l bo&apos;ylab eshigingizgacha</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 flex items-center justify-center shrink-0">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">0% Bo&apos;lib to&apos;lash</h4>
                <p className="text-xs text-slate-400">12 oygacha ortiqcha to&apos;lovlarsiz qulay xarid</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-950/80 border border-amber-800/80 text-amber-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">100% Sifat kafolati</h4>
                <p className="text-xs text-slate-400">Kafolatlangan asl tovarlar va tezkor qaytarish</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-red-950/80 border border-red-800/80 text-red-400 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Cobalt & iPhone Yutuqlari</h4>
                <p className="text-xs text-slate-400">Har bir xarid uchun omadli lotereya chiptasi</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              <p className="font-bold text-slate-200">
                Shopping Market &copy; {new Date().getFullYear()} &bull; Dunyodagi 1-o&apos;rindagi qulay va arzon onlayn do&apos;kon
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Manzil: Andijon viloyati, Oltinko&apos;l tumani markazi
              </p>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="tel:+998501016609"
                className="font-black text-sm text-white bg-purple-700 hover:bg-purple-600 px-4 py-2 rounded-xl transition-colors flex items-center gap-1.5 shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>+998 50 101 66 09</span>
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals */}
      <CatalogModal
        isOpen={isCatalogOpen}
        onClose={() => setIsCatalogOpen(false)}
        onSelectCategory={handleSelectCategory}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFavorite={(p) => handleToggleFavorite(p)}
        onAddToCart={(p) => handleAddToCart(p)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(prod, color, qty) => handleAddToCart(prod, color, qty)}
        onBuyNow={(prod, color, qty) => handleBuyNow(prod, color, qty)}
      />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onCompleteOrder={handleCompleteOrder}
      />

      <OrderSuccessModal
        order={lastCompletedOrder}
        onClose={() => setLastCompletedOrder(null)}
        onViewOrders={() => setIsOrdersModalOpen(true)}
      />

      <SellProductModal
        isOpen={isSellModalOpen}
        onClose={() => setIsSellModalOpen(false)}
        onAddProduct={handleAddUserProduct}
      />

      <GiveawayModal
        isOpen={isGiveawayModalOpen}
        onClose={() => setIsGiveawayModalOpen(false)}
        userTicketsCount={totalUserTicketsCount}
      />

      <OrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
        orders={orders}
      />

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat as CategoryType)}
        cartCount={cartTotalItemsCount}
        favoritesCount={favorites.length}
        ordersCount={orders.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenOrders={() => setIsOrdersModalOpen(true)}
        onOpenCatalog={() => setIsCatalogOpen(true)}
      />
    </div>
  );
}
