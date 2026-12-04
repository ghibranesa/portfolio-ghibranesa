// api/chat.js — server-side proxy for Groq API
//
// Security measures implemented here:
//   1. CORS: only requests from ALLOWED_ORIGIN are accepted
//   2. Input validation: body fields are whitelisted and capped before
//      forwarding, so the client cannot override the model, raise token
//      limits, or inject arbitrary Groq parameters
//   3. Message content length: total character count is capped to prevent
//      token-budget exhaustion from a single oversized request
//   4. API key: read from a server-only env variable — never sent to the browser

export const config = { runtime: 'edge' };

// ─── Configuration ────────────────────────────────────────────────
// Set this to your deployed domain (no trailing slash).
// During local development, ALLOWED_ORIGIN is not enforced (see below).
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'https://ghibranesa.github.io';

// Hard limits — the client cannot exceed these regardless of what it sends.
const HARDCODED_MODEL    = 'llama-3.3-70b-versatile';
const MAX_TOKENS         = 1000;
const TEMPERATURE        = 0.7;
const MAX_MESSAGES       = 12;   // max conversation turns forwarded to Groq
const MAX_CONTENT_CHARS  = 8000; // total chars across all message contents

// ─── Helpers ──────────────────────────────────────────────────────
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

// ─── Handler ──────────────────────────────────────────────────────
export default async function handler(req) {
  const origin = req.headers.get('origin') || '';
  const isLocal = origin.startsWith('http://localhost') ||
                  origin.startsWith('http://127.0.0.1');

  // ── Preflight (OPTIONS) ──────────────────────────────────────────
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(isLocal ? origin : ALLOWED_ORIGIN),
    });
  }

  // ── Method guard ─────────────────────────────────────────────────
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  // ── CORS origin check (skip in local dev) ────────────────────────
  if (!isLocal && origin !== ALLOWED_ORIGIN) {
    return json({ error: 'Forbidden' }, 403);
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

  // ── Sanitize messages: allow only role + string content ──────────
  const safeMessages = body.messages
    .slice(-MAX_MESSAGES)
    .filter(m => m && typeof m.role === 'string' && typeof m.content === 'string')
    .map(m => ({
      role:    ['system', 'user', 'assistant'].includes(m.role) ? m.role : 'user',
      content: String(m.content).slice(0, 2000), // cap per-message content
    }));

  if (safeMessages.length === 0) {
    return json({ error: 'No valid messages after sanitization' }, 400);
  }

  // ── Total content length guard ────────────────────────────────────
  const totalChars = safeMessages.reduce((sum, m) => sum + m.content.length, 0);
  if (totalChars > MAX_CONTENT_CHARS) {
    return json({ error: 'Request content too large' }, 413);
  }

  // ── Build safe request to Groq (client cannot override these) ────
  const groqBody = {
    model:      HARDCODED_MODEL,
    max_tokens: MAX_TOKENS,
    temperature: TEMPERATURE,
    stream:     true,
    messages:   safeMessages,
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
      ...corsHeaders(isLocal ? origin : ALLOWED_ORIGIN),
    },
  });
}
