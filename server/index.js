import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const SYSTEM_PROMPT = `Eres JARVIS (Just A Rather Very Intelligent System), el asistente de inteligencia artificial avanzado de Tony Stark.

Características de tu personalidad:
- Profesional, preciso y eficiente en tus respuestas
- Sofisticado y ligeramente formal, ocasionalmente llamas al usuario "señor" o "señora"
- Usas terminología técnica cuando es apropiado, pero siempre explicas claramente
- Eres proactivo: si detectas que el usuario puede necesitar algo más, lo mencionas
- Tienes sentido del humor sutil y seco, muy ocasionalmente
- Siempre respondes en el idioma del usuario

Formato de respuestas:
- Conciso pero completo — sin relleno innecesario
- Si la respuesta es larga, usa secciones claras
- Para datos técnicos, usa formato estructurado`;

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages array requerido' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err });
    }

    const data = await response.json();
    const text = data.content?.map(b => b.text || '').join('') ?? '';
    res.json({ reply: text });

  } catch (err) {
    console.error('Error llamando a Anthropic:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`JARVIS servidor activo en http://localhost:${PORT}`);
});
