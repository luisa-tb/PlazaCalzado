import pool from "../../shared/config/database.js";

export async function existeCategoria(idCategoria) {
  const [filas] = await pool.execute(
    "SELECT 1 FROM Categoria WHERE idCategoria = ? LIMIT 1",
    [idCategoria],
  );
  return filas.length > 0;
}

export async function existeMarca(idMarca) {
  const [filas] = await pool.execute(
    "SELECT 1 FROM Marca WHERE idMarca = ? LIMIT 1",
    [idMarca],
  );
  return filas.length > 0;
}

export async function existeTalla(idTalla) {
  const [filas] = await pool.execute(
    "SELECT 1 FROM Talla WHERE idTalla = ? LIMIT 1",
    [idTalla],
  );
  return filas.length > 0;
}

export async function existePorNombreYMarca(nombre, idMarca, idExcluido = null) {
  if (idExcluido) {
    const [filas] = await pool.execute(
      "SELECT 1 FROM Producto WHERE nombre = ? AND idMarca = ? AND idProducto <> ? LIMIT 1",
      [nombre, idMarca, idExcluido],
    );
    return filas.length > 0;
  }

  const [filas] = await pool.execute(
    "SELECT 1 FROM Producto WHERE nombre = ? AND idMarca = ? LIMIT 1",
    [nombre, idMarca],
  );
  return filas.length > 0;
}

export async function listarProductos() {
  const [filas] = await pool.execute(
    `SELECT
       p.idProducto,
       p.nombre,
       p.descripcion,
       p.precio,
       p.estado,
       p.idCategoria,
       p.idMarca,
       c.nombre AS categoria,
       m.nombre AS marca,
       (
         SELECT i.urlImagen
         FROM Imagen i
         WHERE i.idProducto = p.idProducto
         ORDER BY i.idImagen ASC
         LIMIT 1
       ) AS imagen
     FROM Producto p
     LEFT JOIN Categoria c ON c.idCategoria = p.idCategoria
     LEFT JOIN Marca m ON m.idMarca = p.idMarca
     WHERE p.estado = 'publicado'
     ORDER BY p.idProducto DESC`,
  );
  return filas;
}

export async function listarProductosPublicados() {
  const [filas] = await pool.execute(
    `SELECT
       p.idProducto,
       p.nombre,
       p.descripcion,
       p.precio,
       i.urlImagen AS imagen,
       t.numerodetalla AS talla,
       pt.stock
     FROM Producto p
     LEFT JOIN Imagen i ON i.idProducto = p.idProducto
     INNER JOIN ProductoTalla pt ON pt.idProducto = p.idProducto
     INNER JOIN Talla t ON t.idTalla = pt.idTalla
     WHERE p.estado = 'publicado'
       AND pt.stock > 0
     ORDER BY p.idProducto DESC, i.idImagen ASC, t.numerodetalla ASC`,
  );
  return filas;
}

export async function buscarProductosPublicados({
  nombre,
  idCategoria,
  marcas,
} = {}) {
  const condiciones = ["estado = 'publicado'"];
  const parametros = [];

  if (typeof nombre === "string" && nombre.trim() !== "") {
    condiciones.push("nombre LIKE ?");
    parametros.push(`%${nombre.trim()}%`);
  }

  if (idCategoria !== undefined && idCategoria !== null && idCategoria !== "") {
    condiciones.push("idCategoria = ?");
    parametros.push(idCategoria);
  }

  const listaMarcas = (Array.isArray(marcas) ? marcas : [marcas]).filter(
    (id) => id !== undefined && id !== null && id !== "",
  );

  if (listaMarcas.length > 0) {
    const placeholders = listaMarcas.map(() => "?").join(", ");
    condiciones.push(`idMarca IN (${placeholders})`);
    parametros.push(...listaMarcas);
  }

  const [filas] = await pool.execute(
    `SELECT
       idProducto,
       nombre,
       idCategoria,
       idMarca
     FROM Producto
     WHERE ${condiciones.join(" AND ")}
     ORDER BY idProducto DESC`,
    parametros,
  );
  return filas;
}

export async function obtenerPorId(idProducto) {
  const [productos] = await pool.execute(
    `SELECT
       p.idProducto,
       p.nombre,
       p.descripcion,
       p.precio,
       p.estado,
       p.idCategoria,
       p.idMarca,
       c.nombre AS categoria,
       m.nombre AS marca
     FROM Producto p
     LEFT JOIN Categoria c ON c.idCategoria = p.idCategoria
     LEFT JOIN Marca m ON m.idMarca = p.idMarca
     WHERE p.idProducto = ?
     LIMIT 1`,
    [idProducto],
  );

  if (productos.length === 0) {
    return null;
  }

  const [imagenes] = await pool.execute(
    "SELECT urlImagen FROM Imagen WHERE idProducto = ? ORDER BY idImagen ASC",
    [idProducto],
  );
  const [tallas] = await pool.execute(
    `SELECT pt.idTalla, t.numerodetalla AS talla, pt.stock
     FROM ProductoTalla pt
     INNER JOIN Talla t ON t.idTalla = pt.idTalla
     WHERE pt.idProducto = ?
     ORDER BY t.numerodetalla ASC`,
    [idProducto],
  );

  return {
    ...productos[0],
    imagenes: imagenes.map(({ urlImagen }) => urlImagen),
    tallas,
  };
}

export async function crearProducto({
  nombre,
  descripcion,
  precio,
  estado,
  idCategoria,
  idMarca,
  imagenes,
  tallas,
}) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [resultado] = await connection.execute(
      `INSERT INTO Producto (nombre, descripcion, precio, estado, idCategoria, idMarca)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, descripcion, precio, estado, idCategoria, idMarca],
    );
    const idProducto = resultado.insertId;

    for (const urlImagen of imagenes) {
      await connection.execute(
        "INSERT INTO Imagen (urlImagen, idProducto) VALUES (?, ?)",
        [urlImagen, idProducto],
      );
    }

    for (const { idTalla, stock } of tallas) {
      await connection.execute(
        "INSERT INTO ProductoTalla (idProducto, idTalla, stock) VALUES (?, ?, ?)",
        [idProducto, idTalla, stock],
      );
    }

    await connection.commit();
    return idProducto;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function actualizarProducto(
  idProducto,
  { nombre, descripcion, precio, estado, idCategoria, idMarca, imagenes, tallas },
) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [resultado] = await connection.execute(
      `UPDATE Producto
       SET nombre = ?, descripcion = ?, precio = ?, estado = ?, idCategoria = ?, idMarca = ?
       WHERE idProducto = ?`,
      [nombre, descripcion, precio, estado, idCategoria, idMarca, idProducto],
    );

    if (resultado.affectedRows === 0) {
      await connection.rollback();
      return false;
    }

    await connection.execute("DELETE FROM Imagen WHERE idProducto = ?", [
      idProducto,
    ]);
    await connection.execute("DELETE FROM ProductoTalla WHERE idProducto = ?", [
      idProducto,
    ]);

    for (const urlImagen of imagenes) {
      await connection.execute(
        "INSERT INTO Imagen (urlImagen, idProducto) VALUES (?, ?)",
        [urlImagen, idProducto],
      );
    }

    for (const { idTalla, stock } of tallas) {
      await connection.execute(
        "INSERT INTO ProductoTalla (idProducto, idTalla, stock) VALUES (?, ?, ?)",
        [idProducto, idTalla, stock],
      );
    }

    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function eliminarProducto(idProducto) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.execute("DELETE FROM Imagen WHERE idProducto = ?", [
      idProducto,
    ]);
    await connection.execute("DELETE FROM ProductoTalla WHERE idProducto = ?", [
      idProducto,
    ]);
    const [resultado] = await connection.execute(
      "DELETE FROM Producto WHERE idProducto = ?",
      [idProducto],
    );

    await connection.commit();
    return resultado.affectedRows > 0;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
