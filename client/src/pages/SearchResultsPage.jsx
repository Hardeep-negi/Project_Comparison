import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SectionHeader from "../components/common/SectionHeader";
import ProductGrid from "../components/products/ProductGrid";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { searchProducts } from "../redux/slices/productsSlice";

const SearchResultsPage = () => {
  const [params] = useSearchParams();
  const dispatch = useAppDispatch();
  const { results } = useAppSelector((state) => state.products.search);
  const term = params.get("q") || "";

  useEffect(() => {
    if (term) dispatch(searchProducts(term));
  }, [dispatch, term]);

  return (
    <section className="shell pt-8">
      <SectionHeader eyebrow="Search" title={`Results for "${term}"`} copy="Search covers product names, brands, categories, and processors." />
      <ProductGrid products={results} />
    </section>
  );
};

export default SearchResultsPage;
