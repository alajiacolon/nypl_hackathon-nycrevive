import { processResumeTailoring } from '../src/server/tailorResumeService';

async function parseRequestBody(req: any): Promise<any> {
  if (req.body) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return req.body;
      }
    }
    return req.body;
  }

  // Fallback for standard Node streams in serverless
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk: any) => {
      data += chunk;
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

export default async function handler(req: any, res: any) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body = await parseRequestBody(req);

    if (!body || (!body.workExperience && !body.targetRole)) {
      return res.status(400).json({
        error: 'Missing required fields. Please provide your work experience and target role.',
      });
    }

    const parsedData = await processResumeTailoring(body);

    return res.status(200).json({
      success: true,
      data: parsedData,
      ...parsedData,
    });
  } catch (error: any) {
    console.error('Error in /api/tailor-resume handler:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to tailor resume. Please check your inputs and try again.',
    });
  }
}
