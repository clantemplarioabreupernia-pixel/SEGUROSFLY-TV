import React from 'react';
import { SEGUROSFLYDiamondEmblem } from './SEGUROSFLYLogo';

interface SEGUROSFLYVivoQOmegaLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const SEGUROSFLYVivoQOmegaLogo: React.FC<SEGUROSFLYVivoQOmegaLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const sizeMap = {
    sm: { px: 34, text: 'text-sm', sub: 'text-[9px]' },
    md: { px: 44, text: 'text-lg', sub: 'text-[10px]' },
    lg: { px: 56, text: 'text-xl', sub: 'text-xs' },
    xl: { px: 68, text: 'text-2xl', sub: 'text-sm' },
  };
  const s = sizeMap[size] || sizeMap.md;

  return (
    <div
      title="SEGUROSFLY TV • Más que un seguro de viaje"
      className={`inline-flex items-center gap-3 select-none px-3 py-1.5 rounded-xl bg-[#0A2540]/90 border border-amber-400/40 shadow-[0_0_20px_rgba(245,158,11,0.2)] ${className}`}
    >
      <SEGUROSFLYDiamondEmblem sizePx={s.px} />
      {showText && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-[#0A2540] font-mono font-black text-[9px] tracking-widest">
              FLY LIVE
            </span>
            <span className={`font-black tracking-tight text-white ${s.text}`}>
              Seguros<span className="text-amber-400">Fly</span> <span className="text-sky-400">TV</span>
            </span>
          </div>
          <span className={`font-mono font-bold tracking-wider text-sky-300 ${s.sub}`}>
            MÁS QUE UN SEGURO DE VIAJE • +190 PAÍSES
          </span>
        </div>
      )}
    </div>
  );
};





