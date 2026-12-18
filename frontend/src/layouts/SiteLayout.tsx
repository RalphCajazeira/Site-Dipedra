import { Outlet } from "react-router-dom";

import { Header } from "@/layouts/Header";
import { Footer } from "@/layouts/Footer";
import { ScrollManager } from "@/layouts/ScrollManager";

export function SiteLayout() {
  return (
    <div className="site-shell">
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
