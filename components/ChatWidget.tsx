import { useState } from "react";
import { askPortfolio } from "@/lib/askPortfolio";

export default function ChatWidget() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    try {
      const data = await askPortfolio(question);
      setAnswer(data.answer);
    } catch (err) {
      setAnswer("Sorry — I couldn’t reach the assistant backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about resume, projects, skills..."
        />
        <button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Ask"}
        </button>
      </form>

      {answer && <p>{answer}</p>}
    </div>
  );
}
