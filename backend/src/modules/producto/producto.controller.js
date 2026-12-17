import AppError from "../../shared/errors/apperrors.js";
import * as productoService from "./producto.service.js";

function idNumerico(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function normalizarQueryOpcional(valor) {
  if (valor === undefined || valor === null || valor === "") {
    return null;
  }
  return valor;
}

function extraerMarcasQuery(query = {}) {
  const rawMarcas =
    query.marcas !== undefined
      ? query.marcas
      : query.idMarca !== undefined
        ? query.idMarca
        : query.marca;

  const valor = normalizarQueryOpcional(rawMarcas);
  if (valor === null) {
    return null;
  }

  if (typeof valor === "string" && valor.includes(",")) {
    return valor.split(",");
  }

  return valor;
}

async function publicarProducto(req, res, next) {
  try {
    const idProducto = await productoService.publicarProducto(req.body);

    return res.status(201).json({
      mensaje: "Producto publicado con éxito",
      idProducto,
    });
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    console.error(error);
    return next(new AppError("Error al publicar el producto", 500));
  }
}

async function listarProductos(req, res, next) {
  try {
    const productos = await productoService.listarProductos();
    return res.status(200).json({ productos });
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    console.error(error);
    return next(new AppError("Error al listar los productos", 500));
  }
}

async function listarProductosPublicados(req, res, next) {
  try {
    const productos = await productoService.listarProductosPublicados();
    return res.status(200).json(productos);
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    console.error(error);
    return next(new AppError("Error al listar los productos publicados", 500));
  }
}

async function buscarProductosPublicados(req, res, next) {
  try {
    const query = req.query ?? {};
    const nombre = normalizarQueryOpcional(query.nombre);
    const idCategoria = normalizarQueryOpcional(
      query.idCategoria !== undefined ? query.idCategoria : query.categoria,
    );
    const marcas = extraerMarcasQuery(query);

    const productos = await productoService.buscarProductosPublicados({
      nombre,
      idCategoria,
      marcas,
    });

    return res.status(200).json(productos);
  } catch (error) {
    return next(error);
  }
}

async function obtenerProducto(req, res, next) {
  try {
    const idProducto = idNumerico(req.params.idProducto);
    if (!idProducto) {
      throw new AppError("Producto no válido", 400);
    }

    const producto = await productoService.obtenerProducto(idProducto);
    return res.status(200).json({ producto });
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    console.error(error);
    return next(new AppError("Error al obtener el producto", 500));
  }
}

async function editarProducto(req, res, next) {
  try {
    const idProducto = idNumerico(req.params.idProducto);
    if (!idProducto) {
      throw new AppError("Producto no válido", 400);
    }

    await productoService.editarProducto(idProducto, req.body);
    return res.status(200).json({
      mensaje: "Producto actualizado con éxito",
      idProducto,
    });
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    console.error(error);
    return next(new AppError("Error al editar el producto", 500));
  }
}

async function eliminarProducto(req, res, next) {
  try {
    const idProducto = idNumerico(req.params.idProducto);
    if (!idProducto) {
      throw new AppError("Producto no válido", 400);
    }

    await productoService.eliminarProducto(idProducto);
    return res.status(200).json({
      mensaje: "Producto eliminado con éxito",
    });
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    console.error(error);
    return next(new AppError("Error al eliminar el producto", 500));
  }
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
