function Input({
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  className = "w-full h-12 px-4 border border-slate-300 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 aria-invalid:border-red-500",
  containerClassName = "mt-5",
  ...rest
}) {
  return (
    <div className={containerClassName}>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={className}
        aria-invalid={!!error}
        {...rest}
      />
    </div>
  );
}

export default Input;
