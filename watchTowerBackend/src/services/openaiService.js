import OpenAI from 'openai';
import { env } from '../config/env.js';
import { heuristicAnalyze, normalizeAiResult } from './scoringService.js';

const systemPrompt = `You are WatchTower, a fraud and scam detection analyst.
Return only valid JSON with these fields:
riskScore number 0-100, verdict one of Low Risk/Suspicious/High Risk/Critical, category string,
signals string array, explanation string, suggestions string array.
Be practical, specific, and avoid claiming certainty beyond the provided content.`;

export const analyzeWithAi = async ({ type, content }) => {
  const fallback = heuristicAnalyze({ type, content });

  if (!env.openAiApiKey) {
    return fallback;
  }

  const client = new OpenAI({ apiKey: env.openAiApiKey });

  try {
    const response = await client.chat.completions.create({
      model: env.openAiModel,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: JSON.stringify({
            task: 'Analyze this content for fraud, scam, phishing, or fake job risk.',
            type,
            content
          })
        }
      ]
    });

    const raw = response.choices?.[0]?.message?.content || '{}';
    const parsed = JSON.parse(raw);
    return {
      ...normalizeAiResult(parsed, fallback),
      model: env.openAiModel
    };
  } catch (error) {
    console.warn('OpenAI analysis failed, using heuristic fallback:', error.message);
    return fallback;
  }
};
