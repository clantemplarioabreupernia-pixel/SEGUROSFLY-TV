import React, { useState, useEffect } from 'react';
import { Clock, ShieldCheck, MessageCircle, Award } from 'lucide-react';
import { SegurosFlyLogo } from './SegurosFlyLogo';

interface StatusBarProps {
  nodeName?: string;
  isLive?: boolean;
  isAudioUnmuted?: boolean;
  onToggleAudioUnmute?: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => setTimeStr(new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b-2 border-[#F8B133] shadow-sm">
      {/* Cinta superior de campaña idéntica a ://segurosfly.com */}
      <div className="w-full bg-[#123550] text-white text-[11px] font-bold py-1.5 px-4 flex flex-wrap items-center justify-center gap-3 tracking-wide">
        <span><span className="text-[#F8B133]">✦</span> CYBER WEEK: <span className="text-[#F8B133]">70% OFF</span> EN TU ASISTENCIA DE VIAJE</span>
        <span className="hidden md:inline"><span className="text-[#F8B133]">✦</span> +2.900 VIAJEROS PROTEGIDOS • +190 PAÍSES • 24/7 ATENCIÓN INMEDIATA</span>
        <span><span className="text-[#F8B133]">✦</span> RESPALDO KORIS &amp; LLOYD&apos;S OF LONDON</span>
      </div>

      {/* Barra de navegación oficial SegurosFly */}
      <div className="max-w-[1600px] mx-auto px-4 py-2 flex items-center justify-between gap-2">
        <SegurosFlyLogo size="md" showText={true} />

        <nav className="hidden xl:flex items-center gap-5 text-xs font-extrabold text-[#123550]">
          <span className="border-b-2 border-[#F8B133] pb-0.5">Turismo</span>
          <span>Estudiantes</span>
          <span>Negocios y Nómadas</span>
          <span>Adulto Mayor</span>
          <span>Viajes con Mascotas</span>
          <span>eSIM &amp; Salas VIP</span>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eef2f8] text-[#123550] text-[11px] font-extrabold">
            <Award className="w-3.5 h-3.5 text-[#123550]" />
            <span>Meta Verified • AirHelp</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eef2f8] text-[#123550] text-xs font-mono font-extrabold">
            <Clock className="w-3.5 h-3.5" />
            <span>{timeStr}</span>
          </div>
          <a
            href="https://://segurosfly.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8B133] hover:bg-[#e5a12e] text-[#123550] font-extrabold text-xs whitespace-nowrap shrink-0 transition shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Cotizar por WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};


