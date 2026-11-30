import React, { useState } from 'react';

export const CristalDiamondEmblem: React.FC<{ className?: string; sizePx?: number }> = ({ className = '', sizePx = 44 }) => (
  <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`} style={{ width: sizePx, height: sizePx }}>
    <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
      <path d="M26 6 C46 22, 68 46, 76 68 C54 58, 34 40, 22 24 C20 16, 22 10, 26 6 Z" fill="#123550" />
      <path d="M20 34 C40 48, 60 66, 68 82 C48 75, 30 62, 20 48 C18 42, 18 38, 20 34 Z" fill="#123550" />
      <path d="M24 58 C40 69, 54 81, 60 93 C44 88, 30 78, 24 68 Z" fill="#123550" />
      <path d="M36 82 C47 89, 55 97, 56 107 C45 104, 37 97, 36 82 Z" fill="#123550" />
      <path d="M22 66 C4 84, 18 98, 54 84 C88 70, 108 42, 92 30 C84 24, 72 25, 62 28" stroke="#F8B133" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M66 21 L54 29 L67 34 Z" fill="#F8B133" />
    </svg>
  </div>
);

export const SEGUROSFLYLogo: React.FC<{ size?: string; showText?: boolean; className?: string }> = ({ size = 'md', showText = true, className = '' }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div className={`inline-flex items-center gap-3 select-none bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-sm ${className}`}>
      {!imgError ? (
        <img
          src="https://segurosfly.com/segurosfly-logo.svg?v=2"
          alt="SegurosFly"
          onError={() => setImgError(true)}
          className={size === 'sm' ? 'h-8 w-auto' : 'h-10 w-auto'}
        />
      ) : (
        <>
          <CristalDiamondEmblem sizePx={42} />
          {showText && (
            <span className="font-extrabold tracking-tight text-[#123550] text-2xl">
              Seguros <span className="text-[#F8B133]">Fly</span>
            </span>
          )}
        </>
      )}
      <span className="px-2 py-0.5 text-[10px] font-extrabold bg-[#123550] text-[#F8B133] rounded-full uppercase tracking-wider">
        TV EN VIVO
      </span>
    </div>
  );
};

export const CristalLogo = SEGUROSFLYLogo;
export const SEGUROSFLYDiamondEmblem = CristalDiamondEmblem;


