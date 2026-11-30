import React, { useState, useEffect } from 'react';
import { Type, Radio, Plus, Trash2, Eye, EyeOff, Edit3, Sparkles, Globe, Download, Key, Save, Check, RotateCcw, BookmarkPlus, FolderDown, FolderUp, Upload } from 'lucide-react';
import { LowerThirdConfig, TickerItem } from '../types';
import { fetchLiveNewsApi } from '../services/newsService';

interface CustomPreset {
  id: string;
  name: string;
  lowerThird: LowerThirdConfig;
}

interface CharacterGeneratorProps {
  lowerThird: LowerThirdConfig;
  tickerItems?: TickerItem[];
  onUpdateLowerThird: (config: LowerThirdConfig) => void;
  onAddTickerItem: (item: TickerItem) => void;
  onToggleTickerItem: (id: string) => void;
  onRemoveTickerItem: (id: string) => void;
  onSetAllTickerItems?: (items: TickerItem[]) => void;
}

export const CharacterGenerator: React.FC<CharacterGeneratorProps> = ({
  lowerThird,
  tickerItems = [],
  onUpdateLowerThird,
  onAddTickerItem,
  onToggleTickerItem,
  onRemoveTickerItem,
  onSetAllTickerItems,
}) => {
  const [newTickerText, setNewTickerText] = useState('');
  const [newTickerCat, setNewTickerCat] = useState<'NOTICIA' | 'PUBLICIDAD' | 'COMUNICADO' | 'EVENTO'>('NOTICIA');
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [customPresets, setCustomPresets] = useState<CustomPreset[]>(() => {
    try {
      const saved = localStorage.getItem('SEGUROSFLY_custom_presets_lt');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const newsApiKey = (import.meta as any).env?.VITE_NEWS_API_KEY || 'c32950f1905249019a8656ed629b60a0';

  const showFeedback = (msg: string) => {
    setSaveSuccessMsg(msg);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  // Guardar configuraciÃ³n completa actual en memoria permanente (LocalStorage)
  const handleSaveFullConfig = () => {
    try {
      localStorage.setItem('SEGUROSFLY_current_lower_third', JSON.stringify(lowerThird));
      localStorage.setItem('SEGUROSFLY_current_ticker_items', JSON.stringify(tickerItems));
      showFeedback('¡Configuración de Zócalos y Cinta Guardada!');
    } catch (e) {
      console.error(e);
      showFeedback('Error al guardar');
    }
  };

  // Restaurar configuraciÃ³n guardada
  const handleRestoreSavedConfig = () => {
    try {
      const savedLt = localStorage.getItem('SEGUROSFLY_current_lower_third');
      const savedTickers = localStorage.getItem('SEGUROSFLY_current_ticker_items');
      if (savedLt) {
        onUpdateLowerThird(JSON.parse(savedLt));
      }
      if (savedTickers && onSetAllTickerItems) {
        onSetAllTickerItems(JSON.parse(savedTickers));
      }
      showFeedback('¡Configuración restaurada con Ã©xito!');
    } catch (e) {
      console.error(e);
      showFeedback('No se pudo restaurar');
    }
  };

  // Guardar zócalo actual como Plantilla Personalizada
  const handleSaveAsCustomPreset = () => {
    const presetName = prompt('Nombre para la nueva plantilla:', lowerThird.title || 'Mi Titular');
    if (!presetName || !presetName.trim()) return;

    const newPreset: CustomPreset = {
      id: `preset-${Date.now()}`,
      name: presetName.trim().toUpperCase(),
      lowerThird: { ...lowerThird },
    };

    const updated = [...customPresets, newPreset];
    setCustomPresets(updated);
    try {
      localStorage.setItem('SEGUROSFLY_custom_presets_lt', JSON.stringify(updated));
      showFeedback(`Plantilla "${presetName}" guardada.`);
    } catch (_) {}
  };

  const handleDeleteCustomPreset = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customPresets.filter((p) => p.id !== id);
    setCustomPresets(updated);
    try {
      localStorage.setItem('SEGUROSFLY_custom_presets_lt', JSON.stringify(updated));
    } catch (_) {}
  };

  const handleAddTicker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTickerText.trim()) return;

    onAddTickerItem({
      id: `tick-${Date.now()}`,
      text: newTickerText.trim().toUpperCase(),
      category: newTickerCat,
      active: true,
    });
    setNewTickerText('');
  };

  const handleFetchLiveNews = async () => {
    setIsLoadingNews(true);
    try {
      const items = await fetchLiveNewsApi();
      items.forEach((item) => onAddTickerItem(item));
    } finally {
      setIsLoadingNews(false);
    }
  };

  const applyPresetLT = (title: string, subtitle: string, location: string) => {
    onUpdateLowerThird({
      ...lowerThird,
      enabled: true,
      title,
      subtitle,
      location,
    });
  };

  return (
    <div className="w-full bg-[#0a0a0f] border-2 border-[#1c1c2b] rounded-xl p-4 sm:p-5 my-4 shadow-[0_0_30px_rgba(0,0,0,0.8)] font-mono select-none">
      {/* HEADER WITH MASTER SAVE / RESTORE BUTTONS */}
      <div className="flex flex-wrap items-center justify-between pb-3 mb-4 border-b border-gray-900 gap-3">
        <div className="flex items-center gap-2">
          <Type className="w-5 h-5 text-[#123550] font-black animate-pulse" />
          <h2 className="text-black font-extrabold font-black text-sm uppercase tracking-widest">
            GENERADOR DE CARACTERES Y CINTA LED (ZÓCALOS Y PUBLICIDAD)
          </h2>
        </div>

        {/* Action buttons: Save Config, Restore, Notification feedback */}
        <div className="flex items-center gap-2">
          {saveSuccessMsg && (
            <span className="bg-emerald-950 text-emerald-300 border border-emerald-500 text-xs px-2.5 py-1 rounded font-bold flex items-center gap-1 animate-bounce">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              {saveSuccessMsg}
            </span>
          )}

          <button
            onClick={handleRestoreSavedConfig}
            className="bg-[#121626] hover:bg-[#1c233c] text-[#123550] font-black hover:text-black font-extrabold border border-cyan-700/60 px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 shadow transition-all"
            title="Cargar la Ãºltima configuraciÃ³n guardada de zócalos y cintillo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESTAURAR GUARDADO</span>
          </button>

          <button
            onClick={handleSaveFullConfig}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-black font-extrabold border border-emerald-300 px-4 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all active:scale-95"
            title="Guardar permanente la configuraciÃ³n actual en el navegador"
          >
            <Save className="w-4 h-4" />
            <span>GUARDAR CONFIGURACIÓN</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT: LOWER THIRD EDITOR (ZÓCALOS DE NOMBRE Y UBICACIÓN) */}
        <div className="bg-[#030611] p-4 rounded-xl border border-[#FACC15]/30 shadow-[0_0_20px_rgba(0,210,255,0.1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 border-b border-[#0f274a] pb-2">
              <span className="text-[#FACC15] font-bold text-xs uppercase flex items-center gap-1.5">
                <Edit3 className="w-4 h-4 text-[#00ff88]" />
                ZÓCALO / BARRAS DE TITULACIÓN Y COBERTURA
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateLowerThird({
                      ...lowerThird,
                      maskHeight: lowerThird.maskHeight === 'compact' ? 'tall_broadcast' : 'compact',
                    })
                  }
                  className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-all ${
                    lowerThird.maskHeight !== 'compact'
                      ? 'bg-[#002b4d] text-[#FACC15] border-[#FACC15] shadow-[0_0_10px_rgba(0,210,255,0.4)]'
                      : 'bg-[#081224] text-black font-extrabold border-gray-700'
                  }`}
                  title="Activar cobertura alta de 116px para tapar al 100% los cintillos de otros canales retransmitidos"
                >
                  ðŸ›¡ï¸ {lowerThird.maskHeight !== 'compact' ? 'CINTA ALTA ANTI-CANALES (100% TAPA)' : 'CINTA COMPACTA'}
                </button>

                <button
                  onClick={() =>
                    onUpdateLowerThird({ ...lowerThird, enabled: !lowerThird.enabled })
                  }
                  className={`px-3 py-1 rounded text-xs font-bold border transition-all flex items-center gap-1 ${
                    lowerThird.enabled
                      ? 'bg-emerald-600 text-black font-extrabold border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.6)]'
                      : 'bg-[#12121c] text-black font-extrabold border-gray-800 hover:text-black font-extrabold'
                  }`}
                >
                  {lowerThird.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{lowerThird.enabled ? 'AL AIRE (ON)' : 'OCULTO (OFF)'}</span>
                </button>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3 my-2 text-xs">
              <div>
                <label className="text-[#123550] font-black text-[11px] block mb-1">
                  Ubicación / Badge Superior:
                </label>
                <input
                  type="text"
                  value={lowerThird.location}
                  onChange={(e) =>
                    onUpdateLowerThird({ ...lowerThird, location: e.target.value })
                  }
                  placeholder="EJ: SANTA ISABEL — LA UNIÃ“N"
                  className="w-full bg-[#071120] border border-[#0c284d] focus:border-[#FACC15] text-black font-extrabold p-2 rounded outline-none"
                />
              </div>

              <div>
                <label className="text-[#123550] font-black text-[11px] block mb-1">
                  TÃ­tulo Principal / Nombre del Programa o Entrevistado:
                </label>
                <input
                  type="text"
                  value={lowerThird.title}
                  onChange={(e) =>
                    onUpdateLowerThird({ ...lowerThird, title: e.target.value })
                  }
                  placeholder="EJ: ABG. CARLOS PERNÃA / NOCHE DE CINE"
                  className="w-full bg-[#071120] border border-[#0c284d] focus:border-[#FACC15] text-black font-extrabold p-2 rounded outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[#123550] font-black text-[11px] block mb-1">
                  SubtÃ­tulo / Auspiciador o Descripción:
                </label>
                <input
                  type="text"
                  value={lowerThird.subtitle}
                  onChange={(e) =>
                    onUpdateLowerThird({ ...lowerThird, subtitle: e.target.value })
                  }
                  placeholder="EJ: AUSPICIA: FERRETERÃA YUNGUILLA // EN VIVO"
                  className="w-full bg-[#071120] border border-[#0c284d] focus:border-[#00ff88] text-[#00ff88] p-2 rounded outline-none"
                />
              </div>

              {/* Photo & Price Tag on Lower Third */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="text-emerald-400 text-[11px] block mb-1">
                    Precio / Oferta (Opcional):
                  </label>
                  <input
                    type="text"
                    value={lowerThird.priceTag || ''}
                    onChange={(e) =>
                      onUpdateLowerThird({ ...lowerThird, priceTag: e.target.value })
                    }
                    placeholder="EJ: $45.00"
                    className="w-full bg-[#071120] border border-emerald-900/60 focus:border-emerald-400 text-emerald-300 p-1.5 rounded outline-none text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="text-pink-300 text-[11px] block mb-1">
                    WhatsApp para Banner:
                  </label>
                  <input
                    type="text"
                    value={lowerThird.whatsapp || ''}
                    onChange={(e) =>
                      onUpdateLowerThird({ ...lowerThird, whatsapp: e.target.value })
                    }
                    placeholder="EJ: +593 99 999 9999"
                    className="w-full bg-[#071120] border border-pink-900/60 focus:border-amber-400 text-pink-200 p-1.5 rounded outline-none text-xs"
                  />
                </div>
              </div>

              {/* Direct Photo Upload */}
              <div className="p-2 bg-[#091024] rounded-lg border border-cyan-900/40">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#123550] font-black font-bold">
                    ðŸ“¸ FOTO DE LA MERCANCÃA EN CINTA:
                  </span>
                  {lowerThird.imageUrl && (
                    <button
                      type="button"
                      onClick={() => onUpdateLowerThird({ ...lowerThird, imageUrl: undefined })}
                      className="text-[9px] text-red-400 hover:underline"
                    >
                      Quitar foto
                    </button>
                  )}
                </div>
                <div className="flex gap-2 mt-1">
                  <label className="bg-cyan-700 hover:bg-yellow-400 text-black font-extrabold px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer flex items-center gap-1 shrink-0">
                    <Upload className="w-3 h-3" />
                    <span>Subir Foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            if (event.target?.result) {
                              onUpdateLowerThird({
                                ...lowerThird,
                                imageUrl: String(event.target.result),
                                enabled: true,
                              });
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="text"
                    value={lowerThird.imageUrl || ''}
                    onChange={(e) =>
                      onUpdateLowerThird({ ...lowerThird, imageUrl: e.target.value })
                    }
                    placeholder="O escribe URL de imagen..."
                    className="flex-1 bg-[#050b17] border border-gray-800 text-black font-extrabold px-2 py-1 rounded text-[10px] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Quick Presets & Custom Presets */}
            <div className="mt-3 pt-3 border-t border-gray-900">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-gray-500 font-bold uppercase">
                  PLANTILLAS RÁPIDAS DE EJECUTIVOS Y COBERTURA:
                </span>
                <button
                  type="button"
                  onClick={handleSaveAsCustomPreset}
                  className="text-[10px] bg-[#0c1f3d] hover:bg-[#143160] text-[#123550] font-black px-2 py-0.5 rounded border border-yellow-400/40 flex items-center gap-1 font-bold"
                  title="Guardar el texto actual como una nueva plantilla personalizada"
                >
                  <BookmarkPlus className="w-3 h-3 text-[#123550] font-black" />
                  <span>+ GUARDAR COMO PLANTILLA</span>
                </button>
              </div>

              {/* Custom User Presets */}
              {customPresets.length > 0 && (
                <div className="mb-2 p-1.5 bg-[#070b16] rounded-lg border border-cyan-900/40">
                  <span className="text-[9px] text-[#123550] font-black font-black block mb-1 uppercase tracking-wider">
                    MIS PLANTILLAS PERSONALIZADAS:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {customPresets.map((cp) => (
                      <div
                        key={cp.id}
                        onClick={() => onUpdateLowerThird({ ...cp.lowerThird, enabled: true })}
                        className="group px-2 py-1 bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 text-[10px] rounded border border-yellow-400/50 flex items-center gap-1.5 cursor-pointer transition-all"
                      >
                        <span className="font-bold">{cp.name}</span>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteCustomPreset(cp.id, e)}
                          className="text-gray-500 hover:text-red-400 p-0.5 rounded"
                          title="Eliminar plantilla"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Default Executive Presets */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() =>
                    applyPresetLT(
                      'JAVIER ALBERTO ABREU MOLINA',
                      'INVESTIGADOR & DESARROLLADOR DE SOFTWARE // GOOGLE CLOUD INNOVATOR & KNIGHT CENTER',
                      'SEGUROSFLY TV // PERIODISMO DE INVESTIGACIÓN & DATOS'
                    )
                  }
                  className="px-2 py-1 bg-gradient-to-r from-cyan-950 to-blue-950 hover:from-cyan-900 hover:to-blue-900 text-cyan-200 text-[10px] rounded border border-yellow-400/60 font-bold"
                >
                  ðŸ§¬ JAVIER ABREU (GOOGLE INNOVATOR & KNIGHT CENTER)
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'CRÓNICAS DE LA IA // GEMINI ENTERPRISE & GOOGLE DEVELOPERS',
                      'ANÃLISIS DE INGENIERÃA: ARQUITECTURA DE AGENTES, VERTEX AI Y CLOUD',
                      'LABORATORIO DE DESARROLLO // JAVIER ABREU'
                    )
                  }
                  className="px-2 py-1 bg-gradient-to-r from-emerald-950 to-teal-950 hover:from-emerald-900 hover:to-teal-900 text-emerald-200 text-[10px] rounded border border-emerald-500/60 font-bold"
                >
                  ⚡ CRÓNICAS DE LA IA (GEMINI ENTERPRISE)
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'PERIODISMO DE DATOS & FACT-CHECKING // GNI & PINPOINT',
                      'VERIFICACIÃ“N TÃ‰CNICA DE FUENTES CON GOOGLE TRENDS Y HERRAMIENTAS GNI',
                      'SALA DE REDACCIÓN // INVESTIGACIÓN CIENTÃFICA'
                    )
                  }
                  className="px-2 py-1 bg-[#151928] hover:bg-cyan-950 text-[#123550] font-black text-[10px] rounded border border-cyan-700/60 font-bold"
                >
                  📊 FACT-CHECKING & GOOGLE TRENDS
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'MISIÃ“N ARTEMIS // BASE LUNAR & PROPULSIÃ“N SLS',
                      'SEÑAL OFICIAL NASA TV EN DOMINIO PÃšBLICO // ANÃLISIS DE TELEMETRÍA',
                      'CABO CAÃ‘AVERAL — CENTRO KENNEDY'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-amber-900/60 text-[#123550] font-black text-[10px] rounded border border-amber-900/50"
                >
                  🚀 NASA ARTEMIS (DOMINIO PÃšBLICO)
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'NOAA // SATÃ‰LITES METEOROLÃ“GICOS & CLIMA GLOBAL',
                      'EXPLORACIÃ“N OCEÃNICA Y MODELADO CLIMÃTICO EN DOMINIO PÃšBLICO OFICIAL',
                      'WASHINGTON D.C. // AGENCIA FEDERAL NOAA'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-blue-900/60 text-blue-300 text-[10px] rounded border border-blue-900/50"
                >
                  ðŸŒŠ NOAA CLIMA Y OCÃ‰ANOS
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'US NATIONAL ARCHIVES // HISTORIA & CIENCIA',
                      'DOCUMENTALES HISTÃ“RICOS Y REGISTROS GUBERNAMENTALES DE DOMINIO PÃšBLICO',
                      'ARCHIVOS NACIONALES DE EE.UU. // CUSTODIA HISTÃ“RICA'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-amber-900/60 text-amber-200 text-[10px] rounded border border-amber-800/50"
                >
                  ðŸ›ï¸ US NATIONAL ARCHIVES
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'LIBRARY OF CONGRESS // JOYAS AUDIOVISUALES',
                      'FILMES PIONEROS DE EDISON Y REGISTROS CIENTÃFICOS LIBRES DE COPYRIGHT',
                      'BIBLIOTECA DEL CONGRESO // ARCHIVO DE DOMINIO PÃšBLICO'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-yellow-900/60 text-[#123550] font-black text-[10px] rounded border border-yellow-800/50"
                >
                  ðŸ“œ LIBRARY OF CONGRESS
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'CINE CLÃSICO & CIENCIA FICCIÃ“N // DOMINIO PÃšBLICO',
                      'RETRANSMISIÃ“N TRANSFORMADORA DE OBRAS AUDIOVISUALES CON DERECHOS EXPIRADOS',
                      'CINEFILIA // ESPACIO CINEMATOGRÃFICO HISTÃ“RICO'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-rose-900/60 text-rose-300 text-[10px] rounded border border-rose-900/50"
                >
                  ðŸŽ¬ CINE DOMINIO PÃšBLICO (CINEFILIA)
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'CERN // GRAN COLISIONADOR DE HADRONES (LHC)',
                      'COLISIONES A 13.6 TEV // BÃšSQUEDA DE MATERIA OSCURA Y FÃSICA CUÃNTICA',
                      'GINEBRA — SUIZA // DETECTOR ATLAS'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-purple-900/60 text-purple-300 text-[10px] rounded border border-purple-900/50"
                >
                  âš›ï¸ CERN FÃSICA CUÃNTICA
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'JAMES WEBB (JWST) // COSMOS PROFUNDO',
                      'ESPECTROGRAFÃA INFRARROJA Y DESCUBRIMIENTO DE EXOPLANETAS',
                      'OBSERVATORIO ESPACIAL // ESA - NASA'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-cyan-900/60 text-[#123550] font-black text-[10px] rounded border border-cyan-900/50"
                >
                  ðŸ”­ JAMES WEBB JWST
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'NVIDIA AI & COMPUTACIÃ“N ACELERADA',
                      'ARQUITECTURA DE TENSORES BLACKWELL, MODELOS FUNDACIONALES Y ROBÃ“TICA',
                      'CONFERENCIA DE DESARROLLADORES // NVIDIA'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-green-900/60 text-green-300 text-[10px] rounded border border-green-900/50"
                >
                  ðŸŸ¢ NVIDIA COMPUTE & AI
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'INOCAR // RESERVA MARINA GALÃPAGOS & ANTÃRTIDA',
                      'INVESTIGACIÓN OCEANOGRÃFICA Y BIODIVERSIDAD SOBERANA',
                      'ECUADOR // ESTACIÃ“N PEDRO VICENTE MALDONADO'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-emerald-900/60 text-emerald-300 text-[10px] rounded border border-emerald-900/50"
                >
                  ðŸŒŠ INOCAR & GALÃPAGOS
                </button>

                <button
                  onClick={() =>
                    applyPresetLT(
                      'LA EMISORA QUE UNE A LA FAMILIA',
                      'UNA PRODUCCIÓN DE GRUPO FLY GROUP CORP',
                      'SEGUROSFLY TV — SEÑAL MATRIZ'
                    )
                  }
                  className="px-2 py-1 bg-[#12121a] hover:bg-emerald-900/60 text-emerald-300 text-[10px] rounded border border-emerald-900/50"
                >
                  ðŸ‘¨â€ðŸ‘©â€ðŸ‘§â€ðŸ‘¦ MENSAJE A LA FAMILIA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: SCROLLING TICKER TAPE EDITOR (CINTA INFERIOR) */}
        <div className="bg-[#050508] p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 border-b border-gray-900 pb-2 gap-2">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#123550] font-black animate-pulse" />
                <span className="text-[#123550] font-black font-bold text-xs uppercase">
                  CINTA TICKER INFERIOR
                </span>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-700 text-[10px] px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1">
                  <Key className="w-3 h-3 text-emerald-400" />
                  API KEY CONECTADA
                </span>
              </div>

              <button
                type="button"
                onClick={handleFetchLiveNews}
                disabled={isLoadingNews}
                className="bg-[#12121e] hover:bg-yellow-950/80 text-[#123550] font-black border border-yellow-800/60 px-2.5 py-1 text-[10px] font-bold rounded flex items-center gap-1 transition-colors"
                title="Cargar titulares en vivo desde News API con VITE_NEWS_API_KEY"
              >
                <Globe className="w-3 h-3 text-[#123550] font-black" />
                <span>{isLoadingNews ? 'CARGANDO...' : 'ðŸ“¥ CARGAR ULTIMAS NOTICIAS EN VIVO'}</span>
              </button>
            </div>

            {/* Add New Ticker Text */}
            <form onSubmit={handleAddTicker} className="mb-3">
              <div className="flex gap-2">
                <select
                  value={newTickerCat}
                  onChange={(e) =>
                    setNewTickerCat(e.target.value as any)
                  }
                  className="bg-[#111118] border border-gray-800 text-[#123550] font-black text-xs p-2 rounded outline-none"
                >
                  <option value="NOTICIA">NOTICIA</option>
                  <option value="PUBLICIDAD">PUBLICIDAD</option>
                  <option value="COMUNICADO">COMUNICADO</option>
                  <option value="EVENTO">EVENTO</option>
                </select>

                <input
                  type="text"
                  placeholder="Escribe la noticia o aviso publicitario..."
                  value={newTickerText}
                  onChange={(e) => setNewTickerText(e.target.value)}
                  className="flex-1 bg-[#111118] border border-gray-800 focus:border-[#0055ff] text-black font-extrabold p-2 text-xs rounded outline-none"
                />

                <button
                  type="submit"
                  className="bg-[#0055ff] hover:bg-blue-500 text-black font-extrabold px-3 py-2 text-xs font-bold rounded flex items-center gap-1 shadow"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* List of active tickers */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {tickerItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`p-2 rounded border flex items-center justify-between gap-2 text-xs ${
                    item.active
                      ? 'bg-[#0f101a] border-blue-900 text-black font-extrabold'
                      : 'bg-[#08080c] border-gray-900 text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-black ${
                        item.category === 'PUBLICIDAD'
                          ? 'bg-purple-900 text-purple-200'
                          : item.category === 'NOTICIA'
                          ? 'bg-blue-900 text-blue-200'
                          : 'bg-red-900 text-red-200'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="truncate">{item.text}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => onToggleTickerItem(item.id)}
                      className={`p-1 rounded ${
                        item.active
                          ? 'text-emerald-400 hover:text-emerald-300'
                          : 'text-gray-600 hover:text-black font-extrabold'
                      }`}
                      title={item.active ? 'Pausar en cinta' : 'Activar en cinta'}
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onRemoveTickerItem(item.id)}
                      className="p-1 text-gray-600 hover:text-red-500"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};











