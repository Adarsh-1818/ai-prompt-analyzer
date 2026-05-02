import OpenAI from "openai";

export const analyzePrompt = async (prompt) => {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
You are a prompt evaluation expert.

Return ONLY valid JSON:
{
  "score": number (0-10),
  "feedback": string[],
  "improvedPrompt": string
}
        `,
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
  });

  try {
    return JSON.parse(response.choices[0].message.content);
  } catch {
    return {
      score: 5,
      feedback: ["Unable to parse AI response"],
      improvedPrompt: prompt,
    };
  }
};