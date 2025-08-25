import fetch from 'node-fetch';

type Input = {
  uid: string;
  recentWorkouts: any[];
  recentMeals: any[];
  recentSleep: any[];
  goal: 'fat_loss' | 'strength' | 'endurance';
};

type Output = { text: string; keywords: string[] };

const DEFAULT_MODEL = process.env.OPENROUTER_MODEL || 'mistral/mistral-7b-instruct';
const API_KEY = process.env.OPENROUTER_API_KEY || '';

function buildPrompt(input: Input) {
  return `You are FitMind AI coach. Return STRICT JSON only: {"text": string, "keywords": string[]}\nGuidelines: 3–5 short, actionable bullet tips; max 10 keywords.\nUser goal: ${input.goal}\nRecent workouts: ${JSON.stringify(input.recentWorkouts)}\nRecent meals: ${JSON.stringify(input.recentMeals)}\nRecent sleep: ${JSON.stringify(input.recentSleep)}\nOutput JSON only, no markdown, no extra text.`;
}

async function callOpenRouter(prompt: string) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      messages: [
        { role: 'system', content: 'You are a helpful fitness coach that returns strict JSON only.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.5
    })
  });
  if (!res.ok) throw new Error(`OpenRouter error: ${res.status}`);
  const json = await res.json();
  const content = json?.choices?.[0]?.message?.content?.trim?.();
  if (!content) throw new Error('No content');
  return content as string;
}

function parseStrictJson(text: string): Output {
  try {
    const parsed = JSON.parse(text);
    if (typeof parsed.text !== 'string' || !Array.isArray(parsed.keywords)) throw new Error('Invalid shape');
    return { text: parsed.text, keywords: parsed.keywords.map(String).slice(0, 10) };
  } catch {
    throw new Error('Invalid JSON');
  }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function postCoachAdviceImpl(input: Input): Promise<Output> {
  const prompt = buildPrompt(input);
  let attempt = 0;
  let lastError: any;
  while (attempt < 3) {
    try {
      const content = await callOpenRouter(prompt);
      return parseStrictJson(content);
    } catch (e) {
      lastError = e;
      await sleep(300 * Math.pow(2, attempt));
      attempt++;
      // Re-prompt with a stricter instruction on retry
      if (attempt < 3) {
        continue;
      }
    }
  }
  // Final attempt: ask explicitly for strict JSON
  try {
    const content = await callOpenRouter(`${prompt}\nRespond strictly as JSON with keys text and keywords (array of strings).`);
    return parseStrictJson(content);
  } catch (e) {
    throw lastError || e;
  }
}

