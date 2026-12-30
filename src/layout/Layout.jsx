import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom"
import Header from "../components/Header";
import FooterSection from "../components/FooterSection";
import { motion } from "motion/react";

function Layout() {
  // The redesigned pages render their own dark header and footer.
  const { pathname, hash } = useLocation();
  const hasOwnChrome = ["/", "/about", "/services", "/portfolio", "/blog", "/career", "/referral"].includes(pathname);

  // Scroll to #anchors (e.g. /#services) after navigation.
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 100);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <div className="bg-main-bg">
      {!hasOwnChrome && <Header />}
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Outlet />
      </motion.main>
      {!hasOwnChrome && <FooterSection />}
    </div>
  );
}

export default Layout
