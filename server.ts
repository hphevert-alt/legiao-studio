import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);

const app = express();
app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/generate', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(400).json({
      error:
        'Chave GEMINI_API_KEY não configurada no servidor. Use o botão "Gerar pronto (grátis)" para criar offline ou configure a chave no painel Secrets.',
    });
    return;
  }

  const { task, theme, channel, format, shortDuration, currentScript } = req.body ?? {};
  if (!task || typeof theme !== 'string' || !theme.trim()) {
    res.status(400).json({ error: 'Informe um tema e a etapa desejada.' });
    return;
  }

  const ctaRule =
    channel === 'youtube'
      ? 'CTA obrigatório para YouTube: peça para se INSCREVER no canal (NUNCA use a palavra "seguir" ou "segue").'
      : 'CTA obrigatório para Instagram: "segue e compartilhe para mais conteúdos como este".';

  const durationText =
    format === 'long'
      ? 'Vídeo longo horizontal 16:9 de 8 a 10 minutos, dividido em capítulos.'
      : format === 'reel'
        ? 'Reel vertical 9:16 para Instagram (60 a 90 segundos).'
        : `Short vertical 9:16 para YouTube com duração de ${shortDuration === '3min' ? 'até 3 minutos' : '60 segundos'}.`;

  try {
    if (task === 'script') {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: [
          'Você é roteirista sênior de documentários curtos em português brasileiro para Hevert Pereira (Legião Oficial).',
          'Tom cinematográfico, direto, firme, narração masculina pt-BR, frases curtas para leitura em voz 1.25x.',
          'Proibido clichês artificiais ou promessas sensacionalistas vazias.',
          ctaRule,
        ].join(' '),
        input: `Crie um roteiro completo sobre "${theme.trim()}" no formato: ${durationText}. Retorne estritamente JSON válido.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              hook2s: { type: 'string', description: 'Gancho exato para os primeiros 2 segundos.' },
              bodySections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    timecode: { type: 'string' },
                    narration: { type: 'string' },
                  },
                  required: ['title', 'timecode', 'narration'],
                },
              },
              cherryOnTop: { type: 'string', description: 'Cereja do bolo / revelação final marcante.' },
              cta: { type: 'string', description: 'Chamada final respeitando a regra do canal.' },
              voiceDirection: { type: 'string', description: 'Orientação para narração masculina pt-BR.' },
            },
            required: ['hook2s', 'bodySections', 'cherryOnTop', 'cta', 'voiceDirection'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'A IA retornou uma resposta vazia. Tente novamente.' });
        return;
      }
      res.json({ data: JSON.parse(raw) });
      return;
    }

    if (task === 'scenes') {
      const sceneCount = format === 'long' ? 8 : shortDuration === '3min' ? 6 : 5;
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: [
          'Você gera prompts técnicos em inglês (para máxima fidelidade) com explicação em português para o Google Flow.',
          'REGRAS INEGOCIÁVEIS em CADA cena:',
          '1. O personagem NUNCA olha para a câmera (always looking sideways/profile/at object, never direct eye contact with camera).',
          '2. Continuidade total de rosto, roupa, iluminação, ambiente e objetos em todas as cenas.',
          '3. Último frame da cena anterior vira o primeiro frame da próxima cena.',
          '4. Emoção contida nos olhos, SEM arregalar os olhos.',
          '5. Movimento de câmera lateral leve (subtle slow lateral dolly/pan).',
          '6. PROIBIDO usar nome de pessoa famosa (Tesla, Edison, Einstein, Marie Curie, Turing, Santos Dumont, Grebennikov, etc.). Sempre descreva um inventor/cientista/personagem genérico (ex: unnamed early 20th century European inventor in dark wool suit).',
          '7. Voz masculina pt-BR acompanha a emoção, ritmo 1.25x com exatamente 1 pausa dramática.',
        ].join(' '),
        input: `Gere ${sceneCount} cenas sequenciais para o tema "${theme.trim()}". Roteiro base: ${String(currentScript || '').slice(0, 1800)}`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              characterAnchor: { type: 'string' },
              scenes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    label: { type: 'string' },
                    timecode: { type: 'string' },
                    emotion: { type: 'string' },
                    pauseCue: { type: 'string' },
                    voiceLine: { type: 'string' },
                    flowPrompt: { type: 'string' },
                  },
                  required: ['label', 'timecode', 'emotion', 'pauseCue', 'voiceLine', 'flowPrompt'],
                },
              },
            },
            required: ['characterAnchor', 'scenes'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'A IA retornou uma resposta vazia. Tente novamente.' });
        return;
      }
      res.json({ data: JSON.parse(raw) });
      return;
    }

    if (task === 'publish') {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: `Você é especialista em SEO para YouTube e Instagram em português brasileiro. ${ctaRule} Gere título SEO forte, descrição, hashtags, comentário fixado e traduções naturais do título + resumo curto em 7 idiomas (EN, ES, FR, DE, IT, JA, ZH).`,
        input: `Prepare o pacote de publicação para "${theme.trim()}" no canal ${channel}, formato ${format}.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              seoTitle: { type: 'string' },
              description: { type: 'string' },
              hashtags: { type: 'array', items: { type: 'string' } },
              pinnedComment: { type: 'string' },
              translations: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    code: { type: 'string' },
                    language: { type: 'string' },
                    title: { type: 'string' },
                    description: { type: 'string' },
                  },
                  required: ['code', 'language', 'title', 'description'],
                },
              },
            },
            required: ['seoTitle', 'description', 'hashtags', 'pinnedComment', 'translations'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'A IA retornou uma resposta vazia. Tente novamente.' });
        return;
      }
      res.json({ data: JSON.parse(raw) });
      return;
    }

    res.status(400).json({ error: 'Etapa de geração não suportada.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro desconhecido ao chamar Gemini API.';
    res.status(500).json({ error: `Falha na geração via IA: ${message}` });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Legião Studio rodando em http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Erro ao iniciar servidor:', err);
  process.exit(1);
});
