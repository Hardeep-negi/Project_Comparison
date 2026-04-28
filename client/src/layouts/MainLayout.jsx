import { Outlet } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";
import Footer from "../components/navigation/Footer";

const MainLayout = () => (
  <div className="relative min-h-screen overflow-hidden">
    <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(circle_at_top,rgba(109,40,217,0.24),transparent_46%)]" />
    <Navbar />
    <main className="pb-28">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default MainLayout;
