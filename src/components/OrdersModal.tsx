import React from 'react';
import { Order } from '../types';
import { PackageCheck, Ticket, Clock, Smartphone, Car } from 'lucide-react';

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const OrdersModal: React.FC<OrdersModalProps> = ({
  isOpen,
  onClose,
  orders,
}) => {
  if (!isOpen) return null;

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0F172A] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-800 my-auto text-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-[#0B0F17] p-5 text-white flex items-center justify-between rounded-t-3xl border-b border-slate-800">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-lg sm:text-xl font-black">Buyurtmalarim va Yutuqli Chiptalar</h2>
              <p className="text-xs text-purple-300">Shopping Market &bull; Andijon Oltinko&apos;l markaziy do&apos;koni buyurtmalar tarixi</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="bg-indigo-950/60 border border-indigo-800/50 rounded-xl p-3 flex items-center justify-between text-xs text-indigo-200 font-medium">
            <span>Buyurtma bo&apos;yicha Yordam va Qo&apos;llab-quvvatlash:</span>
            <a href="tel:+998501016609" className="font-black text-white bg-purple-700 px-3 py-1 rounded-lg hover:bg-purple-600 transition-colors shadow-sm">
              📞 +998 50 101 66 09
            </a>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-16 h-16 bg-purple-950/80 border border-purple-800/40 text-purple-400 rounded-full flex items-center justify-center mx-auto">
                <PackageCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-white text-base">Hali buyurtmalar mavjud emas</h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Biror bir mahsulotni tanlang va qulay plastik karta yoki naqd pulda to&apos;lov qiling!
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#151F33] border border-slate-800 rounded-2xl p-4 space-y-3 relative hover:border-purple-500/50 transition-colors"
              >
                {/* Header info */}
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
                  <div>
                    <span className="font-black text-white text-sm">{order.id}</span>
                    <span className="text-xs text-slate-400 ml-2">&bull; {order.date}</span>
                  </div>
                  <span className="bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" /> {order.status}
                  </span>
                </div>

                {/* Items preview */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-10 h-10 object-cover rounded-lg border border-slate-700 shrink-0"
                      />
                      <div className="flex-1">
                        <p className="font-bold text-slate-200 line-clamp-1">{item.product.title}</p>
                        <span className="text-slate-400 text-[11px]">
                          Rang: {item.selectedColor.name} &bull; {item.quantity} dona
                        </span>
                      </div>
                      <span className="font-bold text-purple-400 shrink-0">
                        {formatPrice(item.product.discountedPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Ticket badge */}
                <div className="bg-gradient-to-r from-purple-950 to-indigo-950 border border-purple-800/60 text-white rounded-xl p-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-4 h-4 text-amber-400" />
                    <div>
                      <span className="text-[10px] text-purple-300 block">iPhone 17 Pro Max / Cobalt Yutuqli Chiptasi:</span>
                      <strong className="text-amber-300 font-mono text-sm font-black">{order.ticketNumber}</strong>
                    </div>
                  </div>
                  <div className="flex gap-1 text-amber-400">
                    <Smartphone className="w-4 h-4" />
                    <Car className="w-4 h-4" />
                  </div>
                </div>

                {/* Footer details */}
                <div className="flex items-center justify-between text-xs pt-1 text-slate-400">
                  <span>To&apos;lov: <strong className="text-white">{order.paymentMethod === 'card' ? 'Plastik karta' : 'Naqd pulda'}</strong></span>
                  <span>Jami: <strong className="text-purple-400 font-black text-sm">{formatPrice(order.totalAmount)}</strong></span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
