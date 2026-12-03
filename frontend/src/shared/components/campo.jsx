export default function Campo({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-900 text-left">
        {label}
      </label>
      {children}
    </div>
  );
}
