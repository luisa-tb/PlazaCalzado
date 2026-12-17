import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import InformacionGeneral from "./informacionGeneral";
import TallasSelect from "./informacionTalla";
import AccionesProducto from "./accionesProducto";
import { NotificationContext } from "../../../shared/context/notificacioncontext";
import {
  editarProducto,
  obtenerProducto,
  publicarProducto,
} from "../services/authProducto";

const formularioVacio = {
  nombre: "",
  descripcion: "",
  precio: "",
  imagen: "",
  idCategoria: null,
  idMarca: null,
};

function armarPayload(general, stock) {
  return {
    nombre: general.nombre,
    descripcion: general.descripcion,
    precio: general.precio,
    idCategoria: general.idCategoria,
    idMarca: general.idMarca,
    imagenes: general.imagen ? [general.imagen.trim()] : [],
    tallas: Object.entries(stock)
      .filter(([, unidades]) => unidades !== "")
      .map(([idTalla, unidades]) => ({
        idTalla: Number(idTalla),
        stock: Number(unidades),
      })),
  };
}

export default function FichaProducto() {
  const { showError, showSuccess } = useContext(NotificationContext);

  const { idProducto } = useParams();
  const navigate = useNavigate();
  const editando = Boolean(idProducto);

  const [general, setGeneral] = useState(formularioVacio);
  const [stock, setStock] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(editando);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editando) {
      setGeneral(formularioVacio);
      setStock({});
      setCargando(false);
      return;
    }

    let cancelado = false;

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const producto = await obtenerProducto(idProducto);
        if (cancelado) return;

        setGeneral({
          nombre: producto.nombre ?? "",
          descripcion: producto.descripcion ?? "",
          precio: producto.precio ?? "",
          imagen: producto.imagenes?.[0] ?? "",
          idCategoria: producto.idCategoria ?? null,
          idMarca: producto.idMarca ?? null,
        });

        setStock(
          Object.fromEntries(
            (producto.tallas ?? []).map(({ idTalla, stock: unidades }) => [
              idTalla,
              String(unidades),
            ]),
          ),
        );
      } catch (err) {
        if (!cancelado) setError(err.message);
      } finally {
        if (!cancelado) setCargando(false);
      }
    }

    cargar();

    return () => {
      cancelado = true;
    };
  }, [editando, idProducto]);

  const handlePublicar = async () => {
    setError("");
    setGuardando(true);

    try {
      const producto = armarPayload(general, stock);

      if (editando) {
        await editarProducto(idProducto, producto);
        showSuccess("¡Producto actualizado con éxito!");
      } else {
        await publicarProducto(producto);
        showSuccess("¡Producto publicado con éxito!");
      }

      navigate("/panel/gestion-productos");
    } catch (err) {
      showError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="mt-5 rounded-xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <h3 className="text-sm font-semibold text-slate-900">
          Ficha de producto
        </h3>

        <span className="text-xs text-slate-500">
          {editando ? `Referencia NX-${idProducto}` : "Nuevo producto"}
        </span>
      </header>

      {cargando ? (
        <p className="px-6 py-8 text-sm text-slate-500">Cargando producto...</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-2">
          <InformacionGeneral valores={general} onChange={setGeneral} />
          <TallasSelect stock={stock} onChange={setStock} />
        </div>
      )}

      {error && <p className="px-6 pb-2 text-sm text-red-600">{error}</p>}

      <footer className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
        <span className="text-xs text-slate-500">
          Completa los datos para {editando ? "guardar" : "publicar"} el
          producto
        </span>

        <AccionesProducto
          onPublicar={handlePublicar}
          guardando={guardando || cargando}
          editando={editando}
        />
      </footer>
    </section>
  );
}
