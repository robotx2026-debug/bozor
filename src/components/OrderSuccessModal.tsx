import React from 'react';
import { Order } from '../types';
import { CheckCircle2, Ticket, Smartphone, Car, MapPin, Phone, Truck, ArrowRight } from 'lucide-react';

interface OrderSuccessModalProps {
  order: Order | null;
  onClose: () => void;
  onViewOrders: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  onClose,
  onViewOrders,
}) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0F172A] rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-800 my-auto text-center p-6 sm:p-8 space-y-6 text-slate-100">
        {/* Animated Check icon */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>

        <div>
          <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/80 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
            BUYURTMA MUVAFFAQIYATLI QABUL QILINDI
          </span>
          <h2 className="text-2xl font-black text-white mt-3">
            Rahmat, {order.customerName}!
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Buyurtma ID: <strong className="text-purple-400">{order.id}</strong> &bull; Sana: {order.date}
          </p>
        </div>

        {/* LUCKY TICKET BOX (iPhone 17 Pro Max & Cobalt Car) */}
        <div className="bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 text-left relative overflow-hidden shadow-xl border-2 border-amber-400">
          <div className="flex items-center justify-between mb-3 border-b border-purple-800/60 pb-2">
            <div className="flex items-center gap-2">
              <Ticket className="w-5 h-5 text-amber-400 animate-pulse" />
              <span className="font-black text-xs text-amber-300 uppercase tracking-wider">
                YUTUQLI OMAD CHIPTASI
              </span>
            </div>
            <span className="bg-amber-400 text-purple-950 text-[10px] font-black px-2 py-0.5 rounded-full">
              FAOL CHIPTA
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-purple-200 font-medium">Sizning unikal chipta kodingiz:</p>
              <h3 className="text-2xl font-black text-amber-400 font-mono tracking-widest mt-0.5">
                {order.ticketNumber}
              </h3>
            </div>
            <div className="flex gap-1.5 text-amber-300">
              <Smartphone className="w-6 h-6" title="iPhone 17 Pro Max" />
              <Car className="w-6 h-6" title="Chevrolet Cobalt" />
            </div>
          </div>

          <p className="text-[11px] text-purple-200 mt-3 pt-2 border-t border-purple-800/80">
            Ushbu chipta <strong>iPhone 17 Pro Max</strong> va <strong>Chevrolet Cobalt</strong> moshina o&apos;yinida ishtirok etadi!
          </p>
        </div>

        {/* Delivery Details */}
        <div className="bg-[#151F33] border border-slate-800 rounded-2xl p-4 text-left text-xs space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Truck className="w-4 h-4 text-purple-400" />
            <span>Yetkazib berish ma&apos;lumoti:</span>
          </div>
          <div className="text-slate-300 space-y-1 pl-6">
            <p className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-purple-400" /> <strong>Manzil:</strong> {order.district}, {order.address}
            </p>
            <p className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-purple-400" /> <strong>Tel:</strong> {order.phone}
            </p>
            <p><strong>To&apos;lov turi:</strong> {order.paymentMethod === 'card' ? 'Plastik karta orqali to\'landi' : 'Naqd pulda (Eshik oldida)'}</p>
            <p><strong>Taxminiy vaqt:</strong> {order.estimatedDelivery}</p>
          </div>
        </div>

        {/* Support Hotline */}
        <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-3 flex items-center justify-between text-xs text-amber-200 font-medium">
          <span>Savollar yoki o&apos;zgartirishlar uchun aloqa:</span>
          <a href="tel:+998501016609" className="font-black text-amber-300 bg-amber-900/60 border border-amber-700/60 px-2.5 py-1 rounded-lg flex items-center gap-1 hover:bg-amber-800 transition-colors">
            <Phone className="w-3.5 h-3.5 text-amber-400" /> +998 50 101 66 09
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              onClose();
              onViewOrders();
            }}
            className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Buyurtmalarimni kuzatish
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Do&apos;konga qaytish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
