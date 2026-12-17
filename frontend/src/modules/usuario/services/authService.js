const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
const TOKEN_KEY = "token";
const USUARIO_KEY = "usuario";

export const RUTAS_POR_ROL = Object.freeze({
  administrador: "/panel",
  cliente: "/cliente",
});

export function obtenerRutaPorRol(rol) {
  return RUTAS_POR_ROL[rol] || "/";
}

export async function login(email, contrasena) {
  const response = await fetch(`${API_URL}/usuarios/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, contrasena }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.mensaje || data.message || "No se pudo iniciar sesión",
    );
  }

  localStorage.setItem(TOKEN_KEY, data.token);
  if (data.usuario) {
    localStorage.setItem(USUARIO_KEY, JSON.stringify(data.usuario));
  }

  return data.usuario;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUsuario() {
  const raw = localStorage.getItem(USUARIO_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USUARIO_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export async function verificarAcceso() {
  const token = getToken();
  if (!token) {
    throw new Error("Token de autenticación requerido");
  }

  const response = await fetch(`${API_URL}/usuarios/acceso`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.mensaje || data.message || "Acceso no autorizado");
  }

  if (data.usuario) {
    localStorage.setItem(USUARIO_KEY, JSON.stringify(data.usuario));
  }

  return data.usuario;
}

// Function register

export async function register({
  nombre,
  apellido,
  email,
  password,
  contrasena,
}) {
  const response = await fetch(`${API_URL}/usuarios/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre,
      apellido,
      email,
      password: password ?? contrasena,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.mensaje || data.message || "No se pudo completar el registro",
    );
  }

  return data;
}
