import AppError from "../../shared/errors/apperrors.js";
import * as productoService from "./producto.service.js";

function idNumerico(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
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
  obtenerProducto,
  editarProducto,
  eliminarProducto,
};
