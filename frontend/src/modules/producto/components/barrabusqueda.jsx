import { useState } from "react";
import { Search } from "lucide-react";

export default function BarraBusqueda({
  value,
  onChange,
  onSearch,
  placeholder = "Buscar zapatos, marcas y estilos",
}) {
  const [internalQuery, setInternalQuery] = useState("");
  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  const handleChange = (event) => {
    const nextValue = event.target.value;
    if (!isControlled) {
      setInternalQuery(nextValue);
    }
    onChange?.(nextValue);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex h-[42px] w-full max-w-[620px] items-center overflow-hidden rounded-md bg-white   focus-within:ring-2 focus-within:ring-white/75"
    >
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent pl-4 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="flex h-full w-11 shrink-0 cursor-pointer items-center justify-center border-l border-slate-200 bg-white text-[#1358c4] transition-colors hover:bg-slate-50 active:bg-slate-100"
      >
        <Search size={18} strokeWidth={2.2} />
      </button>
    </form>
  );
}
