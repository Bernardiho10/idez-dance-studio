import React, { useState } from 'react';
import { useBooking } from '../../contexts/BookingContext';
import { ALL_SERVICES, CREATIVE_DIRECTION_OPTIONS } from '../../data/rateCards';
import { Calculator, MapPin, AlertCircle, ArrowRight } from 'lucide-react';

export const RateCardsSection: React.FC = () => {
  const { openWizardWithService } = useBooking();

  const [calcServiceId, setCalcServiceId] = useState<string>('wed-grand-entourage');
  const [calcCd, setCalcCd] = useState<'none' | 'lite' | 'full'>('lite');
  const [calcLocation, setCalcLocation] = useState<'abuja' | 'outside_abuja'>('abuja');
  const [calcRush, setCalcRush] = useState<boolean>(false);
  const [calcPaymentChoice, setCalcPaymentChoice] = useState<'deposit_70' | 'full_100'>(
    'deposit_70'
  );

  const selectedService = ALL_SERVICES.find((s) => s.id === calcServiceId) || ALL_SERVICES[0];
  const cdOption =
    CREATIVE_DIRECTION_OPTIONS.find((c) => c.id === calcCd) || CREATIVE_DIRECTION_OPTIONS[0];

  const basePrice = selectedService.startingPrice;
  const cdPrice = cdOption.price;
  const subtotal = basePrice + cdPrice;
  const rushFee = calcRush ? Math.round(subtotal * 0.25) : 0;
  const total = subtotal + rushFee;
  const deposit70 = Math.round(total * 0.7);
  const balance30 = total - deposit70;
  const payNow = calcPaymentChoice === 'deposit_70' ? deposit70 : total;

  const handleProceed = () => {
    openWizardWithService(calcServiceId, selectedService.category, {
      creativeDirection: calcCd,
      eventLocation: calcLocation,
      isRushDelivery: calcRush,
      rushFeePercentage: calcRush ? 25 : 0,
      paymentChoice: calcPaymentChoice,
    });
  };

  return (
    <section
      id="rates"
      className="cv-auto py-20 sm:py-24 lg:py-32 bg-[#060508] relative border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.24em] text-champagne-300">
            <Calculator className="w-3.5 h-3.5 text-champagne-400" />
            <span>Interactive Cost & Deposit Calculator</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#f8f4ee] tracking-tight">
            Estimate Your{' '}
            <span className="italic font-normal gold-text-gradient">70% Date-Lock Deposit</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base">
            Pick your experience, test creative direction add-ons, and carry your exact choices
            straight into the booking calendar.
          </p>
        </div>

        {/* Calculator Panel */}
        <div className="velvet-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-7 p-6 sm:p-9 space-y-6">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400 mb-2">
                  1. Select Experience
                </label>
                <select
                  value={calcServiceId}
                  onChange={(e) => setCalcServiceId(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#120e18] border border-white/12 text-[#f8f4ee] text-sm focus:outline-none focus:border-champagne-400"
                >
                  <optgroup label="Wedding & Signature Entrances">
                    {ALL_SERVICES.filter((s) => s.category === 'wedding').map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.priceFormatted})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Mamma Mia, Aerial & Performers">
                    {ALL_SERVICES.filter((s) => s.category === 'performers').map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.priceFormatted})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Corporate Event Experiences">
                    {ALL_SERVICES.filter((s) => s.category === 'corporate').map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.priceFormatted})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Dance Training & Lessons">
                    {ALL_SERVICES.filter((s) => s.category === 'training').map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.priceFormatted})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {selectedService.description}
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400 mb-2">
                  2. Creative Direction Tier
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {CREATIVE_DIRECTION_OPTIONS.map((cd) => (
                    <button
                      key={cd.id}
                      type="button"
                      onClick={() => setCalcCd(cd.id)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        calcCd === cd.id
                          ? 'bg-[#ed1b35]/15 border-[#ed1b35] text-white'
                          : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-white truncate">
                        {cd.title.replace('Creative Direction ', '')}
                      </span>
                      <span className="block text-xs text-champagne-200 font-mono mt-1">
                        {cd.priceFormatted}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400 mb-2">
                  3. Event Location
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCalcLocation('abuja')}
                    className={`p-3 rounded-xl flex items-center justify-center gap-2 border text-xs font-semibold transition-all ${
                      calcLocation === 'abuja'
                        ? 'bg-white/10 border-champagne-400/60 text-white'
                        : 'bg-white/[0.03] border-white/10 text-zinc-400'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#ed1b35]" />
                    Within Abuja (FCT)
                  </button>

                  <button
                    type="button"
                    onClick={() => setCalcLocation('outside_abuja')}
                    className={`p-3 rounded-xl flex items-center justify-center gap-2 border text-xs font-semibold transition-all ${
                      calcLocation === 'outside_abuja'
                        ? 'bg-champagne-400/15 border-champagne-400 text-champagne-100'
                        : 'bg-white/[0.03] border-white/10 text-zinc-400'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-champagne-300" />
                    Outside Abuja
                  </button>
                </div>

                {calcLocation === 'outside_abuja' && (
                  <div className="p-3 mt-2.5 rounded-xl bg-champagne-400/10 border border-champagne-400/25 text-xs text-champagne-100 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-champagne-300" />
                    <span>
                      Events outside Abuja attract separate transportation, accommodation, and
                      logistics charges per our official terms.
                    </span>
                  </div>
                )}
              </div>

              <label className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
                <div>
                  <span className="text-xs font-semibold text-white block">
                    Event within the next 7 days?
                  </span>
                  <span className="text-[11px] text-zinc-400 block">
                    Delivery within 7 days attracts a 20–50% rush fee (25% estimated here)
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={calcRush}
                  onChange={(e) => setCalcRush(e.target.checked)}
                  className="w-5 h-5 accent-[#ed1b35] rounded cursor-pointer"
                />
              </label>
            </div>

            {/* Right Summary */}
            <div className="lg:col-span-5 p-6 sm:p-9 bg-[#0e0b13] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-editorial text-2xl font-semibold text-white">
                    Estimated Summary
                  </h3>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                    NGN (₦)
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between text-zinc-300">
                    <span>Starting Package Fee</span>
                    <span className="font-mono font-semibold text-white">
                      ₦{basePrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Creative Direction</span>
                    <span className="font-mono font-semibold text-white">
                      ₦{cdPrice.toLocaleString()}
                    </span>
                  </div>
                  {calcRush && (
                    <div className="flex justify-between text-rose-300 font-medium">
                      <span>Rush Delivery Fee (25%)</span>
                      <span className="font-mono">+₦{rushFee.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-white/10 flex justify-between text-sm font-bold text-white">
                    <span>Total Starting Value</span>
                    <span className="font-mono text-champagne-200 text-base">
                      ₦{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Payment Choice */}
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-400 block">
                    Payment Choice at Checkout
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCalcPaymentChoice('deposit_70')}
                      className={`p-3 rounded-xl text-left text-xs border transition-all ${
                        calcPaymentChoice === 'deposit_70'
                          ? 'bg-[#ed1b35] text-white font-semibold border-[#ed1b35]'
                          : 'bg-white/[0.04] text-zinc-400 border-white/10'
                      }`}
                    >
                      <span className="block text-[9px] uppercase tracking-wider opacity-80">
                        Official Term
                      </span>
                      <span>70% Deposit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcPaymentChoice('full_100')}
                      className={`p-3 rounded-xl text-left text-xs border transition-all ${
                        calcPaymentChoice === 'full_100'
                          ? 'bg-[#ed1b35] text-white font-semibold border-[#ed1b35]'
                          : 'bg-white/[0.04] text-zinc-400 border-white/10'
                      }`}
                    >
                      <span className="block text-[9px] uppercase tracking-wider opacity-80">
                        Pay Once
                      </span>
                      <span>100% In Full</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-champagne-400/20 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-white font-semibold">
                    <span>Due Today</span>
                    <span className="text-xl font-bold text-emerald-400 font-mono">
                      ₦{payNow.toLocaleString()}
                    </span>
                  </div>
                  {calcPaymentChoice === 'deposit_70' && (
                    <div className="flex justify-between text-zinc-400 text-[11px] pt-1 border-t border-white/5">
                      <span>Balance (Before event date)</span>
                      <span className="text-zinc-200 font-mono">₦{balance30.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={handleProceed}
                  className="btn-shimmer w-full py-3.5 rounded-full bg-gradient-to-r from-[#ed1b35] to-[#b91127] hover:from-[#f42b44] hover:to-[#d31630] text-white font-semibold text-xs uppercase tracking-[0.14em] shadow-lg shadow-[#ed1b35]/30 transition-all flex items-center justify-center gap-2"
                >
                  <span>Continue to Calendar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
