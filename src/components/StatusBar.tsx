import React, { useState, useEffect } from 'react';
import { Clock, ShieldCheck, Globe, PhoneCall } from 'lucide-react';
import { CristalLogo } from './CristalLogo';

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
      {/* Cinta superior promocional idéntica a segurosfly.com/es */}
      <div className="w-full bg-[#123550] text-white text-[11px] font-bold py-1 px-4 text-center tracking-wide">
        <span className="text-[#F8B133]">✦</span> MÁS QUE UN SEGURO DE VIAJE — +2.900 VIAJEROS PROTEGIDOS EN +190 PAÍSES <span className="text-[#F8B133]">✦</span> EMERGENCIAS 24/7: +1 954 472 1895
      </div>
      <div className="max-w-[1600px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-4">
        <CristalLogo size="md" showText={true} />
        <nav className="hidden xl:flex items-center gap-6 text-xs font-bold text-[#123550]">
          <span className="border-b-2 border-[#F8B133] pb-0.5">Tipos de Asistencia</span>
          <span>Requisitos de Viaje</span>
          <span>eSIM de Viaje</span>
          <span>Validar Certificado</span>
          <span>Preguntas Frecuentes</span>
        </nav>
        <div className="flex items-center gap-2.5">
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eef2f8] text-[#123550] text-xs font-bold">
            <Clock className="w-3.5 h-3.5 text-[#123550]" />
            <span>{timeStr}</span>
          </div>
          <a
            href="https://segurosfly.com/es"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8B133] hover:bg-[#e5a12e] text-[#123550] font-extrabold text-xs transition shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Cotizar Ahora</span>
          </a>
        </div>
      </div>
    </header>
  );
};
