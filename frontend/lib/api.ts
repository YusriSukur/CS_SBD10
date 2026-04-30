const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

function getHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function login(data: any) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  const token = result.payload?.token || result.token;
  if (token) {
    localStorage.setItem("token", token);
  }
  return result;
}

export async function register(data: any) {
  const res = await fetch(`${BASE_URL}/user/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function getProducts() {
  const res = await fetch(`${BASE_URL}/items`, {
    headers: getHeaders(),
  });
  const data = await res.json();
  return data.payload || data; // Backend seems to wrap data in payload
}

export function logout() {
  localStorage.removeItem("token");
}

export function getToken() {
  return typeof window !== "undefined" ? localStorage.getItem("token") : null;
}