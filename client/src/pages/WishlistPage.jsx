import SectionHeader from "../components/common/SectionHeader";
import ProductGrid from "../components/products/ProductGrid";
import { useAppSelector } from "../redux/hooks";

const WishlistPage = () => {
  const items = useAppSelector((state) => state.wishlist.items);

  return (
    <section className="shell pt-8">
      <SectionHeader eyebrow="Wishlist" title="Saved for later" copy="Keep contenders close and bring them into compare whenever you are ready." />
      {items.length ? <ProductGrid products={items} /> : <div className="panel p-8 text-slate-600">Your wishlist is empty right now.</div>}
    </section>
  );
};

export default WishlistPage;
