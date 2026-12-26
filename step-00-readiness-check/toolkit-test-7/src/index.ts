// Local-only Worker for toolkit test 7: asks a Workers AI model to categorize one bank line.
const MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";
const CATEGORIES = ["Fuel", "Salary", "Rent", "Utilities", "Bank Fees", "Supplies", "Sales", "Other"];

interface Env {
  AI: Ai;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { line } = (await request.json()) as { line: string };
    const result = (await env.AI.run(MODEL, {
      messages: [
        {
          role: "system",
          content: `Categorize the bank line. Answer with exactly one of: ${CATEGORIES.join(", ")}. Answer with the category only.`,
        },
        { role: "user", content: line },
      ],
      max_tokens: 10,
      temperature: 0,
    })) as {
      response?: string;
      choices?: { message: { content: string } }[];
      usage?: { prompt_tokens: number; completion_tokens: number };
    };
    // Some models answer in "response", others in OpenAI-style "choices".
    const answer = result.response ?? result.choices?.[0]?.message?.content ?? "";
    return Response.json({ model: MODEL, answer: answer.trim(), usage: result.usage ?? null });
  },
};
