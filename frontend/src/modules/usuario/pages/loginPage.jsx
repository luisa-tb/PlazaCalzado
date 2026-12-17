import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Input from "../components/inputform";
import Button from "../components/button";

import { login, obtenerRutaPorRol } from "../services/authService";
import { useNotification } from "../../../shared/Hooks/usenotificacion";

function LoginPage() {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();

  const [form, setForm] = useState({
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
      const usuario = await login(form.email, form.contrasena);

      navigate(usuario?.rutaDestino || obtenerRutaPorRol(usuario?.rol), {
        replace: true,
      });
    } catch (error) {
      const mensajeError = error.message || "No se pudo iniciar sesión";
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
          Iniciar Sesión
        </h2>

        <p className="text-slate-500 text-center mt-2">
          Accede a tu cuenta para continuar
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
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
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </Button>
        </form>

        <p className="text-center mt-2">
          <a href="#" className="text-sm text-blue-600 hover:underline">
            ¿Olvidaste tu contraseña?
          </a>
        </p>

        <p className="text-center text-sm text-slate-500 mt-4">
          ¿No tienes una cuenta?{" "}
          <Link
            to="/registro"
            className="text-blue-600 hover:underline font-medium"
          >
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
