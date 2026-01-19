export const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function apiGet(url) {
  const res = await fetch(`${API_BASE_URL}${url}`);
  return res.json();
}
