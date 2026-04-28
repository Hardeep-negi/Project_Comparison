import { useEffect } from "react";
import HeroSection from "../components/home/HeroSection";
import CategoriesStrip from "../components/home/CategoriesStrip";
import ProductCarousel from "../components/products/ProductCarousel";
import SectionHeader from "../components/common/SectionHeader";
import ProductGrid from "../components/products/ProductGrid";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchHomeFeed } from "../redux/slices/productsSlice";

const HomePage = () => {
  const dispatch = useAppDispatch();
  const { home, loading } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchHomeFeed());
  }, [dispatch]);

  return (
    <>
      <HeroSection />
      <CategoriesStrip />
      <ProductCarousel title="Trending right now" eyebrow="Momentum" copy="Most viewed products with standout specs and active store inventory." products={home?.trending || []} />
      <ProductCarousel title="AI laptops" eyebrow="Work faster" copy="Creator and productivity systems with strong NPUs, displays, and battery life." products={home?.aiLaptops || []} />
      <section className="shell mt-12">
        <SectionHeader eyebrow="Popular" title="Popular across categories" copy="A broader grid for shoppers who want to skim the market quickly." />
        <ProductGrid products={home?.popular || []} loading={loading} />
      </section>
    </>
  );
};

export default HomePage;
