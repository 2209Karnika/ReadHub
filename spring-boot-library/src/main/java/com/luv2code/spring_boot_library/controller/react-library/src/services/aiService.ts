import { fetchWithAuth } from "./fetchWithAuth";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function answer(path: string, options: RequestInit = {}): Promise<string> {
  const response = await fetchWithAuth(`${BASE_URL}/ai${path}`, options);
  if (!response.ok) throw new Error("AI request failed");
  return (await response.json()).answer;
}

export const aiService = {
  chat: (question: string) =>
    answer("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    }),
  summary: (id: number) => answer(`/summary/${id}`),
  reviews: (id: number) => answer(`/reviews/${id}`),
};
