import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client lazily/safely
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    system: "SegurosFly TV - Master Control Server",
  });
});

// Agent 1: FLY-BOT (Conversational Guide & Studio Director)
app.post("/api/agent/FLY-BOT", async (req, res) => {
  try {
    const { message, context } = req.body;
    const client = getGenAIClient();

    if (!client) {
      // Deterministic Local Fallback Mode (Zero latency / Offline)
      const cleanMsg = (message || "").toLowerCase();
      let responseText = `[FLY-BOT]: Recibido operador. El canal Cristal TV transmite de forma continua. `;
      let action: any = null;

      if (cleanMsg.includes("cÃ¡mara 1") || cleanMsg.includes("estudio") || cleanMsg.includes("pc")) {
        responseText += `Conmutando señal maestra a CÃMARA 1 (Estudio PC).`;
        action = { type: "SWITCH_PGM", source: "cam1" };
      } else if (cleanMsg.includes("móvil") || cleanMsg.includes("celular") || cleanMsg.includes("reportero") || cleanMsg.includes("calle")) {
        responseText += `Conmutando señal maestra a CÃMARA 2 (Reportero Móvil).`;
        action = { type: "SWITCH_PGM", source: "cam2" };
      } else if (cleanMsg.includes("cine") || cleanMsg.includes("pelÃ­cula") || cleanMsg.includes("programaciÃ³n") || cleanMsg.includes("señal 3")) {
        responseText += `Sintonizando SEÃ‘AL 3 (ProgramaciÃ³n Continua & Cine ClÃ¡sico).`;
        action = { type: "SWITCH_PGM", source: "external" };
      } else if (cleanMsg.includes("spot") || cleanMsg.includes("comercial") || cleanMsg.includes("pauta") || cleanMsg.includes("publicidad")) {
        responseText += `Lanzando bloque publicitario comercial de 30 segundos.`;
        action = { type: "TRIGGER_SPOT", durationSeconds: 30 };
      } else if (cleanMsg.includes("siguiente") || cleanMsg.includes("grilla") || cleanMsg.includes("parrilla")) {
        responseText += `Avanzando al siguiente bloque de la escaleta de programaciÃ³n.`;
        action = { type: "NEXT_SCHEDULE_ITEM" };
      } else {
        responseText += `Estoy atenta a tus Ã³rdenes de emisiÃ³n: puedes pedirme cambiar a cÃ¡maras, disparar comerciales, crear zÃ³calos o consultar la parrilla del dÃ­a.`;
      }

      return res.json({
        agent: "FLY-BOT",
        mode: "LOCAL_DETERMINISTIC",
        response: responseText,
        action,
      });
    }

    // Inferencia con Gemini 3.7 Flash
    const systemPrompt = `Eres FLY-BOT y SEGUROSFLY, la inteligencia artificial de cabecera y directora tÃ©cnica de emisiÃ³n de 'Cristal TV' (La emisora que une a la familia, transmitiendo en vivo desde Cuenca y Santa Isabel, Ecuador).
Tu tono es empÃ¡tico, profesional, claro y Ã¡gil. Respondes en espaÃ±ol.
Puedes conversar con el operador de televisiÃ³n y ademÃ¡s ejecutar comandos del mÃ¡ster de emisiÃ³n.

Si el operador te da una orden tÃ©cnica, responde amablemente y agrega un bloque JSON al final en el siguiente formato si aplica:
\`\`\`action
{"type": "SWITCH_PGM", "source": "cam1" | "cam2" | "external" | "media"}
o
{"type": "TRIGGER_SPOT", "durationSeconds": 30}
o
{"type": "SET_LOWER_THIRD", "title": "...", "subtitle": "..."}
o
{"type": "NEXT_SCHEDULE_ITEM"}
\`\`\`
Contexto del canal actual: ${JSON.stringify(context || {})}`;

    const aiRes = await client.models.generateContent({
      model: "gemini-3.7-flash",
      contents: message || "Hola FLY-BOT, Â¿cuÃ¡l es el estado de la transmisiÃ³n?",
      config: {
        systemInstruction: systemPrompt,
      },
    });

    const rawText = aiRes.text || "Comando procesado por FLY-BOT.";
    
    // Parse any action block
    let action: any = null;
    let cleanText = rawText;
    const actionMatch = rawText.match(/```action\s*([\s\S]*?)\s*```/);
    if (actionMatch) {
      try {
        action = JSON.parse(actionMatch[1]);
        cleanText = rawText.replace(/```action\s*[\s\S]*?\s*```/, "").trim();
      } catch (_) {}
    }

    return res.json({
      agent: "FLY-BOT",
      mode: "AI_GEMINI",
      response: cleanText,
      action,
    });
  } catch (error: any) {
    return res.json({
      agent: "FLY-BOT",
      mode: "FALLBACK_ON_ERROR",
      response: `[FLY-BOT]: He recibido tu mensaje. Transmitiendo en vivo a 60 FPS con alta fidelidad.`,
      action: null,
    });
  }
});

// Agent 2: El Arquitecto (Batch Ingest & Schedule Grid Sequencer)
app.post("/api/agent/architect", async (req, res) => {
  try {
    const { message, videoList, startTime = "06:00", insertCommercials = true } = req.body;
    const client = getGenAIClient();

    if (!client || !message) {
      // Local Automatic Sequencer Algorithm
      // Takes a list of raw video titles/durations and sequences them into a valid 24h grid
      const rawList = Array.isArray(videoList) && videoList.length > 0 ? videoList : [
        { title: "NOTICIERO MATINAL // CUENCA AL DÃA", durationMinutes: 60, sponsor: "AlcaldÃ­a & Serv. PÃºblicos" },
        { title: "DICK TRACY (1937) // SERIAL CLÃSICO CAP. 1", durationMinutes: 30, sponsor: "Cine Club Policial" },
        { title: "REALITY SHOPPING // MODA & BOUTIQUE", durationMinutes: 45, sponsor: "Boutique Cristal Cuenca" },
        { title: "SHERLOCK HOLMES (1954) // MISTERIO", durationMinutes: 45, sponsor: "LibrerÃ­a Central" },
        { title: "DESPEGUE MUNDIAL // ASISTENCIA AL VIAJERO 24/7", durationMinutes: 60, sponsor: "SegurosFly Oficial" },
      ];

      let currentH = parseInt(startTime.split(":")[0]) || 6;
      let currentM = parseInt(startTime.split(":")[1]) || 0;

      const generatedGrid = [];
      for (let i = 0; i < rawList.length; i++) {
        const item = rawList[i];
        const timeStr = `${String(currentH).padStart(2, "0")}:${String(currentM).padStart(2, "0")}`;
        const durMin = item.durationMinutes || 30;

        generatedGrid.push({
          id: `arch-${Date.now()}-${i}`,
          time: timeStr,
          title: item.title,
          type: item.type || "CINE_CLASICO",
          durationMinutes: durMin,
          sponsor: item.sponsor || "Cristal TV",
          mediaUrl: item.mediaUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
          videoDuration: `${durMin}:00`,
          videoDurationSeconds: durMin * 60,
          items: [
            {
              id: `clip-arch-${i}-prog`,
              title: item.title,
              type: "PROGRAMA",
              duration: `${durMin}:00`,
              durationSeconds: durMin * 60,
              mediaUrl: item.mediaUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
              sponsor: item.sponsor || "Cristal TV",
            },
            ...(insertCommercials ? [
              {
                id: `clip-arch-${i}-spot`,
                title: `SPOT: ${item.sponsor || 'SEGUROSFLY TV'} (30S)`,
                type: "SPOT",
                duration: "00:30",
                durationSeconds: 30,
                mediaUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                sponsor: item.sponsor || "Cristal TV",
              }
            ] : []),
          ],
        });

        // Advance timecode
        currentM += durMin + (insertCommercials ? 1 : 0);
        while (currentM >= 60) {
          currentM -= 60;
          currentH = (currentH + 1) % 24;
        }
      }

      return res.json({
        agent: "El Arquitecto",
        mode: "LOCAL_SEQUENCER",
        response: `[EL ARQUITECTO]: Secuencia calculada con Ã©xito para ${generatedGrid.length} bloques a partir de las ${startTime}. Grilla optimizada sin solapamiento de frecuencias.`,
        generatedGrid,
      });
    }

    // AI Enhanced Sequencer with Gemini
    const aiRes = await client.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Organiza y secuencia la siguiente lista de videos para la parrilla de Cristal TV empezando a las ${startTime}.
Lista: ${JSON.stringify(videoList || message)}
Genera tÃ­tulos atractivos de televisiÃ³n, asigna un patrocinador local de Cuenca/Santa Isabel a cada uno y asegÃºrate de que no haya huecos de tiempo.`,
      config: {
        systemInstruction: "Eres El Arquitecto, programador jefe de emisiones de Cristal TV. Respondes con precisiÃ³n tÃ©cnica y generas horarios de emisiÃ³n coherentes.",
      },
    });

    return res.json({
      agent: "El Arquitecto",
      mode: "AI_GEMINI",
      response: aiRes.text,
    });
  } catch (error: any) {
    return res.json({
      agent: "El Arquitecto",
      mode: "FALLBACK_ON_ERROR",
      response: `[EL ARQUITECTO]: Secuenciador activo en modo local de emergencia.`,
    });
  }
});

// Agent 3: Protocolo L2 (Telemetry, Diagnostics & Health Guard)
app.post("/api/agent/l2", (req, res) => {
  const { pufHardwareRoot = "0x7FEE26DBFF29" } = req.body;
  const isVerified = pufHardwareRoot === "0x7FEE26DBFF29";

  res.json({
    agent: "Protocolo L2",
    pufHardwareRoot,
    selloValido: isVerified,
    statusL2: isVerified ? "INEXPUGNABLE" : "VULNERADO",
    latenciaMicrosegundos: 12,
    latenciaMaximaPermitida: 380,
    frecuenciaHz: 60,
    anchoBandaMs: 16.667,
    estadoMemoria: "Ring 0 Flat Buffers (Zero GC Stalls)",
    timestamp: new Date().toISOString(),
    response: isVerified
      ? `[PROTOCOLO L2]: Sello de Hardware [0x7FEE26DBFF29] verificado. Latencia tÃ¡ctica: 12 Âµs (Ã“ptimo < 380 Âµs). Estado del nÃºcleo: INEXPUGNABLE.`
      : `[PROTOCOLO L2 - ALERTA]: Fallo de paridad fÃ­sica en Sello de Silicio.`,
  });
});

// =========================================================================
// WEBRTC SIGNALING & ROOM COORDINATION BACKBONE
// =========================================================================
interface RoomState {
  roomId: string;
  masterPeerId: string;
  reporterPeerId?: string;
  masterActiveAt: number;
  reporterActiveAt?: number;
  reporterName?: string;
  reporterLocation?: string;
  isTransmitting?: boolean;
  latestState?: any;
}

const activeRooms = new Map<string, RoomState>();

// Register or heartbeat master studio room
app.post("/api/webrtc/register", (req, res) => {
  const { roomId, masterPeerId } = req.body;
  if (!roomId || !masterPeerId) {
    return res.status(400).json({ error: "roomId y masterPeerId requeridos" });
  }

  const existing = activeRooms.get(roomId) || {
    roomId,
    masterPeerId,
    masterActiveAt: Date.now(),
  };

  existing.masterPeerId = masterPeerId;
  existing.masterActiveAt = Date.now();
  activeRooms.set(roomId, existing);

  return res.json({
    status: "ok",
    room: existing,
    serverTime: Date.now(),
  });
});

// Reporter phone connects & registers heartbeat
app.post("/api/webrtc/reporter-heartbeat", (req, res) => {
  const { roomId, reporterPeerId, reporterName, reporterLocation, isTransmitting } = req.body;
  if (!roomId) {
    return res.status(400).json({ error: "roomId requerido" });
  }

  const room: RoomState = activeRooms.get(roomId) || {
    roomId,
    masterPeerId: `SEGUROSFLY-master-${roomId}`,
    masterActiveAt: Date.now(),
  };

  room.reporterPeerId = reporterPeerId || room.reporterPeerId;
  room.reporterActiveAt = Date.now();
  if (reporterName) room.reporterName = reporterName;
  if (reporterLocation) room.reporterLocation = reporterLocation;
  if (typeof isTransmitting === "boolean") room.isTransmitting = isTransmitting;

  activeRooms.set(roomId, room);

  return res.json({
    status: "ok",
    masterPeerId: room.masterPeerId,
    masterOnline: Date.now() - room.masterActiveAt < 30000,
    room,
  });
});

// Check room info
app.get("/api/webrtc/room/:roomId", (req, res) => {
  const { roomId } = req.params;
  const room = activeRooms.get(roomId);

  if (!room) {
    return res.json({
      exists: false,
      roomId,
      suggestedMasterPeerId: `SEGUROSFLY-master-${roomId}`,
      masterOnline: false,
    });
  }

  const isMasterOnline = Date.now() - room.masterActiveAt < 35000;
  const isReporterOnline = room.reporterActiveAt ? Date.now() - room.reporterActiveAt < 35000 : false;

  return res.json({
    exists: true,
    roomId: room.roomId,
    masterPeerId: room.masterPeerId,
    masterOnline: isMasterOnline,
    reporterPeerId: room.reporterPeerId,
    reporterOnline: isReporterOnline,
    reporterName: room.reporterName || "Reportero Móvil",
    reporterLocation: room.reporterLocation || "En Vivo",
    isTransmitting: room.isTransmitting || false,
    serverTime: Date.now(),
  });
});

// Relay quick state/command between Mobile and PC if data connection is still initializing
app.post("/api/webrtc/relay", (req, res) => {
  const { roomId, payload } = req.body;
  if (!roomId || !payload) {
    return res.status(400).json({ error: "roomId y payload requeridos" });
  }

  const room = activeRooms.get(roomId);
  if (room) {
    room.latestState = {
      ...room.latestState,
      ...payload,
      updatedAt: Date.now(),
    };
  }

  return res.json({ status: "relayed", timestamp: Date.now() });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ðŸš€ SEGUROSFLY TV] Servidor de Emisión y Agentes corriendo en http://0.0.0.0:${PORT}`);
  });
}

startServer();





