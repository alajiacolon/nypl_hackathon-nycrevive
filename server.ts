import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { ROLE_PROFILES } from './src/data/roleProfiles';
import { processResumeTailoring } from './src/server/tailorResumeService';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '2mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    appName: 'NYC Revive',
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Roles metadata endpoint
app.get('/api/roles', (req, res) => {
  res.json({ roles: ROLE_PROFILES });
});

// Resume tailoring endpoint handler
const handleResumeTailoring = async (req: express.Request, res: express.Response) => {
  try {
    const parsedData = await processResumeTailoring(req.body);
    return res.json({
      success: true,
      data: parsedData,
      ...parsedData,
    });
  } catch (error: any) {
    console.error('Error generating tailored resume:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to tailor resume. Please try again.',
    });
  }
};

app.post('/api/tailor-resume', handleResumeTailoring);
app.post('/api/generate-resume', handleResumeTailoring);

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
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
    console.log(`NYC Revive server running on port ${PORT}`);
  });
}

startServer();
