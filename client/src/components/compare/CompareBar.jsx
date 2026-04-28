import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { clearCompare, toggleCompareItem } from "../../redux/slices/compareSlice";

const CompareBar = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.compare.items);

  if (!items.length) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[min(960px,calc(100%-1.5rem))] -translate-x-1/2 rounded-[1.75rem] border border-ink/10 bg-ink p-4 text-white shadow-glow">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-3">
          {items.map((item) => (
            <div key={item._id} className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-2">
              <img src={item.image} alt={item.name} className="h-10 w-10 rounded-xl object-cover" />
              <div>
                <p className="line-clamp-1 text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-white/60">{item.brand}</p>
              </div>
              <button type="button" onClick={() => dispatch(toggleCompareItem(item))}>
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => dispatch(clearCompare())} className="rounded-2xl border border-white/20 px-4 py-3 text-sm font-semibold">
            Clear
          </button>
          <Link to="/compare" className="cta bg-white text-ink">Compare {items.length} products</Link>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;
