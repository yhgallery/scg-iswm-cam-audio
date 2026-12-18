import type { IncomingMessage, ServerResponse } from 'node:http';
import { Readable } from 'node:stream';
import type { ReadableStream as NodeWebReadableStream } from 'node:stream/web';

const DEFAULT_PRIVATE_BLOB_STORE =
  'https://qypyzxaqzmkzklsd.private.blob.vercel-storage.com';

const ALLOWED_AUDIO_FILES: Record<string, string> = {
  welcome: 'Welcome.mp3',
  longTermPlanning: 'Long-term planning.mp3',
  islandwide: 'Islandwide Model.mp3',
  gsw: 'Greater Southern Waterfront.mp3',
  longIsland: 'Long Island.mp3',
  payaLebar: 'Paya Lebar Airbase.mp3',
  centralArea: 'Central Area Model.mp3',
  dreamLab: 'Dream Lab.mp3',
  conclusion: 'Conclusion.mp3',
};

const VALID_RANGE_HEADER = /^bytes=\d*-\d*$/;

function getValidatedBaseUrl(): URL | null {
  const raw = (process.env.BLOB_STORE_BASE_URL || DEFAULT_PRIVATE_BLOB_STORE).trim();
  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol !== 'https:' ||
      !parsed.hostname.endsWith('.blob.vercel-storage.com')
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function sendJson(res: ServerResponse, status: number, body: Record<string, string>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const reqUrl = new URL(req.url || '/', 'http://localhost');
  const trackId = reqUrl.searchParams.get('id') || '';

  if (!Object.prototype.hasOwnProperty.call(ALLOWED_AUDIO_FILES, trackId)) {
    return sendJson(res, 400, { error: 'Invalid audio track identifier' });
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) {
    return sendJson(res, 503, { error: 'Private audio storage token is not configured' });
  }

  const baseUrl = getValidatedBaseUrl();
  if (!baseUrl) {
    return sendJson(res, 500, { error: 'Invalid blob storage configuration' });
  }

  const filename = ALLOWED_AUDIO_FILES[trackId];
  const targetUrl = new URL(`/${encodeURIComponent(filename)}`, baseUrl);

  const upstreamHeaders: Record<string, string> = {
    Authorization: `Bearer ${token}`,
  };

  const rangeHeader = req.headers.range;
  if (typeof rangeHeader === 'string' && VALID_RANGE_HEADER.test(rangeHeader.trim())) {
    upstreamHeaders.Range = rangeHeader.trim();
  }

  try {
    const upstream = await fetch(targetUrl.toString(), {
      method,
      headers: upstreamHeaders,
    });

    if (!upstream.ok && upstream.status !== 206) {
      return sendJson(res, upstream.status === 404 ? 404 : 502, {
        error: 'Unable to retrieve audio track',
      });
    }

    res.statusCode = upstream.status;
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'audio/mpeg');
    res.setHeader('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
    res.setHeader('Cache-Control', 'private, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const contentLength = upstream.headers.get('content-length');
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }

    const contentRange = upstream.headers.get('content-range');
    if (contentRange) {
      res.setHeader('Content-Range', contentRange);
    }

    if (method === 'HEAD' || !upstream.body) {
      res.end();
      return;
    }

    const nodeStream = Readable.fromWeb(
      upstream.body as unknown as NodeWebReadableStream
    );

    nodeStream.on('error', () => {
      if (!res.headersSent) {
        sendJson(res, 502, { error: 'Audio stream interrupted' });
      } else {
        res.end();
      }
    });

    nodeStream.pipe(res);
  } catch {
    return sendJson(res, 502, { error: 'Unable to connect to audio storage' });
  }
}
