import axios from "axios";
import type { AuthResponse, LoginInput, RegisterInput } from "../auth.types";

const api = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || "http://localhost:3000",
  withCredentials: true,
});

export async function register({ username, email, password }: RegisterInput) {
  const response = await api.post<AuthResponse>("/api/auth/register", {
    username,
    email,
    password,
  });
  return response.data;
}

export async function login({ email, password }: LoginInput) {
  const response = await api.post<AuthResponse>("/api/auth/login", {
    email,
    password,
  });
  return response.data;
}

export async function logout() {
  const response = await api.get<{ message: string }>("/api/auth/logout");
  return response.data;
}

export async function getMe() {
  const response = await api.get<AuthResponse>("/api/auth/get-me");
  return response.data;
}
