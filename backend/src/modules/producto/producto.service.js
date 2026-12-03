import AppError from "../../shared/errors/apperrors.js";
import Producto from "./producto.entity.js";
import * as productoRepository from "./productoRepository.js";

async function validarProducto(datos, idProducto = null) {
  const producto = new Producto(datos);

  if (!producto.tieneCamposObligatorios()) {
    throw new AppError("Por favor llenar todos los campos", 400);
  }

  if (!Number.isFinite(producto.precio)) {
    throw new AppError("El precio debe ser un número", 400);
  }

  if (!producto.tienePrecioValido()) {
    throw new AppError("El precio debe ser mayor que cero", 400);
  }

  if (!producto.tieneStocksValidos()) {
    throw new AppError(
      "El stock debe ser un número entero mayor o igual a cero",
      400,
    );
  }

  if (!producto.tieneAlMenosUnaTallaConStock()) {
    throw new AppError(
      "Debe haber al menos una talla con stock disponible",
      400,
    );
  }

  if (!producto.tieneImagenesValidas()) {
    throw new AppError("Formato de imagen no permitido", 400);
  }

  if (producto.tieneTallasRepetidas()) {
    throw new AppError("No se puede repetir una talla", 400);
  }

  const idsValidos = [
    producto.idCategoria,
    producto.idMarca,
    ...producto.tallas.map(({ idTalla }) => idTalla),
  ].every(Number.isInteger);
  if (!idsValidos) {
    throw new AppError("Categoría, marca o talla no válida", 400);
  }

  const [categoriaExiste, marcaExiste, tallasExisten] = await Promise.all([
    productoRepository.existeCategoria(producto.idCategoria),
    productoRepository.existeMarca(producto.idMarca),
    Promise.all(
      producto.tallas.map(({ idTalla }) =>
        productoRepository.existeTalla(idTalla),
      ),
    ),
  ]);
  if (!categoriaExiste || !marcaExiste || !tallasExisten.every(Boolean)) {
    throw new AppError("Categoría, marca o talla no válida", 400);
  }

  const duplicado = await productoRepository.existePorNombreYMarca(
    producto.nombre,
    producto.idMarca,
    idProducto,
  );
  if (duplicado) {
    throw new AppError("Este producto ya existe", 409);
  }

  return producto;
}

async function publicarProducto(datos) {
  const producto = await validarProducto(datos);
  return productoRepository.crearProducto(producto.aDatosRepository());
}

async function listarProductos() {
  return productoRepository.listarProductos();
}

async function obtenerProducto(idProducto) {
  const producto = await productoRepository.obtenerPorId(idProducto);
  if (!producto) {
    throw new AppError("Producto no encontrado", 404);
  }
  return producto;
}

async function editarProducto(idProducto, datos) {
  const existente = await productoRepository.obtenerPorId(idProducto);
  if (!existente) {
    throw new AppError("Producto no encontrado", 404);
  }

  const producto = await validarProducto(datos, idProducto);
  await productoRepository.actualizarProducto(
    idProducto,
    producto.aDatosRepository(),
  );
}

async function eliminarProducto(idProducto) {
  const existente = await productoRepository.obtenerPorId(idProducto);
  if (!existente) {
    throw new AppError("Producto no encontrado", 404);
  }

  await productoRepository.eliminarProducto(idProducto);
}

export {
  publicarProducto,
  listarProductos,
  obtenerProducto,
  editarProducto,
  eliminarProducto,
};
