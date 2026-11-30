import React from 'react';

export const CristalDiamondEmblem: React.FC<{ className?: string; sizePx?: number }> = ({ className = '', sizePx = 48 }) => (
  <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`} style={{ width: sizePx, height: sizePx }}>
    <svg viewBox="0 0 120 100" fill="none" xmlns="http://w3.org" className="w-full h-full drop-shadow-[0_2px_10px_rgba(250,204,21,0.5)]">
      <path d="M38 14 C56 22, 68 33, 72 44 C56 40, 42 30, 38 14 Z" fill="#FFFFFF" />
      <path d="M32 31 C52 38, 65 48, 69 58 C52 55, 37 45, 32 31 Z" fill="#FFFFFF" />
      <path d="M35 49 C53 55, 65 63, 68 72 C52 70, 39 61, 35 49 Z" fill="#FFFFFF" />
      <path d="M43 66 C57 71, 66 78, 68 86 C54 84, 45 76, 43 66 Z" fill="#FFFFFF" />
      <path d="M16 74 C34 54, 62 42, 96 36" stroke="#FACC15" strokeWidth="7" strokeLinecap="round" />
      <path d="M90 27 L108 34 L94 46 Z" fill="#FACC15" />
    </svg>
  </div>
);

export const SEGUROSFLYLogo: React.FC<{ size?: string; showText?: boolean; className?: string }> = ({ size = 'md', showText = true, className = '' }) => {
  const px = size === 'sm' ? 38 : size === 'lg' ? 60 : 48;
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <CristalDiamondEmblem sizePx={px} />
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span className="font-black tracking-tight text-white text-xl">Seguros<span className="text-yellow-400">Fly</span></span>
            <span className="px-1.5 py-0.5 text-[9px] font-black bg-yellow-400 text-black rounded">TV</span>
          </div>
          <span className="font-mono font-bold tracking-widest text-yellow-300 text-[10px] mt-1">MAS QUE UN SEGURO DE VIAJE</span>
        </div>
      )}
    </div>
  );
};

export const CristalLogo = SEGUROSFLYLogo;

export const SEGUROSFLYDiamondEmblem = CristalDiamondEmblem;
