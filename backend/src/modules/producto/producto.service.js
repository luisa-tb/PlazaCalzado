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

async function listarProductosPublicados() {
  const filas = await productoRepository.listarProductosPublicados();

  if (!filas || filas.length === 0) {
    return [];
  }

  const productosMap = new Map();

  for (const fila of filas) {
    if (productosMap.has(fila.idProducto)) {
      const productoExistente = productosMap.get(fila.idProducto);
      const tallaYaAgregada = productoExistente.tallas.some(
        (item) => item.talla === fila.talla,
      );

      if (!tallaYaAgregada) {
        productoExistente.tallas.push({
          talla: fila.talla,
          stock: fila.stock,
        });
      }
    } else {
      productosMap.set(fila.idProducto, {
        idProducto: fila.idProducto,
        nombre: fila.nombre,
        descripcion: fila.descripcion,
        precio: fila.precio,
        imagen: fila.imagen,
        tallas: [
          {
            talla: fila.talla,
            stock: fila.stock,
          },
        ],
      });
    }
  }

  return Array.from(productosMap.values());
}

const MAX_LONGITUD_NOMBRE_BUSQUEDA = 100;

function normalizarNombreBusqueda(nombre) {
  if (nombre === undefined || nombre === null) {
    return null;
  }

  if (typeof nombre !== "string") {
    throw new AppError("El nombre de búsqueda debe ser un texto válido", 400);
  }

  const nombreNormalizado = nombre.trim().toLowerCase();
  if (!nombreNormalizado) {
    return null;
  }

  if (nombreNormalizado.length > MAX_LONGITUD_NOMBRE_BUSQUEDA) {
    throw new AppError(
      "El nombre de búsqueda no puede superar los 100 caracteres",
      400,
    );
  }

  return nombreNormalizado;
}

function parsearIdPositivo(valor, mensajeError) {
  if (typeof valor === "number") {
    if (Number.isInteger(valor) && valor > 0) {
      return valor;
    }
    throw new AppError(mensajeError, 400);
  }

  if (typeof valor === "string") {
    const limpio = valor.trim();
    if (/^\d+$/.test(limpio)) {
      const id = Number(limpio);
      if (Number.isSafeInteger(id) && id > 0) {
        return id;
      }
    }
  }

  throw new AppError(mensajeError, 400);
}

function normalizarIdCategoria(idCategoria) {
  if (idCategoria === undefined || idCategoria === null) {
    return null;
  }

  return parsearIdPositivo(
    idCategoria,
    "El identificador de categoría no es válido",
  );
}

function normalizarMarcas(marcas) {
  if (marcas === undefined || marcas === null) {
    return [];
  }

  const lista = Array.isArray(marcas) ? marcas : [marcas];
  if (lista.length === 0) {
    return [];
  }

  const idsValidos = lista.map((id) =>
    parsearIdPositivo(id, "El identificador de marca no es válido"),
  );

  return [...new Set(idsValidos)];
}

async function buscarProductosPublicados(criterios = {}) {
  const {
    nombre,
    idCategoria,
    categoria,
    marcas,
    idMarca,
    marca,
  } = criterios && typeof criterios === "object" ? criterios : {};

  const categoriaEntrada = idCategoria !== undefined ? idCategoria : categoria;
  const marcasEntrada =
    marcas !== undefined
      ? marcas
      : idMarca !== undefined
        ? idMarca
        : marca;

  const nombreNormalizado = normalizarNombreBusqueda(nombre);
  const idCategoriaValido = normalizarIdCategoria(categoriaEntrada);
  const marcasValidas = normalizarMarcas(marcasEntrada);

  const validaciones = [];

  if (idCategoriaValido !== null) {
    validaciones.push(
      productoRepository.existeCategoria(idCategoriaValido).then((existe) => {
        if (!existe) {
          throw new AppError("La categoría especificada no existe", 404);
        }
      }),
    );
  }

  for (const idMarcaValido of marcasValidas) {
    validaciones.push(
      productoRepository.existeMarca(idMarcaValido).then((existe) => {
        if (!existe) {
          throw new AppError("La marca especificada no existe", 404);
        }
      }),
    );
  }

  if (validaciones.length > 0) {
    await Promise.all(validaciones);
  }

  const filtrosActivos = {};
  if (nombreNormalizado !== null) {
    filtrosActivos.nombre = nombreNormalizado;
  }
  if (idCategoriaValido !== null) {
    filtrosActivos.idCategoria = idCategoriaValido;
  }
  if (marcasValidas.length > 0) {
    filtrosActivos.marcas = marcasValidas;
  }

  const productos =
    await productoRepository.buscarProductosPublicados(filtrosActivos);

  return Array.isArray(productos) ? productos : [];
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
  listarProductosPublicados,
  buscarProductosPublicados,
  obtenerProducto,
  editarProducto,
  eliminarProducto,
};
