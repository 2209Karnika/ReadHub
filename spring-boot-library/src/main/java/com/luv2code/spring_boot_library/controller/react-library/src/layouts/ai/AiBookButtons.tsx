import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { aiService } from "../../services/aiService";

export const AiBookButtons = ({ bookId }: { bookId?: number }) => {
  const { isAuthenticated } = useAuth();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  if (!isAuthenticated || !bookId) return null;

  const run = (call: (id: number) => Promise<string>) => {
    setLoading(true);
    call(bookId)
      .then(setText)
      .catch(() => setText("Something went wrong."))
      .finally(() => setLoading(false));
  };

  return (
    <div className="mb-3">
      <button className="btn btn-outline-primary me-2 mb-2" disabled={loading} onClick={() => run(aiService.summary)}>AI Summary</button>
      <button className="btn btn-outline-primary mb-2" disabled={loading} onClick={() => run(aiService.reviews)}>AI Review Summary</button>
      {loading && <p>Thinking...</p>}
      {!loading && text && <div className="alert alert-info" style={{ whiteSpace: "pre-wrap" }}>{text}</div>}
    </div>
  );
};
