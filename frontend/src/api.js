const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const USER_KEY = "bh_user";

async function post(path, body) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Сервер не отвечает. Проверь, что backend запущен.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = Array.isArray(data.detail) ? "Проверь поля: имя от 2 букв, пароль от 8 символов" : data.detail;
    throw new Error(detail || "Ошибка запроса");
  }
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user;
}

export const register = (form) => post("/register", form);
export const login = (form) => post("/login", form);
export const getUser = () => JSON.parse(localStorage.getItem(USER_KEY) ?? "null");
export const logout = () => localStorage.removeItem(USER_KEY);
