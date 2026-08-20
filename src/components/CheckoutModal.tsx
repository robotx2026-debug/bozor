import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { CreditCard, Banknote, MapPin, Ticket, Sparkles, CheckCircle2 } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onCompleteOrder: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onCompleteOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 9');
  const [district, setDistrict] = useState('Oltinko\'l tumani markazi');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');

  if (!isOpen) return null;

  const totalSum = cartItems.reduce(
    (acc, item) => acc + item.product.discountedPrice * item.quantity,
    0
  );

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
  };

  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 2) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) {
      alert("Iltimos, ismingiz, telefon raqamingiz va manzilingizni to'liq kiriting!");
      return;
    }

    if (paymentMethod === 'card' && cardNumber.replace(/\s/g, '').length < 16) {
      alert("Iltimos, 16 xonali plastik karta raqamingizni to'liq kiriting (Uzcard/Humo)!");
      return;
    }

    // Generate Ticket Number for iPhone 17 Pro Max & Moshina lottery
    const ticketNum = `SHP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      items: cartItems,
      totalAmount: totalSum,
      customerName,
      phone,
      district,
      address,
      paymentMethod,
      cardNumber: paymentMethod === 'card' ? cardNumber : undefined,
      date: new Date().toLocaleDateString('uz-UZ'),
      status: 'Kutilmoqda',
      ticketNumber: ticketNum,
      estimatedDelivery: '1 kunda (Bugun/Ertaga)',
    };

    onCompleteOrder(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0F172A] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-800 my-auto text-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-[#0B0F17] p-5 text-white flex items-center justify-between rounded-t-3xl border-b border-slate-800">
          <div>
            <span className="bg-amber-400 text-black text-[10px] font-black px-2 py-0.5 rounded uppercase shadow-xs">
              XONADONINGIZGA YETKAZISH
            </span>
            <h2 className="text-lg sm:text-xl font-black mt-1 text-white">Buyurtmani Rasmiylashtirish</h2>
            <p className="text-xs text-purple-300">Shopping Market &bull; Andijon viloyati Oltinko&apos;l bozor markazi</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {/* Section 1: Customer & Address */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <MapPin className="w-4 h-4 text-purple-400" />
              1. Qabul qiluvchi va Yetkazib berish manzili
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Ismingiz va Familiyangiz *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Sayidkamol Hamidov"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Telefon raqamingiz *
                </label>
                <input
                  type="text"
                  required
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Tuman / Hudud *
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-semibold text-slate-200 [&>option]:bg-[#151F33]"
                >
                  <option value="Oltinko'l tumani markazi">Oltinko&apos;l tumani markazi</option>
                  <option value="Oltinko'l Jaloliddin Manguberdi">Oltinko&apos;l (Jaloliddin Manguberdi)</option>
                  <option value="Oltinko'l Maslahat shaharchasi">Oltinko&apos;l (Maslahat qishlog&apos;i)</option>
                  <option value="Oltinko'l Qo'shtepa">Oltinko&apos;l (Qo&apos;shtepa MFY)</option>
                  <option value="Oltinko'l Oqbuloq">Oltinko&apos;l (Oqbuloq)</option>
                  <option value="Andijon shahar markazi">Andijon shahar markazi</option>
                  <option value="Boshqa tumanlar">Andijon viloyati boshqa tumanlari</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Aniq ko&apos;cha va Uy raqami *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Mustaqillik ko'chasi, 42-uy"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <CreditCard className="w-4 h-4 text-purple-400" />
              2. To&apos;lov usulini tanlang
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {/* Plastic card option */}
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                  paymentMethod === 'card'
                    ? 'border-purple-500 bg-purple-950/70 text-purple-200 ring-2 ring-purple-500/40'
                    : 'border-slate-800 bg-[#151F33] hover:bg-slate-800 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CreditCard className="w-5 h-5 text-purple-400" />
                  {paymentMethod === 'card' && (
                    <CheckCircle2 className="w-4 h-4 text-purple-400 fill-purple-950" />
                  )}
                </div>
                <div className="mt-2">
                  <strong className="block text-xs font-black text-white">Plastik karta orqali</strong>
                  <span className="text-[10px] text-slate-400">Uzcard / Humo / Visa</span>
                </div>
              </button>

              {/* Cash option */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cash')}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                  paymentMethod === 'cash'
                    ? 'border-purple-500 bg-purple-950/70 text-purple-200 ring-2 ring-purple-500/40'
                    : 'border-slate-800 bg-[#151F33] hover:bg-slate-800 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Banknote className="w-5 h-5 text-emerald-400" />
                  {paymentMethod === 'cash' && (
                    <CheckCircle2 className="w-4 h-4 text-purple-400 fill-purple-950" />
                  )}
                </div>
                <div className="mt-2">
                  <strong className="block text-xs font-black text-white">Naqd pulda (Eshikda)</strong>
                  <span className="text-[10px] text-slate-400">Yetkazilganda to&apos;lash</span>
                </div>
              </button>
            </div>

            {/* Plastic card fields */}
            {paymentMethod === 'card' && (
              <div className="bg-[#0A101D] text-white p-4 rounded-2xl space-y-3 shadow-inner border border-slate-800 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                    Karta to&apos;lovi (Xavfsiz 3D Secure)
                  </span>
                  <span className="text-[10px] text-slate-400">8600 / 9860 / 4000</span>
                </div>

                <div>
                  <label className="text-[10px] text-slate-300 block mb-1">Karta raqami (16 xonali):</label>
                  <input
                    type="text"
                    required={paymentMethod === 'card'}
                    placeholder="8600 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                    className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-sm font-mono tracking-widest text-amber-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div className="w-1/2">
                  <label className="text-[10px] text-slate-300 block mb-1">Muddati (OO/YY):</label>
                  <input
                    type="text"
                    required={paymentMethod === 'card'}
                    placeholder="12/28"
                    value={cardExpiry}
                    onChange={(e) => handleExpiryChange(e.target.value)}
                    className="w-full bg-[#151F33] border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Order Summary & Submit */}
          <div className="bg-[#151F33] border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Buyurtmadagi tovarlar:</span>
              <span className="font-bold text-white">{cartItems.length} xil mahsulot</span>
            </div>
            <div className="flex items-center justify-between text-white font-black text-base pt-2 border-t border-slate-700/80">
              <span>Jami To&apos;lov:</span>
              <span className="text-purple-400 text-xl">{formatPrice(totalSum)}</span>
            </div>

            <div className="bg-amber-950/60 border border-amber-800/50 text-amber-200 text-xs p-2.5 rounded-xl flex items-center gap-2">
              <Ticket className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                To&apos;lovdan so&apos;ng sizga <strong>iPhone 17 Pro Max & Cobalt Moshina</strong> aksiyasi uchun unikal omadli chipta kodi beriladi!
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-black py-3.5 px-4 rounded-xl text-sm transition-all shadow-lg shadow-purple-950 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Buyurtmani Tasdiqlash va Yutuq Olish</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
