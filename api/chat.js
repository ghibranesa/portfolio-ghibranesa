export const config = { runtime: 'edge' };

// Hard limits — client cannot override these
const HARDCODED_MODEL   = 'openai/gpt-oss-20b';
const MAX_TOKENS        = 1000;
const TEMPERATURE       = 0.7;
const MAX_MESSAGES      = 12;
const MAX_CONTENT_CHARS = 8000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export default async function handler(req) {
  // ── Method guard ─────────────────────────────────────────────────
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  // ── API key ──────────────────────────────────────────────────────
  const API_KEY = process.env.GROQ_API_KEY;
  if (!API_KEY) {
    return json({ error: 'API key not configured' }, 500);
  }

  // ── Parse body ───────────────────────────────────────────────────
  let body;
  try {
    body = await req.json();
  } catch {
    return new Response('Bad Request', { status: 400 });
  }

  // ── Validate messages array ───────────────────────────────────────
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return json({ error: 'messages must be a non-empty array' }, 400);
  }

  // ── Sanitize messages ─────────────────────────────────────────────
  const safeMessages = body.messages
    .slice(-MAX_MESSAGES)
    .filter(m => m && typeof m.role === 'string' && typeof m.content === 'string')
    .map(m => ({
      role: ['system', 'user', 'assistant'].includes(m.role) ? m.role : 'user',
      content: String(m.content).slice(0, 2000),
    }));

  if (safeMessages.length === 0) {
    return json({ error: 'No valid messages' }, 400);
  }

  // ── Total content length guard ────────────────────────────────────
  const totalChars = safeMessages.reduce((sum, m) => sum + m.content.length, 0);
  if (totalChars > MAX_CONTENT_CHARS) {
    return json({ error: 'Request content too large' }, 413);
  }

  // ── Build safe request body ───────────────────────────────────────
  const groqBody = {
    model:       HARDCODED_MODEL,
    max_tokens:  MAX_TOKENS,
    temperature: TEMPERATURE,
    stream:      true,
    messages:    safeMessages,
  };

  // ── Forward to Groq ───────────────────────────────────────────────
  const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(groqBody),
  });

  return new Response(groqRes.body, {
    status: groqRes.status,
    headers: {
      'Content-Type': groqRes.headers.get('Content-Type') || 'application/json',
    },
  });
}
