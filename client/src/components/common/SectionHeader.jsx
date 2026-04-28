const SectionHeader = ({ eyebrow, title, copy, action }) => (
  <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div>
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-aurora">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950">{title}</h2>
      {copy && <p className="mt-2 max-w-2xl text-sm text-slate-600">{copy}</p>}
    </div>
    {action}
  </div>
);

export default SectionHeader;
