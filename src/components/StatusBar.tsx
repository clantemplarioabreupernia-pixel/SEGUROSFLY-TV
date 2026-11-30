import React, { useState, useEffect } from 'react';
import { Radio, ShieldCheck, Clock, CheckCircle2, Activity, Wifi } from 'lucide-react';
import { CristalLogo as SEGUROSFLYLogo } from './SEGUROSFLYLogo';

interface StatusBarProps {
  nodeName?: string;
  isLive?: boolean;
  isAudioUnmuted?: boolean;
  onToggleAudioUnmute?: () => void;
  isCameraActive?: boolean;
  onToggleCamera?: () => void;
  isMicActive?: boolean;
  onToggleMic?: () => void;
  onRefreshSignals?: () => void;
  isPhoneConnected?: boolean;
  onOpenMobileModal?: () => void;
  onSwitchToReporter?: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  nodeName = 'CUENCA // NODO CIENTÃFICO OMEGA // DIVULGACIÃ“N AEROESPACIAL & IA',
  isLive = true,
  isPhoneConnected = false,
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [ecuadorTimeStr, setEcuadorTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
      setEcuadorTimeStr(now.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#04060e] text-[#f472b6] text-xs py-1.5 px-3 sm:px-5 border-b border-pink-950/40 flex flex-wrap items-center justify-between tracking-wider font-mono select-none shadow-[0_2px_15px_rgba(0,0,0,0.8)] gap-2">
      {/* Station Badge & Region */}
      <div className="flex items-center gap-2.5">
        <SEGUROSFLYLogo size="sm" showText={true} />

        <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-pink-950/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
          <span className="text-pink-300 text-[11px] font-bold">{nodeName}</span>
        </div>
      </div>

      {/* Telemetry Status Indicators */}
      <div className="flex items-center gap-2 sm:gap-3 text-[11px]">
        {/* Signal Matriz Badge */}
        <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded text-[10px] font-bold">
          <Wifi className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span>SEÃ‘AL MATRIZ 1080P 60FPS</span>
        </div>

        {/* Mobile Link indicator if connected */}
        {isPhoneConnected && (
          <div className="flex items-center gap-1 bg-emerald-950/60 text-emerald-300 border border-emerald-500/50 px-2 py-0.5 rounded text-[10px] font-bold">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>MÃ“VIL ENLAZADO</span>
          </div>
        )}

        {/* Official Ecuador Clock */}
        <div className="flex items-center gap-1.5 font-mono text-[#fef08a] bg-[#0c1e38] border border-[#00d2ff]/30 px-2 py-0.5 rounded text-[11px]">
          <Clock className="w-3 h-3 text-[#00d2ff]" />
          <span>ðŸ•’ ECU: <strong>{ecuadorTimeStr}</strong></span>
        </div>
      </div>
    </div>
  );
};






