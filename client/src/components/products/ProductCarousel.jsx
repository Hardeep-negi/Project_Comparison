import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import { Mousewheel, Navigation, Scrollbar } from "swiper/modules";
import ProductCard from "./ProductCard";
import SectionHeader from "../common/SectionHeader";

const ProductCarousel = ({ title, eyebrow, copy, products = [] }) => (
  <section className="shell mt-12">
    <SectionHeader eyebrow={eyebrow} title={title} copy={copy} />
    <Swiper
      className="product-carousel"
      modules={[Navigation, Scrollbar, Mousewheel]}
      spaceBetween={20}
      slidesPerView={1.1}
      navigation
      scrollbar={{ draggable: true }}
      mousewheel={{ forceToAxis: true }}
      allowTouchMove
      simulateTouch
      touchStartPreventDefault={false}
      threshold={4}
      grabCursor
      breakpoints={{
        640: { slidesPerView: 2.1 },
        1024: { slidesPerView: 3.1 },
        1280: { slidesPerView: 4.1 },
      }}
    >
      {products.map((product) => (
        <SwiperSlide key={product._id}>
          <ProductCard product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
);

export default ProductCarousel;
