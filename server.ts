import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { HEADSHOT_STYLES, OUTFIT_OPTIONS, LIGHTING_OPTIONS, EXPRESSION_OPTIONS } from './src/data/presets';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON requests with high limit for image payloads
app.use(express.json({ limit: '25mb' }));

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'AI Headshot Photographer' });
});

// AI Headshot Generation Endpoint
app.post('/api/generate-headshot', async (req, res) => {
  try {
    const { selfieBase64, styleId, adjustments } = req.body;

    if (!selfieBase64) {
      return res.status(400).json({ error: 'Selfie image is required.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        error: 'GEMINI_API_KEY is missing. Please configure your API key in Settings > Secrets.' 
      });
    }

    // Find requested preset matching IDs
    const style = HEADSHOT_STYLES.find(s => s.id === styleId) || HEADSHOT_STYLES[0];
    const outfit = OUTFIT_OPTIONS.find(o => o.id === adjustments?.outfitId) || OUTFIT_OPTIONS[0];
    const lighting = LIGHTING_OPTIONS.find(l => l.id === adjustments?.lightingId) || LIGHTING_OPTIONS[0];
    const expression = EXPRESSION_OPTIONS.find(e => e.id === adjustments?.expressionId) || EXPRESSION_OPTIONS[0];

    // Clean up base64 string and extract MIME type
    let cleanBase64 = selfieBase64;
    let mimeType = 'image/jpeg';

    if (selfieBase64.includes(';base64,')) {
      const parts = selfieBase64.split(';base64,');
      const mimeMatch = parts[0].match(/data:(.*?)$/);
      if (mimeMatch) {
        mimeType = mimeMatch[1];
      }
      cleanBase64 = parts[1];
    }

    // Build meticulous studio photo prompt
    const promptText = `
You are a master studio portrait photographer.
Transform the person in the provided input casual selfie into an executive, photorealistic 8K professional headshot photograph.

CRITICAL DIRECTIVES FOR FACIAL LIKENESS:
1. PRESERVE THE PERSON'S EXACT FACIAL STRUCTURE, ETHNICITY, AGE, EYE COLOR, NOSE, MOUTH, AND IDENTITY FROM THE INPUT SELFIE.
2. Upgrade skin texture to look healthy, smooth, and naturally lit with crisp detail in eyes and hair.

STUDIO STYLING SPECIFICATIONS:
- Headshot Style: ${style.name}.
- Background / Backdrop: ${adjustments?.removeBackground ? 'Clean solid studio background removal with precise alpha edge cutout, subject isolated against clean minimalist backdrop' : style.backdropPrompt}.
- Clothing / Attire: ${outfit.promptSnippet} in ${adjustments?.outfitColor || outfit.colorVariants[0]} color.
- Studio Lighting: ${lighting.promptSnippet}.
- Facial Expression: ${expression.promptSnippet}.
- Depth of Field: ${adjustments?.blurDepth || 'medium'} blurred bokeh background with razor sharp eye focus.
- Retouching & Beauty Level: ${
  adjustments?.retouchIntensity === 'none'
    ? 'Raw natural authentic skin micro-texture without airbrushing'
    : adjustments?.retouchIntensity === 'subtle'
    ? 'Subtle pore refinement and soft under-eye tone smoothing'
    : adjustments?.retouchIntensity === 'studio_high'
    ? 'High-key studio retouching with velvet smooth skin, enhanced ocular catchlights, and polished contrast balance'
    : 'Balanced professional studio retouching with natural skin texture and glowing even complexion'
}.
- Framing: Upper torso and head corporate portrait framing.
${adjustments?.smartUpscale ? '- Smart AI Ultra-Resolution Upscale: Process for print-ready 300 DPI ultra-sharp fidelity, micro-texture skin restoration, crystal-clear ocular reflection, and zero compression noise.' : ''}
${adjustments?.removeBackground ? '- AI Background Isolation: Isolate portrait with high-definition edge matte for seamless transparent compositing.' : ''}
${adjustments?.customPrompt ? `- Custom Instruction: ${adjustments.customPrompt}.` : ''}

Output ONLY the high-resolution generated professional headshot photograph.
`;

    // Initialize Gemini AI SDK
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    // We will attempt generation using gemini-3.1-flash-image, falling back to gemini-3.1-flash-lite-image if needed
    let generatedImageUrl: string | null = null;
    let lastError: any = null;

    const modelsToTry = ['gemini-3.1-flash-image', 'gemini-3.1-flash-lite-image'];

    for (const modelName of modelsToTry) {
      try {
        console.log(`Sending headshot generation request with model: ${modelName}...`);
        const response = await ai.models.generateContent({
          model: modelName,
          contents: {
            parts: [
              {
                inlineData: {
                  data: cleanBase64,
                  mimeType,
                },
              },
              {
                text: promptText,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: adjustments?.aspectRatio || '1:1',
            },
          },
        });

        if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData?.data) {
              const resMime = part.inlineData.mimeType || 'image/png';
              generatedImageUrl = `data:${resMime};base64,${part.inlineData.data}`;
              break;
            }
          }
        }

        if (generatedImageUrl) {
          break; // Success!
        }
      } catch (err: any) {
        console.error(`Error generating image with ${modelName}:`, err?.message || err);
        lastError = err;
      }
    }

    if (generatedImageUrl) {
      return res.json({
        success: true,
        imageUrl: generatedImageUrl,
        promptUsed: promptText.trim(),
        styleName: style.name,
        timestamp: Date.now(),
      });
    }

    // If model returned no inline image or errored out
    return res.status(500).json({
      error: lastError?.message || 'The AI model did not return an image. Please try again or adjust your prompt.',
    });
  } catch (error: any) {
    console.error('API /api/generate-headshot error:', error);
    res.status(500).json({
      error: error.message || 'An unexpected error occurred while generating the headshot.',
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Headshot Photographer Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
