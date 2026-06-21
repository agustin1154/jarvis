# J.A.R.V.I.S — Asistente Virtual con Claude AI

## Estructura

```
jarvis/
├── server/
│   └── index.js       ← Servidor proxy Node.js
├── public/
│   └── index.html     ← Frontend completo (HTML + CSS + JS)
├── package.json
└── README.md
```

## Requisitos

- Node.js 18 o superior
- Una API key de Anthropic → https://console.anthropic.com

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar tu API key (elige una opción)

# Opción A — variable de entorno en la terminal
export ANTHROPIC_API_KEY="sk-ant-..."

# Opción B — archivo .env (instala dotenv primero: npm install dotenv)
#   Crea un archivo .env con: ANTHROPIC_API_KEY=sk-ant-...
#   Y agrega al inicio de server/index.js: import 'dotenv/config';

# 3. Iniciar el servidor
npm start          # producción
npm run dev        # desarrollo (recarga automática)
```

## Uso

Abre tu navegador en `http://localhost:3000`

## Personalización

- **Personalidad de JARVIS**: edita `SYSTEM_PROMPT` en `server/index.js`
- **Puerto**: cambia `PORT` en `server/index.js` o usa `PORT=8080 npm start`
- **Modelo**: cambia `claude-sonnet-4-6` por otro modelo de Anthropic
- **Estilo visual**: edita el CSS en `public/index.html`

## Despliegue en producción

Funciona en cualquier plataforma que soporte Node.js:
- **Railway / Render / Fly.io**: conecta el repo y agrega `ANTHROPIC_API_KEY` como variable de entorno
- **VPS**: usa PM2 → `pm2 start server/index.js --name jarvis`

## Notas de seguridad

- La API key **nunca** se expone al navegador — vive solo en el servidor
- En producción, considera agregar rate limiting (paquete `express-rate-limit`)
- Para autenticación de usuarios, agrega middleware antes de `/api/chat`
