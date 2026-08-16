import { processResumeTailoring } from '../src/server/tailorResumeService';
import { generateStructuredResume } from '../src/utils/resumeGenerator';

async function parseRequestBody(req: any): Promise<any> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return { workExperience: req.body };
      }
    }
    if (typeof req.body === 'object') {
      if (Buffer.isBuffer(req.body)) {
        try {
          return JSON.parse(req.body.toString('utf-8'));
        } catch {
          return {};
        }
      }
      return req.body;
    }
  }

  // If stream already ended or no stream available
  if (req.readableEnded || req.complete) {
    return {};
  }

  // Fallback for standard Node streams in serverless
  return new Promise((resolve) => {
    let data = '';
    const timer = setTimeout(() => {
      resolve({});
    }, 2500);

    req.on('data', (chunk: any) => {
      data += chunk;
    });
    req.on('end', () => {
      clearTimeout(timer);
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => {
      clearTimeout(timer);
      resolve({});
    });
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

    const parsedData = await processResumeTailoring(body || {});

    return res.status(200).json({
      success: true,
      data: parsedData,
      ...parsedData,
    });
  } catch (error: any) {
    console.error('Error in /api/tailor-resume handler:', error);
    try {
      const fallback = generateStructuredResume(
        req?.body?.name || 'Candidate',
        req?.body?.contactInfo || '',
        req?.body?.workExperience || 'Experience',
        req?.body?.skills || '',
        req?.body?.education || '',
        req?.body?.targetRole || 'Operations Specialist'
      );
      return res.status(200).json({
        success: true,
        data: fallback,
        ...fallback,
      });
    } catch {
      return res.status(500).json({
        error: error?.message || 'Failed to tailor resume. Please check your inputs and try again.',
      });
    }
  }
}

