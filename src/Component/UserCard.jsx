"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useSafeReducedMotion } from "../utils/motionVariants";
import images from "../data/images";

const UserCard = () => {
  const [hover, setHover] = useState(false);
  const reduce = useSafeReducedMotion();
  const Container = reduce ? "div" : motion.div;
  const AvatarContainer = reduce ? "div" : motion.div;
  const containerProps = reduce
    ? {
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
        className: "flex gap-2 justify-center items-center",
      }
    : {
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
        className: "flex gap-2 justify-center items-center",
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.5, type: "spring", stiffness: 100 },
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
      };
  const avatarProps = reduce
    ? { className: "absolute inset-0 translate-y-1" }
    : {
        className: "absolute inset-0",
        animate: hover ? { scale: 1.25, y: "10%" } : { scale: 1, y: "10%" },
        transition: { duration: 0.15, ease: "easeInOut" },
      };

  return (
    <Container {...containerProps}>
      <div className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full relative overflow-hidden liner">
        <AvatarContainer {...avatarProps}>
          <Image
            src={images.Profiler1}
            alt="Profile image"
            fill
            sizes="56px"
            className="object-cover"
          />
        </AvatarContainer>
      </div>
      <div className="flex flex-col">
        {reduce ? (
          <h6 className="text-dark text-[15px] font-semibold sm:text-[16px]">
            Muktar Adamu
          </h6>
        ) : (
          <motion.h6
            className="text-dark text-[15px] font-semibold sm:text-[16px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            Muktar Adamu
          </motion.h6>
        )}
        {reduce ? (
          <p className="text-xs text-[#959595] flex gap-0.5 items-center">
            <span className="w-3 h-3 rounded-full bg-[#089F3E]" />
            Available at Work
          </p>
        ) : (
          <motion.p
            className="text-xs text-[#959595] flex gap-0.5 items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.3 }}
          >
            <motion.span
              className="w-3 h-3 rounded-full bg-[#089F3E] pulse-dot"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            Available at Work
          </motion.p>
        )}
      </div>
    </Container>
  );
};

export default UserCard;
