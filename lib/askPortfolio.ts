export type AskResponse = {
  answer: string;
  sources: string[];
};

const BACKEND_URL =
  process.env.NEXT_PUBLIC_RAG_API_URL || "http://localhost:8000";

export async function askPortfolio(question: string): Promise<AskResponse> {
  const res = await fetch(`${BACKEND_URL}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`RAG request failed: ${res.status} ${errText}`);
  }

  return res.json();
}
