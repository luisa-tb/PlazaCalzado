import { useEffect, useRef, useState } from "react";
import FiltroMarca from "./filtromarca";
import {
  buscarProductosPublicados,
  listarproductospublicados,
  obtenerProducto,
} from "../services/authProducto";

const MARCAS_POR_ID = {
  1: "Nike",
  2: "Adidas",
  3: "Puma",
  4: "Converse",
};

export default function Catalogoproducto({
  nombreBusqueda = "",
  idCategoria = null,
  marcasSeleccionadas = [],
  onMarcasChange,
  conteosMarcas,
}) {
  const [productos, setProductos] = useState([]);
  const [conteosInternos, setConteosInternos] = useState({});
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const catalogoPorIdRef = useRef(new Map());
  const catalogoCargadoRef = useRef(false);

  const marcasClave = Array.isArray(marcasSeleccionadas)
    ? marcasSeleccionadas.join(",")
    : "";
  const hayFiltrosActivos =
    Boolean(typeof nombreBusqueda === "string" && nombreBusqueda.trim()) ||
    (idCategoria !== null && idCategoria !== undefined) ||
    marcasClave.length > 0;

  useEffect(() => {
    let activo = true;
    const marcasActuales = marcasClave ? marcasClave.split(",") : [];
    const conFiltros =
      Boolean(typeof nombreBusqueda === "string" && nombreBusqueda.trim()) ||
      (idCategoria !== null && idCategoria !== undefined) ||
      marcasActuales.length > 0;

    async function cargarProductos() {
      setCargando(true);
      setError("");

      try {
        let resultados;

        if (!catalogoCargadoRef.current) {
          const [publicados, resumen] = await Promise.all([
            listarproductospublicados(),
            buscarProductosPublicados({}),
          ]);
          if (!activo) return;

          const mapa = new Map();
          for (const prod of Array.isArray(publicados) ? publicados : []) {
            mapa.set(prod.idProducto, prod);
          }

          const conteos = {};
          for (const item of Array.isArray(resumen) ? resumen : []) {
            if (item.idMarca) {
              conteos[item.idMarca] = (conteos[item.idMarca] ?? 0) + 1;
            }
            const previo = mapa.get(item.idProducto);
            if (previo) {
              mapa.set(item.idProducto, {
                ...previo,
                idCategoria: item.idCategoria,
                idMarca: item.idMarca,
                marca: previo.marca || MARCAS_POR_ID[item.idMarca],
              });
            }
          }

          catalogoPorIdRef.current = mapa;
          catalogoCargadoRef.current = true;
          setConteosInternos(conteos);

          resultados = conFiltros
            ? await buscarProductosPublicados({
                nombre: nombreBusqueda,
                idCategoria,
                marcas: marcasActuales,
              })
            : resumen;
        } else {
          resultados = await buscarProductosPublicados({
            nombre: nombreBusqueda,
            idCategoria,
            marcas: marcasActuales,
          });
        }

        if (!activo) return;

        const listaResultados = Array.isArray(resultados) ? resultados : [];
        const faltantes = listaResultados.filter(
          (item) => !catalogoPorIdRef.current.has(item.idProducto),
        );

        if (faltantes.length > 0) {
          const detallesFaltantes = await Promise.all(
            faltantes.map((item) =>
              obtenerProducto(item.idProducto).catch(() => null),
            ),
          );
          if (!activo) return;

          for (const detalle of detallesFaltantes) {
            if (detalle) {
              catalogoPorIdRef.current.set(detalle.idProducto, {
                ...detalle,
                imagen:
                  detalle.imagen ??
                  (Array.isArray(detalle.imagenes)
                    ? detalle.imagenes[0]
                    : null),
              });
            }
          }
        }

        const combinados = listaResultados.map((item) => {
          const detalle = catalogoPorIdRef.current.get(item.idProducto);
          return {
            ...detalle,
            ...item,
            marca:
              detalle?.marca ??
              item.marca ??
              MARCAS_POR_ID[item.idMarca] ??
              "",
          };
        });

        if (activo) {
          setProductos(combinados);
        }
      } catch (err) {
        if (activo) {
          setError(err.message);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarProductos();

    return () => {
      activo = false;
    };
  }, [nombreBusqueda, idCategoria, marcasClave]);

  return (
    <section className="w-full min-h-screen bg-[#F5F6F8]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-[26px]">
            Todos los productos
          </h2>

          <span className="text-[13px] font-normal text-slate-500">
            {productos.length}{" "}
            {productos.length === 1 ? "producto" : "productos"}
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-start">
          <FiltroMarca
            value={marcasSeleccionadas}
            onChange={onMarcasChange}
            conteos={conteosMarcas ?? conteosInternos}
          />

          <div className="min-w-0 flex-1">
            {cargando && (
              <p className="text-sm text-slate-500">Cargando productos...</p>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            {!cargando && !error && productos.length === 0 && (
              <p className="text-sm text-slate-500">
                {hayFiltrosActivos
                  ? "No existen coincidencias de búsqueda."
                  : "No hay productos publicados."}
              </p>
            )}

            {!cargando && !error && productos.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {productos.map((producto) => (
                  <article
                    key={producto.idProducto}
                    className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left"
                  >
                    {producto.imagen ? (
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="h-48 w-full bg-[#F4F5F7] object-cover"
                      />
                    ) : (
                      <div className="flex h-48 w-full items-center justify-center bg-[#F4F5F7] text-xs text-slate-400">
                        Sin imagen
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-[22px] font-medium leading-tight tracking-tight text-slate-900">
                        $ {Number(producto.precio).toLocaleString("es-CO")}
                      </p>

                      {producto.marca && (
                        <p className="mt-1 text-[11px] font-normal text-slate-400">
                          {producto.marca}
                        </p>
                      )}

                      <h3 className="mt-1 text-[13.5px] font-normal leading-snug text-slate-800">
                        {producto.nombre}
                      </h3>

                      {Array.isArray(producto.tallas) &&
                        producto.tallas.length > 0 && (
                          <p className="mt-3 text-[11.5px] text-slate-500">
                            Tallas:{" "}
                            {producto.tallas
                              .map((item) => item.talla)
                              .join(" · ")}
                          </p>
                        )}

                      <div className="mt-auto flex justify-center pt-4">
                        <button
                          type="button"
                          className="cursor-pointer rounded-md bg-[#1358c4] px-6 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0f48a3]"
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
