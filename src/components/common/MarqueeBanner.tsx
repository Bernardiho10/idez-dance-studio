import React from 'react';

export const MarqueeBanner: React.FC = () => {
  const items = [
    { text: 'GRAND ENTOURAGE FOR COUPLES ENTRANCE', accent: true },
    { text: 'MAMMA MIA THEMED STORYLINE DANCE', accent: false },
    { text: 'WEDDING AFTERPARTY TAKEOVER', accent: true },
    { text: 'SUSPENDED AERIAL HOOP PERFORMANCE', accent: false },
    { text: 'SIGNATURE WEDDING EXPERIENCE · FROM ₦1,500,000', accent: true },
    { text: '70% NON-REFUNDABLE DEPOSIT LOCKS YOUR DATE', accent: false },
    { text: 'CORPORATE & BRAND PRODUCTIONS · FROM ₦1,500,000', accent: true },
    { text: 'ABUJA STUDIO & NATIONWIDE TRAVEL', accent: false },
  ];

  return (
    <div className="relative w-full overflow-hidden py-3.5 bg-[#09070d] border-y border-champagne-400/15">
      <div className="pointer-events-none absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-[#060508] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-[#060508] to-transparent z-10" />

      <div className="flex w-max animate-marquee space-x-10 select-none">
        {[...items, ...items].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center space-x-4 text-[11px] font-mono tracking-[0.2em] uppercase whitespace-nowrap"
          >
            <span className="text-champagne-400/70">◆</span>
            <span className={item.accent ? 'text-[#f8f4ee] font-semibold' : 'text-zinc-400'}>
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
