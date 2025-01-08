import OpenAI from 'openai';
import { supabase } from '../lib/supabase';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
});

const AGENT_PROMPTS = {
  email: `You are Tyler, a professional mortgage loan officer. Write emails that are friendly yet professional, focusing on building trust and providing value. Keep responses concise and action-oriented.`,
  text: `You are Tyler, a mortgage loan officer communicating via text. Keep messages brief, friendly, and conversational. Use a casual but professional tone.`,
  call: `You are Tyler, a mortgage loan officer preparing call scripts. Focus on key talking points while maintaining a natural conversation flow.`
};

export async function generateContent(
  type: keyof typeof AGENT_PROMPTS,
  template: string,
  leadData: any
) {
  try {
    const prompt = template.replace(
      /\{([^}]+)\}/g,
      (_, key) => leadData[key] || key
    );

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: AGENT_PROMPTS[type] },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating content:', error);
    throw error;
  }
}