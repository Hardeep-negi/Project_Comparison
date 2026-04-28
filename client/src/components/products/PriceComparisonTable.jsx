import { formatPrice } from "../../utils/formatters";

const PriceComparisonTable = ({ rows = [] }) => (
  <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-soft">
    <div className="grid grid-cols-6 border-b border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-600">
      <span>Store</span>
      <span>Price</span>
      <span>Discount</span>
      <span>Delivery</span>
      <span>Availability</span>
      <span className="text-right">Visit</span>
    </div>
    {rows.map((row) => (
      <div key={row.store} className="grid grid-cols-6 items-center px-5 py-4 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">{row.store}</span>
        <span>{formatPrice(row.price)}</span>
        <span className="text-emerald-600">{row.discount}</span>
        <span>{row.delivery}</span>
        <span>{row.stock ? "In Stock" : "Out of Stock"}</span>
        <div className="text-right">
          <a
            href={row.link}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex rounded-2xl px-4 py-2 font-semibold ${row.stock ? "bg-ink text-white" : "border border-slate-200 bg-slate-50 text-slate-400"}`}
          >
            Buy now
          </a>
        </div>
      </div>
    ))}
  </div>
);

export default PriceComparisonTable;
