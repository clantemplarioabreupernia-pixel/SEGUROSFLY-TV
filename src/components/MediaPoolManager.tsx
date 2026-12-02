import React, { useState } from 'react';
import { Film, Upload, Play, Trash2, Plus, Sparkles, CheckCircle2, AlertCircle, RotateCcw, Clock, Tag } from 'lucide-react';
import { MediaClip, LocalSponsorSpot } from '../types';

const LOCAL_SPONSORS_PRESETS: LocalSponsorSpot[] = [
  {
    id: 'spot-ferreteria',
    name: 'FerreterÃ­a Yunguilla // Todo en ConstrucciÃ³n',
    category: 'COMERCIAL',
    sponsor: 'FerreterÃ­a Yunguilla',
    duration: '00:20',
    durationSeconds: 20,
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    tagline: 'Los mejores precios del cantÃ³n Santa Isabel y La UniÃ³n.',
  },
  {
    id: 'spot-boutique',
    name: 'SegurosFly // Asistencia al Viajero +190 Paises',
    category: 'COMERCIAL',
    sponsor: 'SegurosFly Oficial',
    duration: '00:15',
    durationSeconds: 15,
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    tagline: 'Ropa exclusiva para toda la familia en el corazÃ³n de La UniÃ³n.',
  },
  {
    id: 'spot-deportes',
    name: 'Deportes El Valle // Calzado y Balones',
    category: 'COMERCIAL',
    sponsor: 'Deportes El Valle',
    duration: '00:25',
    durationSeconds: 25,
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    tagline: 'EquÃ­pate para el torneo cantonal de Santa Isabel.',
  },
  {
    id: 'spot-promo-SEGUROSFLY',
    name: 'Promo Institucional // Grupo SEGUROSFLY',
    category: 'PROMO',
    sponsor: 'Grupo SEGUROSFLY',
    duration: '00:30',
    durationSeconds: 30,
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    tagline: 'La señal que une al Austro Ecuatoriano.',
  },
];

interface MediaPoolManagerProps {
  clips?: MediaClip[];
  activeClipId?: string;
  autoReturnToStudio?: boolean;
  onToggleAutoReturn?: () => void;
  onAddClip: (clip: MediaClip) => void;
  onRemoveClip: (id: string) => void;
  onPlayClipOnAir: (clip: MediaClip) => void;
}

export const MediaPoolManager: React.FC<MediaPoolManagerProps> = ({
  clips = [],
  activeClipId,
  autoReturnToStudio = true,
  onToggleAutoReturn,
  onAddClip,
  onRemoveClip,
  onPlayClipOnAir,
}) => {
  const [customTitle, setCustomTitle] = useState('');
  const [customCategory, setCustomCategory] = useState<MediaClip['category']>('COMERCIAL');
  const [fileUrl, setFileUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const newClip: MediaClip = {
      id: `clip-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, '').toUpperCase(),
      duration: '00:30',
      durationSeconds: 30,
      url: objectUrl,
      category: customCategory,
      isLocal: true,
    };

    onAddClip(newClip);
  };

  const handleUrlAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim() || !fileUrl.trim()) return;

    const newClip: MediaClip = {
      id: `clip-${Date.now()}`,
      title: customTitle.trim().toUpperCase(),
      duration: '00:30',
      durationSeconds: 30,
      url: fileUrl.trim(),
      category: customCategory,
      isLocal: false,
    };

    onAddClip(newClip);
    setCustomTitle('');
    setFileUrl('');
  };

  const handlePlaySponsorPreset = (spot: LocalSponsorSpot) => {
    const clip: MediaClip = {
      id: spot.id,
      title: spot.name,
      duration: spot.duration,
      durationSeconds: spot.durationSeconds,
      url: spot.url,
      category: spot.category as any,
      sponsor: spot.sponsor,
    };
    onPlayClipOnAir(clip);
  };

  return (
    <div className="w-full bg-[#0a0a0f] border-2 border-[#1c1c2b] rounded-xl p-4 sm:p-5 my-4 shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono select-none">
      <div className="flex flex-wrap items-center justify-between pb-3 mb-4 border-b border-gray-900 gap-2">
        <div className="flex items-center gap-2">
          <Film className="w-5 h-5 text-yellow-500 animate-pulse" />
          <h2 className="text-black font-extrabold font-black text-sm uppercase tracking-widest flex items-center gap-2">
            <span>BANCO DE CONTENIDOS Y COMERCIALES (MEDIA POOL & ADS)</span>
          </h2>
        </div>

        {/* Auto Return Toggle */}
        <div className="flex items-center gap-2">
          {onToggleAutoReturn && (
            <button
              onClick={onToggleAutoReturn}
              className={`text-xs px-3 py-1 rounded-lg border font-bold flex items-center gap-1.5 transition-all ${
                autoReturnToStudio
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                  : 'bg-white text-black font-extrabold border-gray-700'
              }`}
              title="Al terminar el comercial, regresa automÃ¡ticamente la señal al estudio (CAM 1)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{autoReturnToStudio ? 'AUTO-RETORNO AL ESTUDIO (ON)' : 'AUTO-RETORNO (OFF)'}</span>
            </button>
          )}

          <span className="text-xs text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded border border-purple-800">
            SEÑAL 4: MEDIA
          </span>
        </div>
      </div>

      {/* QUICK LAUNCH: RONDA DE ANUNCIANTES DEL VALLE DE YUNGUILLA */}
      <div className="mb-4 bg-[#06060c] p-3.5 rounded-xl border border-purple-900/60">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-black text-[#123550] font-black uppercase flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#123550] font-black" />
            RONDA RÁPIDA DE ANUNCIANTES DEL VALLE (PAUTA LOCAL SANTA ISABEL)
          </span>
          <span className="text-[10px] text-gray-500">1-CLIC LANZAMIENTO EN AIRE</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {LOCAL_SPONSORS_PRESETS.map((spot) => {
            const isSpotActive = activeClipId === spot.id;
            return (
              <div
                key={spot.id}
                className={`p-2.5 rounded-lg border text-left flex flex-col justify-between gap-1.5 transition-all ${
                  isSpotActive
                    ? 'bg-red-950/50 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                    : 'bg-[#0f0f1c] border-gray-800 hover:border-yellow-500'
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <span className="text-[10px] text-[#123550] font-black font-bold uppercase truncate">
                    {spot.sponsor}
                  </span>
                  <span className="text-[9px] bg-purple-900 text-purple-200 px-1 rounded font-mono">
                    {spot.duration}
                  </span>
                </div>
                <p className="text-[10px] text-black font-extrabold line-clamp-2">{spot.tagline}</p>
                <button
                  onClick={() => handlePlaySponsorPreset(spot)}
                  className={`w-full py-1 text-[10px] font-black rounded flex items-center justify-center gap-1 mt-1 transition-all ${
                    isSpotActive
                      ? 'bg-red-600 text-black font-extrabold animate-pulse'
                      : 'bg-yellow-500 hover:bg-yellow-500 text-black font-extrabold shadow'
                  }`}
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isSpotActive ? 'EN AIRE ðŸ”´' : 'LANZAR SPOT'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: FILE UPLOADER & LINK FORM */}
        <div className="bg-[#050508] p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
          <div>
            <h3 className="text-yellow-500 font-bold text-xs uppercase mb-3 flex items-center gap-1.5">
              <Upload className="w-4 h-4 text-yellow-500" />
              CARGAR COMERCIAL O SPOT LOCAL
            </h3>

            {/* Drag & Drop File Picker */}
            <div className="border-2 border-dashed border-gray-800 hover:border-yellow-500 rounded-lg p-4 text-center cursor-pointer transition-colors bg-[#0a0a12] mb-4 relative">
              <input
                type="file"
                accept="video/mp4,video/webm"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className="w-8 h-8 text-yellow-500 mx-auto mb-2 animate-bounce" />
              <p className="text-xs text-black font-extrabold font-bold">
                Haz clic o arrastra un archivo de video MP4 / WebM
              </p>
              <p className="text-[10px] text-gray-500 my-1">
                Anuncios locales de la ferreterÃ­a, municipio, marcas de Yunguilla.
              </p>
            </div>

            {/* URL Link Option */}
            <form onSubmit={handleUrlAdd} className="space-y-2 text-xs">
              <div>
                <label className="text-black font-extrabold text-[10px] block mb-1">CategorÃ­a:</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as any)}
                  className="w-full bg-[#111118] border border-gray-800 text-black font-extrabold p-2 rounded outline-none"
                >
                  <option value="HIMNO">ðŸ‡ªðŸ‡¨ HIMNO NACIONAL / INSTITUCIONAL (05:00 AM)</option>
                  <option value="PELICULA">ðŸŽ¬ PELÃCULA COMPLETA / CARTELERA</option>
                  <option value="NOVELA">ðŸŽ­ CAPÃTULO DE TELENOVELA / SERIE</option>
                  <option value="NOTICIA">ðŸ“° NOTICIERO EDITADO / REPORTAJE</option>
                  <option value="DOCUMENTAL">ðŸŒ DOCUMENTAL / EXPEDICIONES</option>
                  <option value="COMERCIAL">📢 SPOT PUBLICITARIO / ANUNCIO LOCAL</option>
                  <option value="PROMO">â­ PROMO / IDENTIFICADOR DE CANAL</option>
                  <option value="INTRO">ðŸŽµ CORTINILLA / INTRODUCCIÃ“N</option>
                </select>
              </div>

              <div>
                <label className="text-black font-extrabold text-[10px] block mb-1">Nombre del Comercial:</label>
                <input
                  type="text"
                  placeholder="EJ: COMERCIAL FERRETERÃA LA UNIÃ“N"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full bg-[#111118] border border-gray-800 focus:border-yellow-500 text-black font-extrabold p-2 rounded outline-none"
                />
              </div>

              <div>
                <label className="text-black font-extrabold text-[10px] block mb-1">URL de Video (si es remoto):</label>
                <input
                  type="url"
                  placeholder="https://servidor.com/video.mp4"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  className="w-full bg-[#111118] border border-gray-800 focus:border-yellow-500 text-black font-extrabold p-2 rounded outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-yellow-500 hover:bg-yellow-500 text-black font-extrabold font-bold rounded flex items-center justify-center gap-1 shadow mt-2"
              >
                <Plus className="w-4 h-4" /> AGREGAR A LA BIBLIOTECA
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: CLIPS LIBRARY GRID & AIR TRIGGER BUTTONS */}
        <div className="lg:col-span-2 bg-[#050508] p-4 rounded-xl border border-gray-800">
          <h3 className="text-black font-extrabold font-bold text-xs uppercase mb-3 flex items-center justify-between">
            <span>BIBLIOTECA DE CLIPS Y COMERCIALES DISPONIBLES</span>
            <span className="text-yellow-500 text-[10px]">{clips.length} VIDEOS</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
            {clips.map((clip) => {
              const isActive = clip.id === activeClipId;
              return (
                <div
                  key={clip.id}
                  className={`p-3 rounded-lg border flex flex-col justify-between transition-all ${
                    isActive
                      ? 'bg-purple-950/40 border-yellow-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : 'bg-[#0a0a12] border-gray-900 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[9px] bg-purple-900 text-purple-200 px-1.5 py-0.5 rounded font-black uppercase block w-max mb-1">
                        {clip.category}
                      </span>
                      <h4 className="text-xs font-bold text-black font-extrabold truncate max-w-[180px]">
                        {clip.title}
                      </h4>
                    </div>

                    <button
                      onClick={() => onRemoveClip(clip.id)}
                      className="text-gray-600 hover:text-red-500 p-1"
                      title="Eliminar clip"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-900">
                    <span className="text-[10px] text-gray-500">{clip.duration}</span>

                    <button
                      onClick={() => onPlayClipOnAir(clip)}
                      className={`px-3 py-1.5 text-xs font-bold rounded flex items-center gap-1.5 transition-all ${
                        isActive
                          ? 'bg-red-600 text-black font-extrabold animate-pulse shadow'
                          : 'bg-yellow-500 hover:bg-yellow-500 text-black font-extrabold shadow'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isActive ? 'EN AIRE ðŸ”´' : 'LANZAR EN AIRE'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};











