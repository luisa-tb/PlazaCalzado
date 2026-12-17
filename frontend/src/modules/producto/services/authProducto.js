import { getToken } from "../../usuario/services/authService";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

function encabezados() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

function cuerpoProducto(producto) {
  return {
    nombre: producto.nombre,
    descripcion: producto.descripcion,
    precio: Number(producto.precio),
    idCategoria: Number(producto.idCategoria),
    idMarca: Number(producto.idMarca),
    imagenes: producto.imagenes,
    tallas: producto.tallas,
  };
}

async function leerRespuesta(response, mensajePorDefecto) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        data.mensaje || "No tienes permiso para realizar esta accion.",
      );
    }
    if (response.status === 409) {
      throw new Error("Ya existe un producto con ese nombre y esa marca.");
    }
    throw new Error(data.mensaje || data.message || mensajePorDefecto);
  }

  return data;
}

export async function publicarProducto(producto) {
  const response = await fetch(`${API_URL}/productos/producto`, {
    method: "POST",
    headers: encabezados(),
    body: JSON.stringify(cuerpoProducto(producto)),
  });

  return leerRespuesta(response, "No se pudo publicar el producto.");
}

export async function listarProductos() {
  const response = await fetch(`${API_URL}/productos`, {
    method: "GET",
    headers: encabezados(),
  });

  const data = await leerRespuesta(
    response,
    "No se pudieron cargar los productos.",
  );
  return data.productos ?? [];
}

export async function listarproductospublicados() {
  const response = await fetch(`${API_URL}/productos/publicados`, {
    method: "GET",
    headers: encabezados(),
  });
  const data = await leerRespuesta(
    response,
    "No se pudieron cargar los productos.",
  );
  return Array.isArray(data) ? data : (data.productos ?? []);
}

export async function buscarProductosPublicados({
  nombre,
  idCategoria,
  marcas,
} = {}) {
  const params = new URLSearchParams();

  if (typeof nombre === "string" && nombre.trim() !== "") {
    params.set("nombre", nombre.trim());
  }

  if (idCategoria !== undefined && idCategoria !== null && idCategoria !== "") {
    params.set("idCategoria", String(idCategoria));
  }

  const listaMarcas = (Array.isArray(marcas) ? marcas : [marcas]).filter(
    (id) => id !== undefined && id !== null && id !== "",
  );

  for (const idMarca of listaMarcas) {
    params.append("marcas", String(idMarca));
  }

  const queryString = params.toString();
  const url = queryString
    ? `${API_URL}/productos/publicados/buscar?${queryString}`
    : `${API_URL}/productos/publicados/buscar`;

  const response = await fetch(url, {
    method: "GET",
    headers: encabezados(),
  });

  const data = await leerRespuesta(
    response,
    "No se pudieron buscar los productos.",
  );
  return Array.isArray(data) ? data : (data.productos ?? []);
}

export async function obtenerProducto(idProducto) {
  const response = await fetch(`${API_URL}/productos/producto/${idProducto}`, {
    method: "GET",
    headers: encabezados(),
  });

  const data = await leerRespuesta(response, "No se pudo cargar el producto.");
  return data.producto;
}

export async function editarProducto(idProducto, producto) {
  const response = await fetch(`${API_URL}/productos/producto/${idProducto}`, {
    method: "PUT",
    headers: encabezados(),
    body: JSON.stringify(cuerpoProducto(producto)),
  });

  return leerRespuesta(response, "No se pudo actualizar el producto.");
}

export async function eliminarProducto(idProducto) {
  const response = await fetch(`${API_URL}/productos/producto/${idProducto}`, {
    method: "DELETE",
    headers: encabezados(),
  });

  return leerRespuesta(response, "No se pudo eliminar el producto.");
}
