import OpenAI from 'openai';
import fetch from 'node-fetch';

const provider = process.env.LLM_PROVIDER || 'openai';

export async function chatWithLLM({ systemPrompt, messages }) {
  if (provider === 'mock') {
    // For local dev without hitting an API
    const lastUser = messages.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
    return `🤖 (mock) ${lastUser.split('').reverse().join('')}`;
  }

  if (provider === 'openrouter') {
    const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ]
      })
    });
    const data = await resp.json();
    return data?.choices?.[0]?.message?.content?.trim() || 'Sorry, I had trouble responding.';
  }

  // default: openai-compatible
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages
    ]
  });
  return completion.choices?.[0]?.message?.content?.trim() || 'Sorry, I had trouble responding.';
}
