import { useState } from "react";
import BarraBusqueda from "../modules/producto/components/barrabusqueda";
import FiltroCategoria from "../modules/producto/components/filtrocategoria";
import Catalogoproducto from "../modules/producto/components/catalogoproducto";

function Cliente() {
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [nombreBusqueda, setNombreBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [marcasSeleccionadas, setMarcasSeleccionadas] = useState([]);

  const manejarCambioTexto = (valor) => {
    setTextoBusqueda(valor);
    if (valor.trim() === "" && nombreBusqueda !== "") {
      setNombreBusqueda("");
    }
  };

  const manejarBuscar = (valor) => {
    setNombreBusqueda(valor);
  };

  return (
    <div className="w-full">
      <header className="w-full bg-[#1358c4] shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-10 md:gap-12 md:px-8 md:py-3.5 lg:gap-14">
          <div className="shrink-0 text-left">
            <h2 className="text-[22px] font-bold leading-tight tracking-tight text-white">
              PlazaCalzado
            </h2>
            <p className="mt-0.5 text-[11px] font-normal leading-tight text-blue-100/90">
              Calzado de múltiples proveedores
            </p>
          </div>

          <div className="flex-1">
            <BarraBusqueda
              value={textoBusqueda}
              onChange={manejarCambioTexto}
              onSearch={manejarBuscar}
            />
          </div>
        </div>
      </header>

      <FiltroCategoria
        value={categoriaSeleccionada}
        onChange={setCategoriaSeleccionada}
      />

      <section className="w-full border-t border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-left sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#1358c4]">
            Encuentra tu estilo
          </p>
          <h2 className="mt-1 text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-[26px]">
            Tus próximos modelos están aquí.
          </h2>
          <p className="mt-1.5 text-sm font-normal text-slate-500">
            Explora modelos de diferentes proveedores.
          </p>
        </div>
      </section>
      <Catalogoproducto
        nombreBusqueda={nombreBusqueda}
        idCategoria={categoriaSeleccionada}
        marcasSeleccionadas={marcasSeleccionadas}
        onMarcasChange={setMarcasSeleccionadas}
      />
    </div>
  );
}

export default Cliente;
