"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SafeMotion from "../utils/SafeMotion";
import images from "../data/images";
import { VscDash } from "react-icons/vsc";
import { LuChevronRight } from "react-icons/lu";
import {
  container,
  item,
  fadeInLeft,
  fadeInRight,
  fadeInUp,
  scaleIn,
  useSafeReducedMotion,
} from "../utils/motionVariants";

// Height of the fixed header, so the target section isn't hidden under it
const HEADER_OFFSET = 94;

const Hero = () => {
  const reduce = useSafeReducedMotion();

  const scrollToWork = (event) => {
    const target = document.getElementById("work");
    if (!target) return; // no #work on this page: let the browser handle the hash
    event.preventDefault();
    const top =
      target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <SafeMotion
      as="section"
      motionProps={{
        initial: reduce ? undefined : "hidden",
        animate: reduce ? undefined : "visible",
        variants: container,
      }}
      aria-label="Hero"
      className="mx-auto mt-16 flex w-full max-w-[1200px] flex-col gap-6 px-5 pb-8 pt-3 sm:gap-7 sm:px-6 sm:pt-8 md:px-10 lg:gap-8 lg:pt-12 xl:px-16"
    >
      {/* Top */}
      <div className="flex flex-col-reverse gap-4 md:flex-row md:items-end md:justify-between md:gap-10 lg:gap-14 xl:gap-20">
        {/* Left: headline + description */}
        <motion.div
          className="flex flex-1 flex-col gap-4"
          variants={reduce ? undefined : fadeInLeft}
        >
          <motion.h1
            className="text-balance font-display text-[2.375rem] font-semibold leading-[1.2] tracking-tight text-[#0F0E0E] sm:text-[2.5rem] md:text-5xl"
            variants={reduce ? undefined : item}
          >
            Architecting{" "}
            <span className="text-[#808080]">
              Usable Products From Pixel To Pipeline.
            </span>
          </motion.h1>

          <motion.p
            className="max-w-xl text-[15px] leading-relaxed text-zinc-700 sm:text-base"
            variants={reduce ? undefined : item}
            transition={reduce ? { duration: 0 } : { delay: 0.18 }}
          >
            I am a hybrid creator who bridges the gap between vision and
            reality. As both a Software Developer and Product Designer, I own
            the full journey from the initial concept to the final, functional
            product.
          </motion.p>
        </motion.div>

        {/* Right: greeting + role */}
        <motion.div
          className="flex shrink-0 flex-col gap-1.5 md:min-w-[240px] md:pb-4 lg:min-w-[300px] lg:pb-6 xl:min-w-[340px]"
          variants={reduce ? undefined : fadeInRight}
        >
          <motion.p
            className="relative inline-block self-start min-w-fit text-base font-medium text-zinc-600"
            variants={reduce ? undefined : scaleIn}
          >
            {images?.vector_curve && (
              <Image
                src={images.vector_curve}
                alt=""
                aria-hidden="true"
                width={images.vector_curve.width}
                height={images.vector_curve.height}
                className="pointer-events-none absolute -left-1.5 -top-[18px] h-[33px] w-[44px] sm:-top-5 sm:h-[37px] sm:w-[50px]"
              />
            )}
            Hi there, I&apos;m{" "}
            <span className="font-semibold text-zinc-900 underline decoration-zinc-400/60 decoration-[0.1em] underline-offset-4">
              Muktar
            </span>
            ,
          </motion.p>

          <motion.div
            className="relative self-start"
            variants={reduce ? undefined : item}
          >
            <p className="text-base leading-normal text-zinc-600">
              A{" "}
              <span className="font-semibold text-zinc-900">
                Software Engineer
              </span>{" "}
              and{" "}
              <span className="font-semibold text-zinc-900">
                UI/UX Designer
              </span>
              .
            </p>
            {images?.underline && (
              <Image
                src={images.underline}
                alt=""
                aria-hidden="true"
                width={images.underline.width}
                height={images.underline.height}
                className="block h-5 w-40 -translate-y-1 pl-3"
              />
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Hairline divider */}
      <div className="h-px w-full bg-zinc-200" aria-hidden="true" />

      {/* Bottom: project link + date range */}
      <motion.div
        className="flex w-full items-center justify-between gap-4"
        variants={reduce ? undefined : fadeInUp}
      >
        <a
          href="#work"
          onClick={scrollToWork}
          className="group -ml-3 inline-flex min-h-[44px] touch-manipulation items-center gap-1 rounded-full px-3 text-sm font-semibold text-zinc-900 transition-colors duration-150 [-webkit-tap-highlight-color:transparent] hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 active:scale-[0.98] sm:text-base motion-reduce:transition-none motion-reduce:active:scale-100"
        >
          Selected Projects
          <LuChevronRight
            size={20}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </a>

        <p className="flex items-center gap-1 text-sm font-medium tabular-nums sm:text-base">
          <span className="text-zinc-500">From 2025</span>
          <VscDash aria-hidden="true" className="text-zinc-400" />
          <span className="text-zinc-900">Present</span>
        </p>
      </motion.div>
    </SafeMotion>
  );
};

export default React.memo(Hero);
