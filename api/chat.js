export const config = { runtime: 'edge' };

// Hard limits — client cannot override these
const HARDCODED_MODEL   = 'openai/gpt-oss-20b';
const MAX_TOKENS        = 1000;
const TEMPERATURE       = 0.3;
const MAX_CHAT_MESSAGES   = 12;     // last N user/assistant messages kept
const MAX_SYSTEM_MESSAGES = 3;      // core prompt + scoped context (+1 spare)
const MAX_SYSTEM_CHARS    = 14000;  // per system message
const MAX_USER_CHARS      = 2000;   // per user/assistant message
const MAX_TOTAL_CHARS     = 30000;  // whole request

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
  // System messages are kept separately so a long conversation can never
  // push the system prompt out of the window (it used to be dropped by slice(-N)).
  const valid = body.messages.filter(
    m => m && typeof m.role === 'string' && typeof m.content === 'string'
  );
  const systemMessages = valid
    .filter(m => m.role === 'system')
    .slice(0, MAX_SYSTEM_MESSAGES)
    .map(m => ({ role: 'system', content: String(m.content).slice(0, MAX_SYSTEM_CHARS) }));
  const chatMessages = valid
    .filter(m => m.role !== 'system')
    .slice(-MAX_CHAT_MESSAGES)
    .map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content).slice(0, MAX_USER_CHARS),
    }));
  const safeMessages = [...systemMessages, ...chatMessages];

  if (chatMessages.length === 0) {
    return json({ error: 'No valid messages' }, 400);
  }

  // ── Total content length guard ────────────────────────────────────
  const totalChars = safeMessages.reduce((sum, m) => sum + m.content.length, 0);
  if (totalChars > MAX_TOTAL_CHARS) {
    return json({ error: 'Request content too large' }, 413);
  }

  // ── Build safe request body ───────────────────────────────────────
  const groqBody = {
    model:       HARDCODED_MODEL,
    max_tokens:  MAX_TOKENS,
    temperature: TEMPERATURE,
    reasoning_effort: 'low',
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
