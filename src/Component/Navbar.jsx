"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import SafeMotion from "../utils/SafeMotion";
import { useSafeReducedMotion } from "../utils/motionVariants";
import UserCard from "./UserCard";
import { LuText, LuX, LuArrowUpRight } from "react-icons/lu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useSafeReducedMotion();

  /* ── Detect scroll for frosted glass effect ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Close mobile menu on route change ── */
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigation = [
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <style>{`
        .font-dm { font-family: 'DM Sans', system-ui, sans-serif; }
      `}</style>

      {/* ── Fixed nav wrapper ── */}
      <SafeMotion
        as="nav"
        motionProps={{
          initial: reduce ? { y: 0 } : { y: -100 },
          animate: { y: 0 },
          transition: reduce
            ? { duration: 0 }
            : { duration: 0.45, type: "spring", stiffness: 110, damping: 20 },
        }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-[#FCFCFD]/75 backdrop-blur-md border-b border-[#6B6B59]/8 shadow-[0_4px_16px_-20px_rgba(0,0,0,0.04)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* ── Inner bar ── */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-[80px] h-16 md:h-20 flex items-center justify-between">
          {/* Logo / UserCard */}
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className="flex-shrink-0"
          >
            <Link
              href="/"
              onClick={handleLinkClick}
              className="no-underline block"
            >
              <UserCard />
            </Link>
          </motion.div>

          {/* Desktop: Pill nav container + CTA */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-1 p-1 rounded-full  bg-white/10 border border-[#6B6B59]/10 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)]">
              {navigation.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={handleLinkClick}
                    className="relative px-4 py-1.5 rounded-full no-underline font-dm text-[14px] select-none"
                  >
                    {/* Animated active background pill */}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                        className="absolute inset-0 bg-white/30 rounded-xl shadow-2xs border border-[#6B6B59]/10"
                      />
                    )}

                    {/* Flip text container */}
                    <span className="relative z-10 flex flex-col h-5 overflow-hidden group">
                      <span
                        className={`transition-transform duration-200 ease-out leading-5 ${
                          isActive
                            ? "text-[#6B6B59] font-semibold -translate-y-5"
                            : "text-[#666664] font-medium group-hover:-translate-y-5"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`font-semibold transition-transform duration-200 ease-out leading-5 ${
                          isActive
                            ? "text-[#313130] -translate-y-5"
                            : "text-[#0F0E0E] group-hover:-translate-y-5"
                        }`}
                      >
                        {item.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Let's Talk CTA */}
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 400, damping: 20 }
              }
            >
              <Link
                href="/contact"
                onClick={handleLinkClick}
                className="
                  group inline-flex items-center gap-1.5
                  font-dm text-white bg-[#141413] hover:bg-[#272725]
                  rounded-full px-5 py-2.5
                  text-[14px] font-medium tracking-wide
                  shadow-sm hover:shadow-md
                  transition-colors duration-200 no-underline
                "
              >
                <span>Let's Talk</span>
                <LuArrowUpRight className="w-4 h-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile hamburger button */}
          <motion.button
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            whileTap={reduce ? undefined : { scale: 0.92 }}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[22px] text-[#0F0E0E] hover:bg-[#6B6B59]/10 transition-colors cursor-pointer"
          >
            {isOpen ? <LuX /> : <LuText />}
          </motion.button>
        </div>

        {/* ── Mobile menu panel ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden bg-[#FCFCFD]/98 backdrop-blur-xl border-b border-[#6B6B59]/10"
            >
              <div className="px-5 pt-3 pb-7 flex flex-col gap-2 font-dm">
                {navigation.map((item, idx) => {
                  const isActive = pathname === item.path;
                  return (
                    <motion.div
                      key={item.name}
                      initial={
                        reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { delay: 0.05 + idx * 0.05, duration: 0.22 }
                      }
                    >
                      <Link
                        href={item.path}
                        onClick={handleLinkClick}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-base no-underline transition-colors ${
                          isActive
                            ? "bg-[#6B6B59]/10 text-[#313130] font-semibold"
                            : "text-[#666664] hover:bg-[#6B6B59]/5 hover:text-[#0F0E0E] font-medium"
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6B6B59]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.22 }}
                  className="pt-3 mt-1 border-t border-[#6B6B59]/10"
                >
                  <Link
                    href="/contact"
                    onClick={handleLinkClick}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#141413] text-white text-[15px] font-medium no-underline shadow-sm active:scale-[0.99] transition-transform"
                  >
                    <span>Let's Talk</span>
                    <LuArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SafeMotion>
    </>
  );
};

export default Navbar;
