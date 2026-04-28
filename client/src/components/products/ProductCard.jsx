import { Heart, Scale, Star } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { toggleWishlistItem } from "../../redux/slices/wishlistSlice";
import { toggleCompareItem } from "../../redux/slices/compareSlice";
import { formatPrice, getLowestPrice } from "../../utils/formatters";

const ProductCard = ({ product }) => {
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector((state) => state.wishlist.items);
  const compareItems = useAppSelector((state) => state.compare.items);
  const lowest = getLowestPrice(product);
  const liked = wishlist.some((item) => item._id === product._id);
  const compared = compareItems.some((item) => item._id === product._id);

  return (
    <article className="panel group overflow-hidden transition duration-300 hover:-translate-y-2">
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,#ffffff,rgba(241,245,249,0.92))] p-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {product.badges?.slice(0, 2).map((badge) => (
            <span key={badge} className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-slate-700">
              {badge}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => dispatch(toggleWishlistItem(product))}
          className="absolute right-4 top-4 rounded-full bg-white p-2 text-slate-700 shadow-sm"
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-coral text-coral" : ""}`} />
        </button>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{product.brand}</span>
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.ratings?.average}
          </span>
        </div>
        <Link to={`/product/${product._id}`} className="block">
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">{product.name}</h3>
        </Link>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Lowest price</p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <div>
              <p className="text-2xl font-bold text-slate-950">{lowest ? formatPrice(lowest.price) : "Out of Stock"}</p>
              {lowest && <p className="text-xs text-emerald-600">{lowest.store} • {lowest.discount} off</p>}
            </div>
            <button
              type="button"
              onClick={() => {
                dispatch(toggleCompareItem(product));
                toast.success(compared ? "Removed from compare" : "Added to compare");
              }}
              className={`inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold ${compared ? "bg-ink text-white" : "border border-slate-200 bg-white text-slate-700"}`}
            >
              <Scale className="h-4 w-4" />
              Compare
            </button>
          </div>
        </div>
        <Link to={`/product/${product._id}`} className="cta w-full">Quick view</Link>
      </div>
    </article>
  );
};

export default ProductCard;
