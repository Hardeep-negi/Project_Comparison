import { useEffect } from "react";
import { useParams } from "react-router-dom";
import SectionHeader from "../components/common/SectionHeader";
import ProductGrid from "../components/products/ProductGrid";
import PriceComparisonTable from "../components/products/PriceComparisonTable";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchProductDetails } from "../redux/slices/productsSlice";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { productDetails, similarProducts } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  if (!productDetails) {
    return null;
  }

  return (
    <section className="shell pt-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <div className="panel overflow-hidden p-4">
            <img src={productDetails.image} alt={productDetails.name} className="h-[420px] w-full rounded-[1.75rem] object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {(productDetails.gallery || []).map((image) => (
              <img key={image} src={image} alt={productDetails.name} className="panel h-32 w-full object-cover p-2" />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <div className="flex flex-wrap gap-2">
              {productDetails.badges?.map((badge) => (
                <span key={badge} className="chip">{badge}</span>
              ))}
            </div>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-slate-950">{productDetails.name}</h1>
            <p className="mt-3 text-slate-600">{productDetails.shortDescription}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {productDetails.highlights?.map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">{item}</div>
              ))}
            </div>
          </div>

          <div className="panel p-6">
            <SectionHeader eyebrow="Specs" title="Detailed specifications" />
            <div className="grid gap-3 md:grid-cols-2">
              {Object.entries(productDetails.specifications || {}).map(([key, value]) => (
                <div key={key} className="rounded-2xl border border-slate-100 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{key}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="mt-10">
        <SectionHeader eyebrow="Price comparison" title="Store-by-store pricing" copy="Generated comparison data with delivery windows, ratings, and stock availability." />
        <PriceComparisonTable rows={productDetails.priceComparison} />
      </section>

      <section className="mt-10">
        <SectionHeader eyebrow="Similar picks" title="You may also like" />
        <ProductGrid products={similarProducts} />
      </section>
    </section>
  );
};

export default ProductDetailsPage;
