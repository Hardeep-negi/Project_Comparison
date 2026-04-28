import { useEffect } from "react";
import SectionHeader from "../components/common/SectionHeader";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchCompareProducts } from "../redux/slices/compareSlice";
import { formatPrice, getLowestPrice } from "../utils/formatters";

const ComparePage = () => {
  const dispatch = useAppDispatch();
  const { items, comparedProducts } = useAppSelector((state) => state.compare);

  useEffect(() => {
    if (items.length >= 2) {
      dispatch(fetchCompareProducts(items.map((item) => item._id)));
    }
  }, [dispatch, items]);

  const specs = Array.from(
    new Set(comparedProducts.flatMap((product) => Object.keys(product.specifications || {})))
  );

  return (
    <section className="shell pt-8">
      <SectionHeader eyebrow="Compare" title="Side-by-side product comparison" copy="Line up prices, displays, processors, storage, and other standout specifications." />
      {comparedProducts.length < 2 ? (
        <div className="panel p-8 text-center text-slate-600">Add at least two products from any product card to compare them here.</div>
      ) : (
        <div className="overflow-x-auto rounded-[2rem] border border-slate-200 bg-white shadow-soft">
          <table className="min-w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-4 text-sm font-semibold text-slate-500">Spec</th>
                {comparedProducts.map((product) => (
                <th key={product._id} className="min-w-[280px] px-5 py-4">
                    <div className="flex h-44 items-center justify-center rounded-3xl bg-slate-50 p-4">
                      <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                    </div>
                    <p className="mt-4 text-lg font-semibold text-slate-950">{product.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{product.brand}</p>
                    <p className="mt-3 text-sm font-semibold text-emerald-600">
                      {formatPrice(getLowestPrice(product)?.price || 0)}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specs.map((spec) => (
                <tr key={spec} className="border-t border-slate-100">
                  <td className="px-5 py-4 text-sm font-semibold capitalize text-slate-700">{spec}</td>
                  {comparedProducts.map((product) => (
                    <td key={`${product._id}-${spec}`} className="px-5 py-4 text-sm text-slate-700">
                      {product.specifications?.[spec] || "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ComparePage;
