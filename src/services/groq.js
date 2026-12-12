const API_KEY = 'server-side';

const GROQ_API_URL = '/api/chat';

const classifyError = (error) => {
  const msg = error?.message?.toLowerCase() || '';
  const status = error?.status || error?.statusCode || 0;

  if ((typeof navigator !== 'undefined' && !navigator.onLine) || msg.includes('network') || msg.includes('fetch') || msg.includes('failed to fetch')) {
    return { type: 'network', message: 'Connection lost. Check your internet and try again.' };
  }
  if (status === 429 || msg.includes('rate limit') || msg.includes('too many')) {
    return { type: 'rate_limit', message: 'lagi overload nih, coba lagi bentar ya 😄' };
  }
  if (status >= 500 || msg.includes('server') || msg.includes('internal')) {
    return { type: 'server', message: 'server lagi ada gangguan, coba beberapa saat lagi.' };
  }
  if (status === 401 || status === 403 || msg.includes('auth') || msg.includes('api key')) {
    return { type: 'auth', message: 'ada masalah autentikasi, hubungi pemilik site ya.' };
  }
  return { type: 'unknown', message: 'ada yang error nih, coba lagi ya.' };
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

export async function* streamGroq({ systemPrompt, userMessage, scopedContext = '', conversationHistory = [] }) {

    // API key handled server-side via /api/chat proxy

    const messages = [
    { role: 'system', content: systemPrompt },
    ...(scopedContext ? [{ role: 'system', content: scopedContext }] : []),
    ...conversationHistory,
    { role: 'user', content: userMessage },
  ];

  let response;
  try {
    response = await fetch(GROQ_API_URL, {
      method: 'POST',
            headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        max_tokens: 1000,
        temperature: 0.3,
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