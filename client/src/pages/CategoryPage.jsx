import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import FilterSidebar from "../components/products/FilterSidebar";
import ProductGrid from "../components/products/ProductGrid";
import SectionHeader from "../components/common/SectionHeader";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchCategoryProducts } from "../redux/slices/productsSlice";
import { titleMap } from "../utils/formatters";

const CategoryPage = () => {
  const { category } = useParams();
  const dispatch = useAppDispatch();
  const { categoryProducts, loading } = useAppSelector((state) => state.products);
  const [sort, setSort] = useState("featured");
  const [filters, setFilters] = useState({
    brand: "",
    processor: "",
    ram: "",
    storage: "",
    priceMin: "",
    priceMax: "",
  });

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (sort) params.set("sort", sort);
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    return params.toString();
  }, [filters, sort]);

  useEffect(() => {
    dispatch(fetchCategoryProducts({ category, queryString }));
  }, [category, dispatch, queryString]);

  return (
    <section className="shell pt-8">
      <SectionHeader
        eyebrow="Category"
        title={titleMap[category] || "Products"}
        copy="Filter by brand, performance, memory, and price to narrow the shortlist faster."
        action={
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="featured">Featured</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <FilterSidebar category={category} filters={filters} setFilters={setFilters} />
        <ProductGrid products={categoryProducts} loading={loading} />
      </div>
    </section>
  );
};

export default CategoryPage;
