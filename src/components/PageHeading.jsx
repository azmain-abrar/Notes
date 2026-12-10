export default function PageHeading({ eyebrow, title, subtitle }) {
  return (
    <header>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">{eyebrow}</p>
      )}
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 text-slate-400">{subtitle}</p>}
    </header>
  );
}
