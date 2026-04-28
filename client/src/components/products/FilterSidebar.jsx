import { titleMap } from "../../utils/formatters";

const FilterSidebar = ({ category, filters, setFilters }) => {
  const onChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const advancedSpecCategories = new Set(["mobiles", "laptops", "pc-components"]);
  const dynamicFields = [
    { key: "brand", label: "Brand", placeholder: "ASUS, Samsung..." },
    ...(advancedSpecCategories.has(category)
      ? [
          { key: "processor", label: "Processor", placeholder: "Snapdragon, Intel..." },
          { key: "ram", label: "RAM", placeholder: "8, 16..." },
          { key: "storage", label: "Storage", placeholder: "128, 512..." },
        ]
      : []),
  ];

  return (
    <aside className="panel h-fit space-y-6 p-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-aurora">Filters</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-100">{titleMap[category] || "Products"}</h2>
      </div>

      {dynamicFields.map((item) => (
        <label key={item.key} className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
          <input
            value={filters[item.key]}
            onChange={(event) => onChange(item.key, event.target.value)}
            placeholder={item.placeholder}
            className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-ink dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
      ))}

      <div className="grid grid-cols-2 gap-3">
        <label>
          <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Min Price</span>
          <input
            type="number"
            value={filters.priceMin}
            onChange={(event) => onChange("priceMin", event.target.value)}
            className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-ink dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
        <label>
          <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Max Price</span>
          <input
            type="number"
            value={filters.priceMax}
            onChange={(event) => onChange("priceMax", event.target.value)}
            className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-ink dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
      </div>
    </aside>
  );
};

export default FilterSidebar;
