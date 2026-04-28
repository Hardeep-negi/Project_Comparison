import { Cpu, Headphones, Laptop, Smartphone, Watch, Waves } from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  { label: "Mobiles", href: "/mobiles", icon: Smartphone },
  { label: "Laptops", href: "/laptops", icon: Laptop },
  { label: "Earbuds", href: "/earbuds", icon: Waves },
  { label: "Headphones", href: "/headphones", icon: Headphones },
  { label: "Watches", href: "/watches", icon: Watch },
  { label: "PC Components", href: "/pc-components", icon: Cpu },
];

const CategoriesStrip = () => (
  <section className="shell mt-8">
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.href} to={item.href} className="panel group flex items-center gap-4 p-5 transition hover:-translate-y-1">
            <div className="rounded-2xl bg-slate-100 p-3 text-aurora transition group-hover:bg-ink group-hover:text-white">
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold text-slate-800">{item.label}</span>
          </Link>
        );
      })}
    </div>
  </section>
);

export default CategoriesStrip;
