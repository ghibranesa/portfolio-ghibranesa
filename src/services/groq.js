console.log('GROQ KEY:', import.meta.env.VITE_GROQ_API_KEY);

const API_KEY = (
  import.meta.env.VITE_GROQ_API_KEY ||
  import.meta.env.REACT_APP_GROQ_API_KEY ||
  ''
).trim();

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const classifyError = (error) => {
  const msg = error?.message?.toLowerCase() || '';
  const status = error?.status || error?.statusCode || 0;

  if ((typeof navigator !== 'undefined' && !navigator.onLine) || msg.includes('network') || msg.includes('fetch') || msg.includes('failed to fetch')) {
    return { type: 'network', message: 'Connection lost. Check your internet and try again.' };
  }
  if (status === 429 || msg.includes('rate limit') || msg.includes('too many')) {
    return { type: 'rate_limit', message: 'Too many requests. Please wait a moment.' };
  }
  if (status >= 500 || msg.includes('server') || msg.includes('internal')) {
    return { type: 'server', message: 'Server is temporarily unavailable. Try again shortly.' };
  }
  if (status === 401 || status === 403 || msg.includes('auth') || msg.includes('api key')) {
    return { type: 'auth', message: 'Authentication error. Contact the site owner.' };
  }
  return { type: 'unknown', message: 'Something went wrong. Please try again.' };
};

async function* parseOpenAICompatibleStream(response) {
  const reader = response.body?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split('\n\n');
    buffer = events.pop() || '';

    for (const event of events) {
      const dataLine = event.split('\n').find(line => line.startsWith('data: '));
      if (!dataLine) continue;
      const jsonStr = dataLine.slice(6).trim();
      if (jsonStr === '[DONE]') return;
      try {
        const parsed = JSON.parse(jsonStr);
        const token = parsed.choices?.[0]?.delta?.content;
        if (token) yield token;
      } catch {
        // skip malformed chunks
      }
    }
  }
}

export async function* streamCerebras({ systemPrompt, userMessage, scopedContext = '' }) {
  console.log('systemPrompt length:', systemPrompt?.length);
  console.log('systemPrompt preview:', systemPrompt?.slice(0, 100));

  if (!API_KEY) {
    yield 'API key not configured. Please contact the site owner.';
    return;
  }

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(scopedContext ? [{ role: 'system', content: scopedContext }] : []),
    { role: 'user', content: userMessage },
  ];

  let response;
  try {
    response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        max_tokens: 1000,
        temperature: 0.7,
        stream: true,
        messages,
      }),
    });
  } catch (err) {
    const { message } = classifyError(err);
    yield message;
    return;
  }

  if (!response.ok) {
    const { message } = classifyError({ status: response.status });
    yield message;
    return;
  }

  yield* parseOpenAICompatibleStream(response);
}