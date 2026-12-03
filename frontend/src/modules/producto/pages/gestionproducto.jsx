import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { eliminarProducto, listarProductos } from "../services/authProducto";

export default function Gestionproducto() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [eliminandoId, setEliminandoId] = useState(null);

  async function cargarProductos() {
    setCargando(true);
    setError("");
    try {
      const lista = await listarProductos();
      setProductos(lista);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  const filtrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return productos;
    return productos.filter((producto) => {
      const texto = `${producto.nombre} ${producto.categoria ?? ""} ${producto.marca ?? ""}`.toLowerCase();
      return texto.includes(termino);
    });
  }, [busqueda, productos]);

  const handleEliminar = async (producto) => {
    const confirmar = window.confirm(
      `¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`,
    );
    if (!confirmar) return;

    setEliminandoId(producto.idProducto);
    setError("");
    try {
      await eliminarProducto(producto.idProducto);
      setProductos((actuales) =>
        actuales.filter((item) => item.idProducto !== producto.idProducto),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="mt-0 text-left text-3xl font-bold text-slate-900">
            Gestión de producto
          </h2>
          <p className="mt-1 text-left text-sm text-slate-500">
            Administra y organiza el inventario de tus productos.
          </p>
        </div>

        <Link
          to="/panel"
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={16} />
          Añadir producto
        </Link>
      </div>

      <section className="mt-5 rounded-xl border border-slate-200 bg-white">
        <div className="flex justify-end border-b border-slate-100 px-4 py-3">
          <label className="relative w-full max-w-xs">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar producto..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900"
            />
          </label>
        </div>

        {error && (
          <p className="px-4 py-3 text-sm text-red-600">{error}</p>
        )}

        {cargando ? (
          <p className="px-4 py-8 text-sm text-slate-500">Cargando productos...</p>
        ) : filtrados.length === 0 ? (
          <p className="px-4 py-8 text-sm text-slate-500">
            No hay productos publicados todavía.
          </p>
        ) : (
          <ul>
            {filtrados.map((producto) => (
              <li
                key={producto.idProducto}
                className="flex items-center justify-between gap-4 border-t border-slate-100 px-4 py-3 first:border-t-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {producto.imagen ? (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="h-12 w-12 rounded-md object-cover"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-md bg-slate-100" />
                  )}
                  <div className="min-w-0 text-left">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {producto.nombre}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      categoria · {producto.categoria ?? "Sin categoría"}
                      {producto.marca ? ` - ${producto.marca}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/panel/editar-producto/${producto.idProducto}`)
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil size={14} />
                    editar
                  </button>
                  <button
                    type="button"
                    disabled={eliminandoId === producto.idProducto}
                    onClick={() => handleEliminar(producto)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-600 hover:bg-red-100 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
