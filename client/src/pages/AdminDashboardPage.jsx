import { Database, PackagePlus, PencilLine, Trash2, UploadCloud } from "lucide-react";
import SectionHeader from "../components/common/SectionHeader";

const blocks = [
  { icon: PackagePlus, title: "Add products", copy: "Create new catalog entries with flexible category-aware specifications." },
  { icon: PencilLine, title: "Edit products", copy: "Update names, specs, badges, score bars, and other merchandising details." },
  { icon: Trash2, title: "Delete products", copy: "Retire outdated products cleanly when models are replaced." },
  { icon: UploadCloud, title: "Upload images", copy: "Cloudinary-ready backend endpoint prepared for admin media management." },
  { icon: Database, title: "Store prices", copy: "Manage mock store pricing arrays for Amazon, Flipkart, Croma, and official stores." },
];

const AdminDashboardPage = () => (
  <section className="shell pt-8">
    <SectionHeader eyebrow="Admin" title="Catalog control center" copy="A clean dashboard shell for product operations, media, pricing, and category management." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {blocks.map((block) => {
        const Icon = block.icon;
        return (
          <div key={block.title} className="panel p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-aurora">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-950">{block.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{block.copy}</p>
          </div>
        );
      })}
    </div>
  </section>
);

export default AdminDashboardPage;
