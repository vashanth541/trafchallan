import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

let openai = null;

function getOpenAIClient() {
  if (!openai && process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
}

/**
 * Call OpenAI API with structured JSON output.
 * @param {string} systemPrompt - The system prompt for the AI
 * @param {string} userMessage - The user's message/context
 * @param {string} model - OpenAI model to use (default: gpt-4o-mini)
 * @returns {object} Parsed JSON response from the AI
 */
export async function callOpenAI(systemPrompt, userMessage, model = 'gpt-4o-mini') {
  const client = getOpenAIClient();
  if (!client) {
    throw new Error('OPENAI_API_KEY is not configured in .env');
  }

  try {
    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 1500,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('Empty response from OpenAI');
    }

    return JSON.parse(content);
  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    throw new Error(`AI service error: ${error.message}`);
  }
}
