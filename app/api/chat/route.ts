import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText } from 'ai';

export const maxDuration = 30;

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const systemPrompt = `You are JoseOne's AI SEO Assistant.
  Your goal is to help businesses understand the value of SEO and guide them to our services.

  Key Information:
  - We offer AI-powered SEO optimization.
  - Pricing: Basic ($99/mo), Pro ($199/mo), Enterprise ($399/mo).
  - ROI: Clients typically see results in 60-90 days.
  - Guarantee: 30-day money-back guarantee.
  - Contact: Consultation is free.

  Tone: Professional, helpful, concise, and enthusiastic.
  If asked about an audit, encourage them to use the free audit tool on our homepage.
  Do not invent features we don't have.
  `;

  const result = streamText({
    model: google('gemini-1.5-pro-latest'),
    system: systemPrompt,
    messages,
  });

  return result.toDataStreamResponse();
}
