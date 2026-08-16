import { processResumeTailoring } from '../src/server/tailorResumeService';

export default async function handler(req: any, res: any) {
  // CORS support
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
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        // keep as is
      }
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
      error: error?.message || 'Failed to tailor resume. Please try again.',
    });
  }
}
