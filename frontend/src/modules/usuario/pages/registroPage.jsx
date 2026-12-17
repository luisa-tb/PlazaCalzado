import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Input from "../components/inputform";
import Button from "../components/button";

import { register } from "../services/authService";
import { useNotification } from "../../../shared/Hooks/usenotificacion";

function RegisterPage() {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    contrasena: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await register(form);

      showSuccess(data?.mensaje || "Registro exitoso");

      navigate("/");
    } catch (error) {
      const mensajeError =
        error.message || "No se pudo completar el registro";
      setError(mensajeError);
      showError(mensajeError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-blue-600 text-center">
          Crear Cuenta
        </h2>

        <p className="text-slate-500 text-center mt-2">
          Regístrate para comenzar
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
          <Input
            name="nombre"
            type="text"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ingresa tu nombre"
          />

          <Input
            name="apellido"
            type="text"
            value={form.apellido}
            onChange={handleChange}
            placeholder="Ingresa tu apellido"
          />

          <Input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Ingresa tu email"
          />

          <Input
            name="contrasena"
            type="password"
            value={form.contrasena}
            onChange={handleChange}
            placeholder="Ingresa tu contraseña"
          />

          {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

          <Button type="submit" disabled={loading}>
            {loading ? "Registrando..." : "Realizar Registro"}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-4">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/" className="text-blue-600 hover:underline font-medium">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
