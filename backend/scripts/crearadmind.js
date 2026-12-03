import bcrypt from "bcrypt";
import dotenv from "dotenv";
import pool from "../src/shared/config/database.js";
import { crearAdministrador } from "../src/modules/usuario/usuario.repository.js";

dotenv.config();

async function crearAdmin() {
  try {
    const nombre = process.env.ADMIN_NOMBRE?.trim();
    const apellido = process.env.ADMIN_APELLIDO?.trim();
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const contrasena = process.env.ADMIN_PASSWORD;

    if (!nombre || !apellido || !email || !contrasena) {
      throw new Error("Todos los campos son obligatorios");
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
      throw new Error("El formato del email no es válido");
    }
    if (Buffer.byteLength(contrasena, "utf8") > 72) {
      throw new Error("La contraseña supera el límite permitido por bcrypt");
    }

    // 5. Generar el hash de la contraseña
    const hash = await bcrypt.hash(contrasena, 12);

    const datos = {
      nombre,
      apellido,
      email,
      contrasena: hash,
      rol: "administrador",
    };

    // 7. Llamar al Repository
    const resultado = await crearAdministrador(datos);

    console.log("Administrador creado correctamente");
    console.log("ID:", resultado.insertId);
  } catch (error) {
    // 8. Manejar email duplicado
    if (error.code === "ER_DUP_ENTRY") {
      console.error("El email ya se encuentra registrado");
    } else {
      console.error("Error al crear el administrador:", error.message);
    }

    process.exitCode = 1;
  } finally {
    // 9. Cerrar las conexiones
    await pool.end();
    console.log("Pool de conexiones cerrado");
  }
}

crearAdmin();
