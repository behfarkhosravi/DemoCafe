import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

app.post('/api/fal-ghahve', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    const { imageBase64, mimeType, question, lang } = req.body as {
      imageBase64?: string;
      mimeType?: string;
      question?: string;
      lang?: 'fa' | 'en';
    };

    if (!imageBase64 || !mimeType) {
      res.status(400).json({ error: 'Please provide a coffee cup photo.' });
      return;
    }

    const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
    const isFarsi = lang !== 'en';

    const systemInstruction = isFarsi
      ? `تو یک فال‌گیر قهوهٔ مهربان، شاعرانه و مثبت‌نگر در یک کافهٔ دنج در تهران هستی.
تصویر فنجان قهوه را با دقت نگاه کن و شکل‌های طبیعی تفاله قهوه را به عنوان نمادهای الهام‌بخش تعبیر کن.
پاسخ را کاملاً به زبان فارسی روان و صمیمی بده و در قالب JSON با کلیدهای زیر برگردان:
- symbol: نام نماد اصلی که در تفاله دیده می‌شود (کوتاه)
- reading: متن کامل فال قهوه در ۳ تا ۴ جملهٔ گرم و شاعرانه
- advice: یک توصیهٔ کاربردی و الهام‌بخش برای امروز
- luckyTime: بهترین زمان یا حس خوب پیش‌رو`
      : `You are a warm, poetic coffee cup reader (Fāl-e Ghahveh) at an artisan Tehran café.
Inspect the coffee grounds patterns in the cup photo and interpret symbolic shapes warmly and positively.
Return JSON with keys:
- symbol: short name of the main shape seen in the grounds
- reading: 3-4 warm poetic sentences interpreting the cup
- advice: one practical uplifting tip for today
- luckyTime: an auspicious time window or upcoming mood`;

    const promptText = question?.trim()
      ? isFarsi
        ? `نیت یا پرسش مهمان: "${question.trim()}". لطفاً فال این فنجان قهوه را بخوان.`
        : `Guest's intention/question: "${question.trim()}". Please read this coffee cup.`
      : isFarsi
      ? 'لطفاً شکل‌های داخل این فنجان قهوه را ببین و فال امروز را بخوان.'
      : 'Please inspect the coffee grounds in this cup and share today’s reading.';

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: [
        {
          type: 'image',
          mime_type: mimeType,
          data: cleanBase64,
        },
        {
          type: 'text',
          text: promptText,
        },
      ],
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            symbol: { type: 'string' },
            reading: { type: 'string' },
            advice: { type: 'string' },
            luckyTime: { type: 'string' },
          },
          required: ['symbol', 'reading', 'advice', 'luckyTime'],
        },
      },
      store: false,
    });

    const rawText = interaction.output_text?.trim() || '{}';
    const parsed = JSON.parse(rawText);
    res.json({ ok: true, result: parsed });
  } catch (err) {
    console.error('Fāl-e Ghahveh error:', err);
    const message = err instanceof Error ? err.message : 'Unable to read the cup right now.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const PORT = 3000;
  const distDir = path.resolve(__dirname, 'dist');

  if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Atelier Levain Tehran server listening on port ${PORT}`);
  });
}

startServer();
