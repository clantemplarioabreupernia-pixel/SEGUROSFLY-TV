import React from 'react';
import { CristalDiamondEmblem } from './CristalLogo';

export const CristalVivoQOmegaLogo: React.FC<{ size?: string; showText?: boolean; className?: string }> = ({ size = 'md', showText = true, className = '' }) => {
  const px = size === 'sm' ? 36 : size === 'lg' ? 58 : 46;
  return (
    <div title="SegurosFly TV" className={`inline-flex items-center gap-3 select-none px-3.5 py-2 rounded-xl bg-black border-2 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.25)] ${className}`}>
      <CristalDiamondEmblem sizePx={px} />
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-yellow-400 text-black font-mono font-black text-[9px] tracking-widest">EN VIVO</span>
            <span className="font-black tracking-tight text-white text-xl">Seguros<span className="text-yellow-400">Fly</span> <span className="text-white">TV</span></span>
          </div>
          <span className="font-mono font-bold tracking-wider text-yellow-300 text-[10px] mt-1">MAS QUE UN SEGURO DE VIAJE • +190 PAISES</span>
        </div>
      )}
    </div>
  );
};
