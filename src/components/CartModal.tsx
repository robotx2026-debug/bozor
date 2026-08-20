import React from 'react';
import { CartItem } from '../types';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, MapPin, Ticket } from 'lucide-react';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  };

  const totalSum = cartItems.reduce(
    (acc, item) => acc + item.product.discountedPrice * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Tickets earned calculation (1 ticket per 100k so'm)
  const ticketsEarned = Math.max(1, Math.floor(totalSum / 100000));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0F172A] border-l border-slate-800 w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden text-slate-100 animate-in slide-in-from-right duration-300">
        {/* Cart Header */}
        <div className="p-4 bg-[#0B0F17] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-black text-base">Xaridlar Savati</h2>
            <span className="bg-purple-900/80 text-purple-300 border border-purple-700/50 text-xs font-bold px-2 py-0.5 rounded-full">
              {totalQuantity} dona
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-20 h-20 bg-purple-950/80 border border-purple-800/40 text-purple-400 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Savat bo&apos;sh</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  Ayni paytda savatingizga hech narsa qo&apos;shilmagan. -70% chegirmali mahsulotlarni tanlang!
                </p>
              </div>
              <button
                onClick={onClose}
                className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer shadow-md shadow-purple-950"
              >
                Xaridlarni boshlash
              </button>
            </div>
          ) : (
            <>
              {/* Delivery badge */}
              <div className="bg-emerald-950/60 border border-emerald-800/50 text-emerald-300 text-xs p-2.5 rounded-xl flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Andijon vil. Oltinko&apos;l tumani markazidan xonadoningizgacha bepul yetkaziladi.</span>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {cartItems.map((item, index) => {
                  const itemTotal = item.product.discountedPrice * item.quantity;
                  return (
                    <div
                      key={index}
                      className="bg-[#151F33] border border-slate-800 p-3 rounded-2xl flex gap-3 relative"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-16 h-16 object-cover rounded-xl border border-slate-700/80 shrink-0"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-white text-xs line-clamp-1">
                            {item.product.title}
                          </h4>
                          <p className="text-[11px] text-purple-400 font-semibold flex items-center gap-1 mt-0.5">
                            <span
                              className={`w-2.5 h-2.5 rounded-full inline-block border border-slate-600 ${item.selectedColor.bgClass}`}
                            />
                            Rang: {item.selectedColor.name}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-700 rounded-lg bg-[#0E1524] p-0.5">
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              className="w-6 h-6 rounded bg-[#151F33] text-slate-300 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center font-black text-xs text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              className="w-6 h-6 rounded bg-[#151F33] text-slate-300 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-black text-white">
                              {formatPrice(itemTotal)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(index)}
                        className="text-slate-500 hover:text-red-400 transition-colors p-1 absolute top-2 right-2 cursor-pointer"
                        title="O'chirish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Clear button */}
              <div className="flex justify-end pt-1">
                <button
                  onClick={onClearCart}
                  className="text-xs text-slate-400 hover:text-red-400 font-medium transition-colors cursor-pointer"
                >
                  Savatni tozalash
                </button>
              </div>
            </>
          )}
        </div>

        {/* Cart Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-[#0B0F17] border-t border-slate-800 space-y-3">
            {/* Giveaway ticket bonus notice */}
            <div className="bg-amber-950/60 border border-amber-800/50 p-2.5 rounded-xl flex items-center gap-2 text-xs text-amber-200">
              <Ticket className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <strong>{ticketsEarned} ta Omad Chiptasi!</strong>
                <p className="text-[10px] text-amber-300/80">
                  Buyurtmangiz bilan iPhone 17 Pro Max & Cobalt o&apos;yiniga ro&apos;yxatga olasiz.
                </p>
              </div>
            </div>

            {/* Total price */}
            <div className="flex items-center justify-between text-white">
              <span className="text-xs text-slate-400 font-semibold">Jami to&apos;lov summasi:</span>
              <span className="text-xl font-black text-purple-400">{formatPrice(totalSum)}</span>
            </div>

            {/* Checkout button */}
            <button
              onClick={() => {
                onProceedToCheckout();
              }}
              className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 active:scale-95 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-lg shadow-purple-950 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Rasmiylashtirish va To&apos;lash</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
