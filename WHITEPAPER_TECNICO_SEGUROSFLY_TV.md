# WHITEPAPER TÉCNICO DE ARQUITECTURA E INGENIERÍA
## Plataforma de Emisión Digital FAST TV, Mezcla Audiovisual en Tiempo Real y Conversión Omnicanal: **SEGUROSFLY TV (v1.0 Enterprise)**

**Entidad Destinataria:** Fly Group Corp / SegurosFly (`://segurosfly.com`)  
**Clasificación:** Especificación Técnica de Arquitectura de Software & Broadcast Digital  
**Stack Tecnológico:** React 19 • TypeScript 5 • Vite 6 • HTML5 Canvas 2D Determinista (60 FPS) • WebAudio API • WebRTC (PeerJS) • IndexedDB • Node.js / Express • Docker  

---

### 1. Resumen Ejecutivo de Ingeniería
**SegurosFly TV** es una estación de televisión digital (*Free Ad-Supported Streaming TV* / **FAST TV**) y consola de producción en vivo (*Master Control Room — MCR*) ejecutada íntegramente sobre arquitectura web moderna. A diferencia de las soluciones tradicionales basadas en OBS Studio, codificadores dedicados o servidores de transcodificación RTMP/HLS de alto costo operativo, SegurosFly TV desplaza el **compositor de video, el generador de caracteres (CG), la síntesis de audio y el motor de códigos QR dinámicos** directamente al cliente mediante aceleración por hardware en el navegador, manteniendo un backend ligero en Node.js/Express para señalización WebRTC, sincronización multi-ventana y orquestación de agentes.

---

### 2. Arquitectura del Sistema por Capas (Bottom-Up)

#### 2.1 Capa de Infraestructura y Despliegue (`Dockerfile` / `docker-compose.yml` / `vercel.json`)
* **Contenedorización Multi-Stage (Alpine Linux):** Imagen de producción basada en `node:20-alpine` con separación estricta entre fase de compilación (`vite build` + `esbuild`) y runtime de producción (`dist/server.cjs`), reduciendo la huella de memoria y el tiempo de arranque a menos de 1.5 segundos.
* **Despliegue Serverless / Edge (`vercel.json`):** Compatible de forma nativa con Vercel mediante reescritura SPA (`rewrites`), permitiendo publicar la señal pública en un subdominio corporativo (`://segurosfly.com`) con SSL/TLS automático y distribución CDN global.

#### 2.2 Capa de Backend y Señalización (`server.ts` — Puerto `3000`)
Servidor HTTP Express escrito en TypeScript (`tsx`) que expone los siguientes servicios:
* `GET /api/health`: Telemetría de estado del servidor maestro de control (`SegurosFly TV - Master Control Server`).
* `POST /api/webrtc/register` & `POST /api/webrtc/reporter-heartbeat`: Registro de salas de estudio (`segurosfly-tv-live`) y monitoreo de latido (*heartbeat* cada < 35s) para enlaces móviles en vivo desde aeropuertos o puntos remotos.
* `GET /api/webrtc/room/:roomId` & `POST /api/webrtc/relay`: Descubrimiento de pares (*peers*) WebRTC y retransmisión de señalización de baja latencia.
* `POST /api/agent/omega-1`, `/api/agent/architect`, `/api/agent/l2`: Endpoints de asistencia automatizada para generación de parrillas de 24 horas, redacción de zócalos y diagnóstico L2 de latencia.

#### 2.3 Capa de Motores Core (`src/utils/`)
* **Motor de Renderizado Determinista (`canvasRenderer.ts`):**
  * Compositor gráfico a **60 FPS** (`16.667 ms` de presupuesto por fotograma) sobre resolución nativa **1920x1080 (Full HD)**.
  * Renderiza en tiempo real: señal de video activa (PGM), transiciones *Cut / Mix / Dip* mediante *T-Bar*, mosca vectorial corporativa (`SegurosFly`), reloj/telemetría global, cintillos inferiores (*Lower Thirds*) con datos de planes (`Plan Smart USD 60,000`, `Plan Plus USD 100,000`, `Plan Max USD 200,000`), ticker de noticias continuo y superposición de **código QR dinámico** orientado a conversión directa.
* **Bus de Sincronización Multi-Vista (`BroadcastChannel API`):**
  * Sincronización en tiempo real sin latencia de red entre la **Consola de Control Operativo** y la **Ventana de Salida Limpia (`CleanBroadcastPopoutView.tsx`)**, permitiendo incrustar la señal limpia vía `<iframe>` en `://segurosfly.com` o proyectarla en pantallas externas.
* **Almacenamiento Multimedia Persistente (`localVideoDb.ts` — IndexedDB):**
  * Bóveda local (`SegurosFlyTvVault_v2`) que almacena archivos de video `.mp4` / `.webm` de alta definición directamente en el navegador del operador, evitando saturar la memoria RAM y garantizando reproducción continua en bucle 24/7 sin depender del ancho de banda de subida.
* **Motor de Síntesis Acústica (`cristalAcousticPulse.ts` — WebAudio API):**
  * Generador de cortinillas sonoras (*broadcast chimes*) y monitoreo de niveles de audio en tiempo real sin archivos externos.

#### 2.4 Capa de Interfaz y Operación (`src/components/` & `src/App.tsx`)
* **Identidad Corporativa Nativa:** Tipografía `Nunito Sans` y `Exo 2`, paleta oficial (`#123550` Azul Marino Corporativo, `#F8B133` Amarillo Dorado de Conversión, `#FFFFFF` Blanco Puro) y logotipo vectorial oficial.
* **Matriz Multiviewer (`Multiviewer.tsx`):** Previsualización simultánea de fuentes (`CAM 1 Estudio`, `CAM 2 Enlace Móvil QR`, `SEÑAL 3 Playlists`, `MEDIA 4 Playout`) con conmutación PVW -> PGM.
* **Barra Comercial de Conversión en Vivo (`LiveRealityShoppingBar.tsx`):** Gestión de ofertas en tiempo real conectadas mediante enlace directo y código QR al embudo oficial de WhatsApp de SegurosFly (`+1 936 548 6775`) con trazabilidad de campaña (`Ref: SEGUROSFLY-TV`).

---

### 3. Seguridad, Privacidad y Escalabilidad
* **Procesamiento Local (Zero-Upload Overhead):** Los videos de pauta comercial se procesan localmente en el cliente; el servidor solo gestiona señalización ligera JSON.
* **Compatibilidad CRM (Kommo / GTM):** Los enlaces QR y botones de acción apuntan directamente al flujo oficial de WhatsApp Business de SegurosFly, preservando la atribución de origen (`Ref: SEGUROSFLY-TV`) para medición en Google Tag Manager y Kommo.
