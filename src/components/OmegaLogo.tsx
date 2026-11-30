import React from 'react';
import SEGUROSFLYLogoImg from '../assets/images/SEGUROSFLY_logo_1786769454829.jpg';

interface SEGUROSFLYLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const SEGUROSFLYLogo: React.FC<SEGUROSFLYLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const sizeMap = {
    sm: { img: 'w-7 h-7', text: 'text-xs', sub: 'text-[9px]' },
    md: { img: 'w-10 h-10', text: 'text-sm', sub: 'text-[10px]' },
    lg: { img: 'w-14 h-14', text: 'text-base', sub: 'text-xs' },
    xl: { img: 'w-20 h-20', text: 'text-xl', sub: 'text-sm' },
  };

  const selected = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* SEGUROSFLY Gem & Eye Logo with Cyan/Sapphire Glow */}
      <div className="relative group shrink-0">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FACC15] via-[#0099ff] to-[#00ff88] rounded-full blur-[4px] opacity-80 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
        <img
          src={SEGUROSFLYLogoImg}
          alt="SEGUROSFLY TV - La emisora que une a la familia"
          className={`relative ${selected.img} rounded-full object-cover border border-[#FACC15] shadow-[0_0_15px_rgba(0,240,255,0.7)]`}
        />
      </div>

      {showText && (
        <div className="flex flex-col tracking-wider">
          <div className="flex items-center gap-1.5 leading-tight">
            <span className={`font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FACC15] to-[#00ff88] ${selected.text} drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]`}>
              SEGUROSFLY TV
            </span>
          </div>
          <span className={`font-mono font-bold tracking-widest text-[#123550] font-black ${selected.sub}`}>
            ASISTENCIA AL VIAJERO +190 PAISES</span>
          <span className="text-[8px] text-[#123550] font-black/80 font-mono tracking-normal">
            UNA PRODUCCIÓN DEL GRUPO FAMILIAR FLY GROUP CORP</span>
        </div>
      )}
    </div>
  );
};












