import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useAnalytics } from "@/hooks/useAnalytics";

const Layout = () => {
  const { pathname } = useLocation();
  useAnalytics();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return (
    <div className="min-h-screen flex flex-col" itemScope itemType="https://schema.org/WebPage">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[200] focus:top-2 focus:left-2 focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1 pb-16 lg:pb-0" role="main" itemProp="mainContentOfPage">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
