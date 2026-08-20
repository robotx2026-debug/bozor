import React, { useState } from 'react';
import { Smartphone, Car, Ticket, Sparkles, MapPin, Trophy, ShieldCheck } from 'lucide-react';

interface GiveawayModalProps {
  isOpen: boolean;
  onClose: () => void;
  userTicketsCount: number;
}

export const GiveawayModal: React.FC<GiveawayModalProps> = ({
  isOpen,
  onClose,
  userTicketsCount,
}) => {
  const [ticketInput, setTicketInput] = useState('');
  const [checkResult, setCheckResult] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCheckTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketInput.trim()) return;
    if (ticketInput.toUpperCase().startsWith('SHP-') || ticketInput.toUpperCase().startsWith('SKM-') || ticketInput.length >= 4) {
      setCheckResult(`Chipta #${ticketInput.toUpperCase()} faol! Siz Shopping Market super tirajiga muvaffaqiyatli ro'yxatdan o'tgansiz.`);
    } else {
      setCheckResult('Chipta raqamini to\'g\'ri kiriting (Masalan: SHP-7842).');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0F172A] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-800 flex flex-col text-slate-100">
        {/* Modal Header */}
        <div className="bg-gradient-to-br from-purple-950 via-indigo-950 to-[#0B0F17] p-6 text-white relative rounded-t-2xl overflow-hidden border-b border-slate-800">
          <div className="absolute right-0 top-0 opacity-10 text-white pointer-events-none">
            <Trophy className="w-64 h-64 -mr-10 -mt-10" />
          </div>

          <div className="flex items-start justify-between relative z-10">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-amber-400 text-black text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 shadow-xs">
                <Sparkles className="w-3.5 h-3.5" /> SUPER YUTUQLAR 2026
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                iPhone 17 Pro Max & Chevrolet Cobalt Aksiya!
              </h2>
              <p className="text-purple-300 text-xs sm:text-sm mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> Shopping Market &bull; Andijon viloyati Oltinko&apos;l tumani xaridorlari uchun
              </p>
            </div>
            <button
              onClick={onClose}
              className="bg-slate-800/80 hover:bg-slate-700 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Main Prizes Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* iPhone 17 Pro Max Card */}
            <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-4 relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-black flex items-center justify-center shrink-0 shadow-md">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <span className="bg-amber-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full">
                    3 TA BONUS PHONE
                  </span>
                  <h3 className="font-black text-white text-base mt-0.5">
                    iPhone 17 Pro Max
                  </h3>
                  <p className="text-xs text-amber-300/80 font-medium">
                    Eng ko&apos;p buyurtma bergan mijozlarga taqdim etiladi!
                  </p>
                </div>
              </div>
            </div>

            {/* Cobalt Car Card */}
            <div className="bg-purple-950/40 border border-purple-800/60 rounded-xl p-4 relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <span className="bg-purple-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full">
                    BOSH SOVRIN
                  </span>
                  <h3 className="font-black text-white text-base mt-0.5">
                    Chevrolet Cobalt Moshina
                  </h3>
                  <p className="text-xs text-purple-300/80 font-medium">
                    Omadli chipta egalari o&apos;rtasida jonli efirda o&apos;ynaladi.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* User's Ticket Status */}
          <div className="bg-[#0B0F17] border border-slate-800 text-white rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-400 text-black flex items-center justify-center font-black">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium">Sizning yutuqli chiptalaringiz soni:</p>
                <h4 className="text-xl font-black text-amber-400">{userTicketsCount} ta chipta</h4>
              </div>
            </div>
            <p className="text-xs text-slate-400 text-center sm:text-right max-w-xs">
              Har bir 100,000 so&apos;mlik xarid uchun tizim tomonidan avtomatik 1 ta chipta kiritiladi!
            </p>
          </div>

          {/* Ticket Checker */}
          <div className="bg-[#151F33] border border-slate-800 rounded-xl p-4">
            <h4 className="font-bold text-white text-sm mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Chiptani tekshirish
            </h4>
            <form onSubmit={handleCheckTicket} className="flex gap-2">
              <input
                type="text"
                placeholder="Raqamni kiriting (masalan: SHP-8821)"
                value={ticketInput}
                onChange={(e) => setTicketInput(e.target.value)}
                className="flex-1 bg-[#0F172A] border border-slate-700 text-white placeholder-slate-500 rounded-lg px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="submit"
                className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                Tekshirish
              </button>
            </form>
            {checkResult && (
              <p className="mt-2 text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-800/50 p-2.5 rounded-lg">
                {checkResult}
              </p>
            )}
          </div>

          {/* Conditions & Location Rules */}
          <div className="space-y-2 text-xs text-slate-400">
            <h5 className="font-bold text-slate-200 text-xs uppercase tracking-wider">Aksiya shartlari:</h5>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>
                Buyurtmalarni Oltinko&apos;l va Andijon bo&apos;ylab qabul qilishda plastik karta yoki naqd pulda to&apos;lash mumkin.
              </li>
              <li>
                Sotuvchilar o&apos;zlari mahsulot joylagan holda ham aksiyada ishtirok etishi mumkin.
              </li>
              <li>
                G&apos;oliblar Shopping Market Oltinko&apos;l markaziy do&apos;koni oldida va onlayn jonli efirda aniqlanadi.
              </li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#0B0F17] border-t border-slate-800 rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="bg-purple-700 hover:bg-purple-600 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            Tushundim, davom etish
          </button>
        </div>
      </div>
    </div>
  );
};
