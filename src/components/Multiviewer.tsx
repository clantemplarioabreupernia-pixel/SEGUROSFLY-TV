import React, { useState } from 'react';
import {
  Camera,
  Smartphone,
  Globe,
  Film,
  Radio,
  Plus,
  Check,
  Tv,
} from 'lucide-react';
import { SourceId, LayoutMode, LowerThirdConfig } from '../types';

interface MultiviewerProps {
  pgmSourceId: SourceId;
  pvwSourceId: SourceId;
  layoutMode: LayoutMode;
  pipSourceId: SourceId;
  sourcesMap: Map<SourceId, HTMLVideoElement | null>;
  lowerThird: LowerThirdConfig;
  tickerText: string;
  tickerOffset: number;
  showBugLogo: boolean;
  selectedExternalChannel?: string;
  currentChannelName?: string;
  onChangeExternalChannel?: (channelId: string) => void;
  onConnectCustomExternalUrl?: (url: string) => void;
  onSelectPvw: (id: SourceId) => void;
  onSelectPgm: (id: SourceId) => void;
  onOpenMobileModal: () => void;
  isPhoneConnected?: boolean;
  reporterName?: string;
}

export const Multiviewer: React.FC<MultiviewerProps> = ({
  pgmSourceId,
  pvwSourceId,
  onConnectCustomExternalUrl,
  onSelectPvw,
  onSelectPgm,
  onOpenMobileModal,
  isPhoneConnected = false,
  reporterName = 'REPORTERO MÓVIL (CALLE)',
}) => {
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [customStreamUrl, setCustomStreamUrl] = useState('');

  return (
    <div className="w-full bg-[#06060c] border border-cyan-900/60 rounded-xl p-3 sm:p-4 my-2 shadow-[0_0_30px_rgba(0,0,0,0.8)] select-none">
      {/* Matrix Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 pb-2 border-b border-gray-800/80 gap-2 font-mono">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#123550] font-black animate-pulse" />
          <h3 className="text-[#123550] font-black font-bold text-xs sm:text-sm uppercase tracking-wider text-left">
            CONSOLA DE FUENTES EN VIVO (4 CANALES)
          </h3>
        </div>

        <div className="flex items-center gap-2 text-[10px]">
          <span className="flex items-center gap-1 text-emerald-400 font-bold bg-[#0c1410] px-2 py-0.5 rounded border border-emerald-900/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            PREPARAR = PVW (VERDE)
          </span>
          <span className="flex items-center gap-1 text-red-400 font-bold bg-[#140c0c] px-2 py-0.5 rounded border border-red-900/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
            AL AIRE = PGM (EN VIVO)
          </span>
        </div>
      </div>

      {/* 4 Inputs Grid (CAM 1, CAM 2, SEÑAL 3, MEDIA 4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {/* SOURCE 1: CAM 1 ESTUDIO */}
        <SourceMonitorCard
          id="cam1"
          title="CAM 1 // ESTUDIO CENTRAL"
          subtitle="Estudio Ejecutivo en Vivo (Cámara & Audio)"
          description="Transmisión directa del presentador o asesor de SegurosFly en vivo."
          icon={<Camera className="w-3.5 h-3.5 text-[#123550] font-black" />}
          isPgm={pgmSourceId === 'cam1'}
          isPvw={pvwSourceId === 'cam1'}
          onSelectPvw={() => onSelectPvw('cam1')}
          onSelectPgm={() => onSelectPgm('cam1')}
        />

        {/* SOURCE 2: CAM 2 REPORTERO MÓVIL */}
        <SourceMonitorCard
          id="cam2"
          title="CAM 2 // REPORTERO MÓVIL"
          subtitle={isPhoneConnected ? `📱 ${reporterName}` : 'Enlace Móvil desde Aeropuerto / Destino'}
          description={
            isPhoneConnected
              ? '● TelÃ©fono transmitiendo cámara y micrÃ³fono en vivo por WebRTC (<50ms).'
              : 'Escanea el código QR con cualquier smartphone para transmitir en vivo sin instalar apps.'
          }
          icon={<Smartphone className={`w-3.5 h-3.5 ${isPhoneConnected ? 'text-emerald-400 animate-pulse' : 'text-[#123550] font-black'}`} />}
          isPgm={pgmSourceId === 'cam2'}
          isPvw={pvwSourceId === 'cam2'}
          onSelectPvw={() => onSelectPvw('cam2')}
          onSelectPgm={() => onSelectPgm('cam2')}
          actionButton={
            <button
              type="button"
              onClick={onOpenMobileModal}
              className={`mt-1 w-full border py-1 px-1.5 text-[9px] font-mono font-bold rounded transition-all flex items-center justify-center gap-1 shadow-sm ${
                isPhoneConnected
                  ? 'bg-emerald-950/90 hover:bg-emerald-600 border-emerald-500/60 text-emerald-200 hover:text-black font-extrabold'
                  : 'bg-yellow-950/90 hover:bg-yellow-600 border-yellow-500/60 text-[#123550] font-black hover:text-black font-extrabold animate-pulse'
              }`}
            >
              <span>{isPhoneConnected ? '📱 VER ESTADO DEL CELULAR' : '📱 CONECTAR CELULAR (QR)'}</span>
            </button>
          }
        />

        {/* SOURCE 3: PROGRAMACIÓN & CINE (PLAYOUT 24/7) */}
        <SourceMonitorCard
          id="external"
          title="SEÑAL 3 // PROGRAMACIÓN & CINE (PLAYOUT 24/7)"
          subtitle="PelÃ­culas, Series, Documentales y Escaleta"
          description="Transmisión continua de películas completas, series y programación general."
          icon={<Globe className="w-3.5 h-3.5 text-[#123550] font-black" />}
          isPgm={pgmSourceId === 'external'}
          isPvw={pvwSourceId === 'external'}
          onSelectPvw={() => onSelectPvw('external')}
          onSelectPgm={() => onSelectPgm('external')}
          actionButton={
            <div className="flex flex-col gap-1 mt-1">
              <button
                type="button"
                onClick={() => setShowUrlInput(!showUrlInput)}
                className="w-full bg-[#12121a] hover:bg-amber-950/70 text-[#123550] font-black border border-amber-700/60 py-1 text-[9px] font-mono font-bold rounded transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-2.5 h-2.5 text-[#123550] font-black" />
                <span>● CARGAR VIDEO / URL STREAM (.MP4 / .M3U8)</span>
              </button>

              {/* Inline Custom Stream Input Form */}
              {showUrlInput && onConnectCustomExternalUrl && (
                <div className="p-1.5 bg-black border border-amber-500/60 rounded space-y-1">
                  <div className="text-[9px] text-[#123550] font-black font-bold flex items-center justify-between">
                    <span>URL DEL VIDEO / VIDEO:</span>
                    <button
                      type="button"
                      onClick={() => setShowUrlInput(false)}
                      className="text-black font-extrabold hover:text-black font-extrabold text-[10px]"
                    >
                      âœ•
                    </button>
                  </div>
                  <div className="flex gap-1">
                    <input
                      type="url"
                      placeholder="https://.../pelicula.mp4"
                      value={customStreamUrl}
                      onChange={(e) => setCustomStreamUrl(e.target.value)}
                      className="flex-1 bg-[#111118] border border-gray-800 text-black font-extrabold text-[9px] p-1 rounded outline-none focus:border-amber-400 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customStreamUrl.trim()) {
                          onConnectCustomExternalUrl(customStreamUrl.trim());
                          onSelectPvw('external');
                          setCustomStreamUrl('');
                          setShowUrlInput(false);
                        }
                      }}
                      className="px-2 bg-amber-500 hover:bg-amber-400 text-black font-black text-[9px] rounded flex items-center gap-0.5"
                    >
                      <Check className="w-2.5 h-2.5" />
                      <span>OK</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          }
        />

        {/* SOURCE 4: COMERCIALES & SPOTS PUBLICITARIOS */}
        <SourceMonitorCard
          id="media"
          title="SEÑAL 4 // COMERCIALES & SPOTS (PAUTA LOCAL)"
          subtitle="Campañas Comerciales & Promos 70% OFF"
          description="Spots promocionales de Plan Smart, Plan Plus y Plan Max con retorno automático."
          icon={<Film className="w-3.5 h-3.5 text-yellow-500" />}
          isPgm={pgmSourceId === 'media'}
          isPvw={pvwSourceId === 'media'}
          onSelectPvw={() => onSelectPvw('media')}
          onSelectPgm={() => onSelectPgm('media')}
        />
      </div>
    </div>
  );
};

interface SourceCardProps {
  id: SourceId;
  title: string;
  subtitle: string;
  description?: string;
  icon: React.ReactNode;
  isPgm: boolean;
  isPvw: boolean;
  onSelectPvw: () => void;
  onSelectPgm: () => void;
  actionButton?: React.ReactNode;
}

const SourceMonitorCard: React.FC<SourceCardProps> = ({
  title,
  subtitle,
  description,
  icon,
  isPgm,
  isPvw,
  onSelectPvw,
  onSelectPgm,
  actionButton,
}) => {
  return (
    <div
      className={`p-2.5 rounded-xl border transition-all flex flex-col justify-between ${
        isPgm
          ? 'bg-red-950/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
          : isPvw
          ? 'bg-emerald-950/20 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
          : 'bg-[#0a0a14] border-gray-800/80 hover:border-gray-700'
      }`}
    >
      <div>
        {/* Title & Tally Indicators */}
        <div className="flex items-center justify-between gap-1 mb-1 font-mono">
          <div className="flex items-center gap-1.5 truncate">
            {icon}
            <span className="text-black font-extrabold font-black text-xs uppercase tracking-tight truncate">{title}</span>
          </div>

          <div className="flex items-center gap-1 shrink-0 text-[9px] font-black">
            {isPgm && (
              <span className="bg-red-600 text-black font-extrabold px-1.5 py-0.2 rounded font-mono shadow-sm animate-pulse">
                ● PGM (AIRE)
              </span>
            )}
            {isPvw && (
              <span className="bg-emerald-600 text-black font-extrabold px-1.5 py-0.2 rounded font-mono shadow-sm">
                ● PVW (PREVIA)
              </span>
            )}
          </div>
        </div>

        {/* Subtitle & Description */}
        <p className="text-[#123550] font-black text-[10px] font-bold truncate mb-0.5">{subtitle}</p>
        {description && <p className="text-black font-extrabold text-[9.5px] leading-tight line-clamp-2">{description}</p>}
      </div>

      <div className="mt-2 pt-2 border-t border-gray-800/60 font-mono">
        {/* Quick Router Buttons (PVW & PGM) */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onSelectPvw}
            className={`py-1 px-2 rounded-lg text-[10px] font-black border transition-all ${
              isPvw
                ? 'bg-emerald-600 text-black font-extrabold border-emerald-400 shadow-md'
                : 'bg-[#0f1a14] hover:bg-emerald-900/60 text-emerald-300 border-emerald-800/80'
            }`}
          >
            PREPARAR (PVW)
          </button>

          <button
            type="button"
            onClick={onSelectPgm}
            className={`py-1 px-2 rounded-lg text-[10px] font-black border transition-all ${
              isPgm
                ? 'bg-red-600 text-black font-extrabold border-red-400 shadow-md'
                : 'bg-[#1a0f0f] hover:bg-red-900/60 text-red-300 border-red-800/80'
            }`}
          >
            DISPARAR (PGM)
          </button>
        </div>

        {actionButton}
      </div>
    </div>
  );
};








