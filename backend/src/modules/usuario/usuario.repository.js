import pool from "../../shared/config/database.js";

export async function crearAdministrador(datos) {
  const sql = `
        INSERT INTO Usuario (
            nombre,
            apellido,
            email,
            contrasena,
            rol
        )
        VALUES (?, ?, ?, ?, ?)
    `;

  const valores = [
    datos.nombre,
    datos.apellido,
    datos.email,
    datos.contrasena,
    datos.rol,
  ];

  const [resultado] = await pool.query(sql, valores);

  return resultado;
}

export async function buscarPorEmail(email) {
  const [filas] = await pool.execute(
    `SELECT idUsuario, email, contrasena, rol
       FROM Usuario
      WHERE email = ?
      LIMIT 1`,
    [email],
  );

  return filas[0] ?? null;
}

export default {
  crearAdministrador,
  buscarPorEmail,
};
