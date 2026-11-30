import { TickerItem } from '../types';

export const fetchLiveNewsApi = async (): Promise<TickerItem[]> => {
  const apiKey = (import.meta as any).env?.VITE_NEWS_API_KEY || 'c32950f1905249019a8656ed629b60a0';
  const newItems: TickerItem[] = [];

  // Attempt 1: Direct NewsAPI call for Science & Tech
  try {
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?category=technology&language=es&pageSize=10&apiKey=${apiKey}`
    );
    const data = await res.json();

    if (data.status === 'ok' && Array.isArray(data.articles) && data.articles.length > 0) {
      data.articles.forEach((art: any, idx: number) => {
        if (art.title) {
          const sourceName = art.source?.name ? `${art.source.name.toUpperCase()}: ` : '';
          const uniqueId = `scinews-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 7)}`;
          newItems.push({
            id: uniqueId,
            text: `CIENCIA & TECNOLOGÃA // ${sourceName}${art.title.trim().toUpperCase()}`,
            category: 'NOTICIA',
            active: true,
          });
        }
      });
      if (newItems.length > 0) return newItems;
    }
  } catch (e) {
    console.warn('NewsAPI science notice, proceeding to science RSS fallback:', e);
  }

  // Attempt 2: Science RSS Feed (ESA / Space & Tech Spanish RSS)
  try {
    const rssRes = await fetch(
      'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.esa.int%2Frssfeed%2FSpain'
    );
    const rssData = await rssRes.json();

    if (rssData.status === 'ok' && Array.isArray(rssData.items) && rssData.items.length > 0) {
      rssData.items.slice(0, 6).forEach((item: any, idx: number) => {
        if (item.title) {
          const uniqueId = `esars-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 7)}`;
          newItems.push({
            id: uniqueId,
            text: `ESA ESPACIO // ${item.title.trim().toUpperCase()}`,
            category: 'NOTICIA',
            active: true,
          });
        }
      });
      if (newItems.length > 0) return newItems;
    }
  } catch (e) {
    console.warn('RSS Science fallback notice:', e);
  }

  // Fallback high-impact scientific & aerospace broadcast tickers
  return [
    {
      id: `sci-fb-1`,
      text: 'ðŸš€ NASA ARTEMIS // PREPARACIÃ“N DE TELEMETRÃA Y SISTEMAS AUTÃ“NOMOS PARA LA BASE LUNAR PERMANENTE // SEÃ‘AL OFICIAL EN DOMINIO PÃšBLICO',
      category: 'NOTICIA',
      active: true,
    },
    {
      id: `sci-fb-2`,
      text: 'âš›ï¸ CERN GINEBRA // EL GRAN COLISIONADOR DE HADRONES (LHC) MONITOREA COLISIONES A 13.6 TEV EN BÃšSQUEDA DE NUEVA FÃSICA Y MATERIA OSCURA',
      category: 'NOTICIA',
      active: true,
    },
    {
      id: `sci-fb-3`,
      text: 'ðŸ”­ JAMES WEBB (JWST) // DETECCIÃ“N DE MOLÃ‰CULAS DE CARBONO Y AGUA EN LA ATMÃ“SFERA DE EXOPLANETAS EN ZONA DE HABITABILIDAD',
      category: 'NOTICIA',
      active: true,
    },
    {
      id: `sci-fb-4`,
      text: 'ðŸ§  IA & SUPERCOMPUTACIÃ“N // GOOGLE DEEPMIND Y GEMINI EXPANDEN LA INVESTIGACIÃ“N EN PLEGAMIENTO DE PROTEÃNAS Y MODELOS CUÃNTICOS',
      category: 'NOTICIA',
      active: true,
    },
    {
      id: `sci-fb-5`,
      text: 'ðŸ“œ AVISO EDITORIAL & LEGAL // SEÃ‘AL CURADA BAJO EL AMPARO DEL ART. 19 DDHH, LEY DE COMUNICACIÃ“N Y TRANSFORMACIÃ“N PERIODÃSTICA // DIRECCIÃ“N: JAVIER ALBERTO ABREU MOLINA & SEGUROSFLY PERNIA',
      category: 'COMUNICADO',
      active: true,
    },
  ];
};








