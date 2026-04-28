import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => (
  <section className="shell pt-8">
    <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white shadow-glow md:px-10 lg:px-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(110,231,183,0.22),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,107,107,0.18),transparent_28%)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Find the right tech at the right price before you check out.
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/70">
            Compare mobiles, laptops, audio gear, wearables, and PC parts with real specs, mock live pricing, trend tags, and smarter side-by-side analysis.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/laptops" className="cta bg-white text-ink">Explore AI Laptops</Link>
            <Link to="/compare" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-4 py-3 text-sm font-semibold">
              Start comparing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Store Coverage", "Scan listings from Amazon, Flipkart, Croma, and official brand channels."],
            ["AI Recommendations", "Surface the strongest creator and productivity machines faster."],
            ["Spec-Heavy Views", "Processor, RAM, display, battery, thermals, and store-level stock."],
            ["Wishlist Tracking", "Save contenders and bring them into compare whenever you want."],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-2 text-sm text-white/70">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
