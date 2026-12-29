import { useState } from "react";
import { aiService } from "../../services/aiService";

export const AiLibrarian = () => {
  const [messages, setMessages] = useState<{ mine: boolean; text: string }[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const send = () => {
    const q = question.trim();
    if (!q || loading) return;
    setMessages((old) => [...old, { mine: true, text: q }]);
    setQuestion("");
    setLoading(true);
    aiService.chat(q)
      .catch(() => "Something went wrong.")
      .then((text) => setMessages((old) => [...old, { mine: false, text }]))
      .finally(() => setLoading(false));
  };

  return (
    <div className="container mt-4 mb-5" style={{ maxWidth: 700 }}>
      <h3>AI Librarian</h3>
      <p className="text-muted">Ask for a book, for example: "I want to learn Java".</p>
      {messages.map((m, i) => (
        <div key={i} className={`alert ${m.mine ? "alert-success ms-5" : "alert-secondary me-5"}`} style={{ whiteSpace: "pre-wrap" }}>
          {m.text}
        </div>
      ))}
      {loading && <p>Thinking...</p>}
      <div className="input-group">
        <input className="form-control" maxLength={500} value={question} placeholder="Type your question"
          onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
        <button className="btn btn-primary" onClick={send} disabled={loading}>Send</button>
      </div>
    </div>
  );
};
