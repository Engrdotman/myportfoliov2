import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import React, { useEffect, useState } from "react";
import AdminDashboard from "./components/AdminDashboard";
import Portfolio from "./components/Portfolio";

export default function App() {
  const [view, setView] = useState(() => (window.location.hash === "#admin" ? "admin" : "portfolio"));

  useEffect(() => {
    const syncViewWithLocation = () => {
      setView(window.location.hash === "#admin" ? "admin" : "portfolio");
    };
    window.addEventListener("hashchange", syncViewWithLocation);
    window.addEventListener("popstate", syncViewWithLocation);
    return () => {
      window.removeEventListener("hashchange", syncViewWithLocation);
      window.removeEventListener("popstate", syncViewWithLocation);
    };
  }, []);

  function openAdmin() {
    window.location.hash = "admin";
    setView("admin");
  }

  function openPortfolio() {
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    setView("portfolio");
  }

  return (
    <MotionConfig reducedMotion="user">
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28 }}
      >
        {view === "admin" ? <AdminDashboard onExit={openPortfolio} /> : <Portfolio openAdmin={openAdmin} />}
      </motion.div>
    </AnimatePresence>
    </MotionConfig>
  );
}
