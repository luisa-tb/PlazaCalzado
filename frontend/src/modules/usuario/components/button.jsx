function Button({
  children,
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  className = "w-full h-12 mt-6 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed",
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={className}
      {...rest}
    >
      {loading ? "Cargando..." : children}
    </button>
  );
}

export default Button;
