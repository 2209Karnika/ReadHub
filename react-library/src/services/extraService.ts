import type { BookModel } from "../models/BookModel";
import { fetchWithAuth } from "./fetchWithAuth";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export interface Stats {
  activeLoans: number;
  totalIssued: number;
  popular: { title: string; count: number }[];
}

async function request(path: string, method = "GET") {
  const response = await fetchWithAuth(`${BASE_URL}${path}`, { method });
  if (!response.ok) throw new Error("Request failed");
  return response;
}

export const extraService = {
  wishlist: async (): Promise<BookModel[]> => (await request("/wishlist")).json(),
  add: (id: number) => request(`/wishlist/${id}`, "PUT"),
  remove: (id: number) => request(`/wishlist/${id}`, "DELETE"),
  stats: async (): Promise<Stats> => (await request("/admin/stats")).json(),
};
