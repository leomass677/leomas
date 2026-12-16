"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      smoothTouch: true,
      touchMultiplier: 2,
      syncTouch: true,
      wheelMultiplier: 1,
      lerp: 0.1,
      overscroll: true,
      allowNestedScroll: true,
      anchors: true,
    });

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        rafId = requestAnimationFrame(raf);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    if (document.visibilityState === "visible") {
      rafId = requestAnimationFrame(raf);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow pt-16">{children}</main>
      <Footer />
    </div>
  );
}
