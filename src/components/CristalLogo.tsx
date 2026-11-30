import React from 'react';

export const CristalDiamondEmblem: React.FC<{ className?: string; sizePx?: number }> = ({ className = '', sizePx = 48 }) => (
  <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`} style={{ width: sizePx, height: sizePx }}>
    <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
      <defs>
        <linearGradient id="sfOrbitGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <path d="M26 6 C46 22, 68 46, 76 68 C54 58, 34 40, 22 24 C20 16, 22 10, 26 6 Z" fill="#0F3152" stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M20 34 C40 48, 60 66, 68 82 C48 75, 30 62, 20 48 C18 42, 18 38, 20 34 Z" fill="#0F3152" stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M24 58 C40 69, 54 81, 60 93 C44 88, 30 78, 24 68 Z" fill="#0F3152" stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M36 82 C47 89, 55 97, 56 107 C45 104, 37 97, 36 82 Z" fill="#0F3152" stroke="#FFFFFF" strokeWidth="1.2" />
      <path d="M22 66 C4 84, 18 98, 54 84 C88 70, 108 42, 92 30 C84 24, 72 25, 62 28" stroke="url(#sfOrbitGrad)" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M66 21 L54 29 L67 34 Z" fill="#F59E0B" />
    </svg>
  </div>
);

export const SEGUROSFLYLogo: React.FC<{ size?: string; showText?: boolean; className?: string }> = ({ size = 'md', showText = true, className = '' }) => {
  const px = size === 'sm' ? 38 : size === 'lg' ? 62 : 50;
  return (
    <div className={`inline-flex items-center gap-3 select-none bg-white px-3.5 py-1.5 rounded-xl border-2 border-yellow-400 shadow-md ${className}`}>
      <CristalDiamondEmblem sizePx={px} />
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold tracking-tight text-[#0F3152] text-2xl">
              Seguros <span className="text-[#F59E0B]">Fly</span>
            </span>
            <span className="px-1.5 py-0.5 text-[10px] font-black bg-[#0F3152] text-yellow-400 rounded">
              TV
            </span>
          </div>
          <span className="font-mono font-bold tracking-wider text-[#0F3152]/80 text-[9px] mt-0.5">
            MAS QUE UN SEGURO DE VIAJE
          </span>
        </div>
      )}
    </div>
  );
};

export const CristalLogo = SEGUROSFLYLogo;
export const SEGUROSFLYDiamondEmblem = CristalDiamondEmblem;
