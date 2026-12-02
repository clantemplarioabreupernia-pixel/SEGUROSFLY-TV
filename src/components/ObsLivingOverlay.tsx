import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, MessageSquare, Tag, Moon, AlertTriangle, Radio, Sparkles, Activity, Globe2, ShieldCheck, Cpu, Wifi } from 'lucide-react';
import { CURATED_CHANNELS } from '../data/curatedChannels';
const SEGUROSFLYLogoUrl = 'data:image/svg+xml;utf8,<svg xmlns="http://w3.org" viewBox="0 0 120 120"><path d="M26 6 C46 22, 68 46, 76 68 C54 58, 34 40, 22 24 C20 16, 22 10, 26 6 Z" fill="%23123550"/><path d="M20 34 C40 48, 60 66, 68 82 C48 75, 30 62, 20 48 C18 42, 18 38, 20 34 Z" fill="%23123550"/><path d="M24 58 C40 69, 54 81, 60 93 C44 88, 30 78, 24 68 Z" fill="%23123550"/><path d="M36 82 C47 89, 55 97, 56 107 C45 104, 37 97, 36 82 Z" fill="%23123550"/><path d="M22 66 C4 84, 18 98, 54 84 C88 70, 108 42, 92 30 C84 24, 72 25, 62 28" stroke="%23F8B133" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M66 21 L54 29 L67 34 Z" fill="%23F8B133"/></svg>';
import Hls from 'hls.js';

export const ObsLivingOverlay: React.FC = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [armState, setArmState] = useState<'IDLE' | 'WAVE' | 'POINT' | 'YAWN'>('IDLE');
  const [breakingNews, setBreakingNews] = useState<string | null>(null);
  const [activeChannelIndex, setActiveChannelIndex] = useState(0);
  const [telemetryValues, setTelemetryValues] = useState({
    altitude: 412.4,
    velocity: 27584,
    solarFlux: 1366.2,
    quantumEntropy: 0.9984,
    fps: 60,
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  const currentChannel = CURATED_CHANNELS[activeChannelIndex] || CURATED_CHANNELS[0];

  // Dynamic scientific telemetry simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryValues({
        altitude: Number((412 + Math.sin(Date.now() / 5000) * 1.8).toFixed(1)),
        velocity: Math.floor(27580 + Math.random() * 12),
        solarFlux: Number((1366 + Math.sin(Date.now() / 7000) * 0.8).toFixed(1)),
        quantumEntropy: Number((0.9980 + Math.random() * 0.0015).toFixed(4)),
        fps: 60,
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Video feed setup & HLS handling
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const streamUrl = currentChannel.streamUrl || currentChannel.url || '';

    if (Hls.isSupported() && streamUrl.includes('.m3u8')) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      hlsRef.current = hls;
    } else {
      video.src = currentChannel.fallbackUrl || streamUrl;
      video.play().catch(() => {});
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [activeChannelIndex]);

  // Triggers for OBS interactive events
  const triggerWave = () => {
    setArmState('WAVE');
    setTimeout(() => setArmState('IDLE'), 3000);
  };

  const triggerPoint = () => {
    setArmState('POINT');
    setTimeout(() => setArmState('IDLE'), 3000);
  };

  const triggerYawn = () => {
    setArmState('YAWN');
    setTimeout(() => setArmState('IDLE'), 4000);
  };

  const triggerBreakingNews = () => {
    setBreakingNews("ALERTA CIENTÃFICA: DETECCIÃ“N DE ONDAS GRAVITACIONALES EN COINCIDENCIA CON EVENTO CÃ“SMICO // ANÃLISIS EN VIVO POR FLY GROUP CORP");
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch (_) {}
    setTimeout(() => setBreakingNews(null), 9000);
  };

  return (
    <div className="w-screen h-screen bg-black overflow-hidden relative font-mono text-black font-extrabold select-none">
      
      {/* LAYER 1: BACKGROUND_CORE_TORSO (Scientific Video Viewport) */}
      <div className="absolute inset-0 z-0">
        <video 
          ref={videoRef}
          className="w-full h-full object-cover"
          loop
          muted
          autoPlay
          playsInline
        />
        {/* Subtle glassmorphic quantum overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030612]/90 via-transparent to-[#02050f]/70 mix-blend-multiply pointer-events-none" />
      </div>

      {/* LAYER 2: TOP TELEMETRY & STATION BRANDING */}
      <div className="absolute top-4 left-6 right-6 z-20 pointer-events-none flex items-start justify-between">
        
        {/* Left: Station Identity & Public Source Badge */}
        <div className="flex flex-col gap-1.5">
          <div className="bg-[#030817]/85 backdrop-blur-md border border-yellow-400/50 px-3.5 py-2 rounded-xl shadow-[0_0_25px_rgba(0,210,255,0.3)] flex items-center gap-3">
            <img src={SEGUROSFLYLogoUrl} alt="SEGUROSFLY TV Logo" className="w-9 h-9 rounded-lg border border-yellow-400/60 object-cover shadow-[0_0_10px_rgba(0,210,255,0.5)]" />
            <div>
              <div className="text-xs font-black text-black font-extrabold tracking-widest flex items-center gap-2">
                <span>SEGUROSFLY TV 2.5</span>
                <span className="text-[10px] px-1.5 py-0.2 bg-cyan-950 text-[#123550] font-black border border-cyan-700 rounded">CIENCIA 24/7</span>
              </div>
              <div className="text-[10px] text-cyan-200 font-bold">
                NODO SEGUROSFLY // {currentChannel.name.substring(0, 42)}
              </div>
            </div>
          </div>

          {/* Legal Attribution Pill */}
          <div className="bg-purple-950/75 backdrop-blur-sm border border-yellow-500/40 px-3 py-1 rounded-lg text-[9px] text-purple-200 flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-yellow-500 shrink-0" />
            <span>CURADURÃA PERIODÃSTICA: JAVIER ABREU & SEGUROSFLY PERNIA // KNIGHT CENTER & GOOGLE CLOUD</span>
          </div>
        </div>

        {/* Right: Live Orbital Telemetry HUD */}
        <div className="bg-[#030817]/85 backdrop-blur-md border border-yellow-400/40 p-2.5 rounded-xl shadow-[0_0_20px_rgba(0,255,255,0.2)] text-[10px] flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-black font-extrabold text-[8px] uppercase">ALTITUD ORBITAL</span>
            <span className="text-[#123550] font-black font-bold">{telemetryValues.altitude} KM</span>
          </div>
          <div className="flex flex-col border-l border-gray-800 pl-3">
            <span className="text-black font-extrabold text-[8px] uppercase">VELOCIDAD</span>
            <span className="text-[#123550] font-black font-bold">{telemetryValues.velocity} KM/H</span>
          </div>
          <div className="flex flex-col border-l border-gray-800 pl-3">
            <span className="text-black font-extrabold text-[8px] uppercase">FLUJO SOLAR</span>
            <span className="text-emerald-300 font-bold">{telemetryValues.solarFlux} W/mÂ²</span>
          </div>
          <div className="flex flex-col border-l border-gray-800 pl-3">
            <span className="text-black font-extrabold text-[8px] uppercase">EMISIÓN</span>
            <span className="text-red-400 font-black flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              1080P 60FPS
            </span>
          </div>
        </div>
      </div>

      {/* LAYER 3: LIVING_FRAME_ORGANISM (Glassmorphism & Neon Vectors) */}
      <div className="absolute inset-0 z-10 pointer-events-none p-6">
        <div className="w-full h-full border-2 border-yellow-400/30 rounded-3xl backdrop-blur-[1px] relative shadow-[0_0_40px_rgba(0,255,255,0.15),inset_0_0_30px_rgba(138,43,226,0.15)]">
          
          {/* Top Neon Laser Beam */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/5 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent shadow-[0_0_20px_#00ffff]" />

          {/* Left Reactive Vector Arm (Chat Wave) */}
          <motion.div 
            className="absolute left-0 top-1/3 -translate-x-1/2"
            animate={{
              rotate: armState === 'WAVE' ? [0, -25, 25, -25, 25, 0] : armState === 'YAWN' ? [0, -12, 0] : 0,
              y: armState === 'WAVE' ? [0, -25, 0] : armState === 'YAWN' ? [0, 25, 0] : [0, 6, -6, 0]
            }}
            transition={{ duration: armState === 'WAVE' ? 1.2 : armState === 'YAWN' ? 4 : 4, repeat: armState === 'IDLE' ? Infinity : 0 }}
          >
            <svg width="70" height="220" viewBox="0 0 70 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 25 C 60 90, 60 130, 12 195" stroke="url(#cyanVioletGrad)" strokeWidth="10" strokeLinecap="round" filter="drop-shadow(0 0 12px rgba(0,255,255,0.9))"/>
              <circle cx="12" cy="25" r="10" fill="#00ffff" filter="drop-shadow(0 0 8px #00ffff)"/>
              <circle cx="12" cy="195" r="10" fill="#8a2be2" filter="drop-shadow(0 0 8px #8a2be2)"/>
              <defs>
                <linearGradient id="cyanVioletGrad" x1="0" y1="0" x2="0" y2="220" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00FFFF" />
                  <stop offset="1" stopColor="#8A2BE2" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Right Reactive Vector Arm (Sponsor & Lower Third Pointer) */}
          <motion.div 
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2"
            animate={{
              rotate: armState === 'POINT' ? [0, -50, -50, 0] : armState === 'YAWN' ? [0, 12, 0] : 0,
              x: armState === 'POINT' ? [0, -45, -45, 0] : 0,
              y: armState === 'POINT' ? [0, 45, 45, 0] : [0, -6, 6, 0]
            }}
            transition={{ duration: armState === 'POINT' ? 2.2 : armState === 'YAWN' ? 4 : 4, repeat: armState === 'IDLE' ? Infinity : 0 }}
          >
             <svg width="70" height="220" viewBox="0 0 70 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transform: 'scaleX(-1)'}}>
              <path d="M12 25 C 60 90, 60 130, 12 195" stroke="url(#violetCyanGrad)" strokeWidth="10" strokeLinecap="round" filter="drop-shadow(0 0 12px rgba(138,43,226,0.9))"/>
              <circle cx="12" cy="25" r="10" fill="#8a2be2" filter="drop-shadow(0 0 8px #8a2be2)"/>
              <circle cx="12" cy="195" r="10" fill="#00ffff" filter="drop-shadow(0 0 8px #00ffff)"/>
              <defs>
                <linearGradient id="violetCyanGrad" x1="0" y1="0" x2="0" y2="220" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8A2BE2" />
                  <stop offset="1" stopColor="#00FFFF" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
      </div>

      {/* LAYER 4: TICKER & LIVING ECTOPLASMA LEGAL LOWER THIRD */}
      <div className="absolute bottom-6 left-8 right-8 z-20 pointer-events-none flex flex-col gap-3">
        
        {/* Breaking Scientific News Banner */}
        <AnimatePresence>
          {breakingNews && (
            <motion.div 
              initial={{ x: -60, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: -60, opacity: 0, scale: 0.9 }}
              className="self-start bg-red-600/95 backdrop-blur-md border-l-8 border-white text-black font-extrabold font-black text-xl px-6 py-2.5 rounded-r-xl shadow-[0_0_30px_rgba(255,0,0,0.7)] flex items-center gap-3 uppercase tracking-wider"
            >
              <AlertTriangle className="w-6 h-6 animate-pulse text-[#123550] font-black" />
              <span>{breakingNews}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ectoplasma Glass Legal & Scientific Lower Third */}
        <div className="w-full bg-[#030716]/90 backdrop-blur-lg border border-yellow-400/40 rounded-2xl overflow-hidden shadow-[0_0_35px_rgba(0,210,255,0.25)] flex relative">
          {/* Station Badge Header */}
          <div className="bg-gradient-to-r from-yellow-400 via-blue-600 to-yellow-500 px-6 py-3.5 flex items-center font-black text-lg tracking-wider uppercase shrink-0 shadow-[4px_0_15px_rgba(0,0,0,0.6)] z-10 gap-2">
            <Radio className="w-5 h-5 text-black font-extrabold animate-pulse" />
            <span>SEGUROSFLY CIENCIA</span>
          </div>

          {/* Marquee with Full Legal & Scientific Attribution */}
          <div className="flex-1 overflow-hidden relative flex items-center py-3">
             <div className="animate-marquee whitespace-nowrap text-lg font-bold tracking-wide flex gap-16 text-cyan-100">
               <span>🚀 SEÑAL DE TRANSFERENCIA CIENTÃFICA Y TECNOLÃ“GICA // AMPARADA EN EL ART. 19 DE LA DECLARACIÃ“N UNIVERSAL DE DD.HH. Y LA LEY ORGÃNICA DE COMUNICACIÃ“N</span>
               <span>ðŸ§¬ CURADURÃA PERIODÃSTICA & ANÃLISIS POR LOS ESPECIALISTAS: JAVIER ALBERTO ABREU MOLINA & SEGUROSFLY PERNIA (KNIGHT CENTER & GOOGLE CLOUD)</span>
               <span>ðŸ›°ï¸ FUENTES OFICIALES EN DOMINIO PÃšBLICO Y ACCESO ABIERTO: NASA, CERN GINEBRA, ESA EUROPA, JAXA JAPÃ“N & INOCAR ECUADOR</span>
               <span>âš›ï¸ TRANSFORMANDO EL RUIDO INFORMATIVO EN CONOCIMIENTO SOBERANO Y RIGOR CIENTÃFICO</span>
             </div>
          </div>
        </div>
      </div>

      {/* DIRECTORS & OPERATORS TEST PANEL (Auto-hides in OBS unless mouse hovers) */}
      <div className="absolute top-4 right-4 z-50 flex flex-col gap-2 opacity-5 hover:opacity-100 transition-opacity duration-300 pointer-events-auto">
        <div className="bg-black/90 backdrop-blur-md border border-yellow-400/60 p-4 rounded-2xl shadow-2xl flex flex-col gap-2.5 w-64 text-xs font-mono">
          <div className="text-[#123550] font-black uppercase tracking-widest font-black border-b border-yellow-400/40 pb-1.5 flex items-center justify-between">
            <span>OBS LIVING CONTROL</span>
            <span className="text-[9px] px-1.5 py-0.2 bg-cyan-950 text-[#123550] font-black rounded">1080P</span>
          </div>

          {/* Source Feed Selector */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-black font-extrabold">Canal CientÃ­fico Activo:</label>
            <select 
              value={activeChannelIndex}
              onChange={(e) => setActiveChannelIndex(Number(e.target.value))}
              className="bg-[#111626] border border-yellow-400/40 text-cyan-200 p-1.5 rounded text-[11px] outline-none"
            >
              {CURATED_CHANNELS.map((ch, idx) => (
                <option key={ch.id} value={idx}>
                  {ch.name.substring(0, 28)}...
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mt-1">
            <button onClick={triggerWave} className="bg-yellow-400/20 hover:bg-yellow-400/40 border border-yellow-400/50 p-1.5 rounded flex items-center justify-center gap-1 text-[11px] text-cyan-200">
              <MessageSquare size={14} /> Saludo Chat
            </button>
            <button onClick={triggerPoint} className="bg-violet-500/20 hover:bg-violet-500/40 border border-violet-500/50 p-1.5 rounded flex items-center justify-center gap-1 text-[11px] text-violet-200">
              <Tag size={14} /> Señalar Ley
            </button>
            <button onClick={triggerYawn} className="bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/50 p-1.5 rounded flex items-center justify-center gap-1 text-[11px] text-blue-200">
              <Moon size={14} /> Modo Noche
            </button>
            <button onClick={triggerBreakingNews} className="bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 p-1.5 rounded flex items-center justify-center gap-1 text-[11px] text-red-200">
              <AlertTriangle size={14} /> Alerta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ObsLivingOverlay;











