"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const cardSets = [
  {
    id: 0,
    label: "Technical Assessment",
    leftPrimary: {
      src: "/images/homepage/skills_6.png",
      alt: "Professional evaluating technical workflows on digital screens",
      caption: "Structured Benchmarking",
    },
    leftSecondary: {
      src: "/images/homepage/skills_5.png",
      alt: "Professional completing a digital tablet skill assessment",
      caption: "Practical Evaluations",
    },
    rightPrimary: {
      src: "/images/homepage/futurism-perspective-digital-nomads-lifestyle 1.png",
      alt: "Software engineer focused on a coding assessment at a laptop",
      caption: "Real-World Scenarios",
    },
    rightSecondary: {
      src: "/images/homepage/skills_4.png",
      alt: "Business professional reviewing analytics at a workstation",
      caption: "Verified Reports",
    },
    description:
      "SkillKwiz benchmarks professionals accurately in their chosen fields. Our secure testing centers deliver authenticated assessments, giving you instant access to verified reports—eliminating lengthy preliminary technical interviews.",
  },
  {
    id: 1,
    label: "Verified Skills",
    leftPrimary: {
      src: "/images/homepage/skills_5.png",
      alt: "Professional completing a digital tablet skill assessment",
      caption: "Practical Evaluations",
    },
    leftSecondary: {
      src: "/images/homepage/skills_6.png",
      alt: "Professional evaluating technical workflows on digital screens",
      caption: "Structured Benchmarking",
    },
    rightPrimary: {
      src: "/images/homepage/skills_4.png",
      alt: "Business professional reviewing analytics at a workstation",
      caption: "Verified Reports",
    },
    rightSecondary: {
      src: "/images/homepage/futurism-perspective-digital-nomads-lifestyle 1.png",
      alt: "Software engineer focused on a coding assessment at a laptop",
      caption: "Real-World Scenarios",
    },
    description:
      "Every candidate is verified through multi-layered identity checks and evaluated across role-specific skills so hiring teams can shortlist top talent based on objective proof rather than guesswork.",
  },
];

export default function AuthenticateSkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered]);

  const active = cardSets[activeIndex];

  return (
    <section
      className="py-16 md:py-20 bg-gradient-to-b from-white via-[#f7faff] to-white overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Pair - Both images side-by-side offset so BOTH are clearly visible */}
          <motion.div
            initial={{ x: -16 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 grid grid-cols-2 gap-4 items-center"
          >
            <motion.button
              type="button"
              onClick={() => setActiveIndex(0)}
              animate={{
                y: activeIndex === 0 ? -8 : 8,
                scale: activeIndex === 0 ? 1.04 : 0.96,
                rotate: activeIndex === 0 ? -3 : -6,
              }}
              whileHover={{ scale: 1.06, rotate: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className={`relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 bg-slate-900 focus:outline-none ${
                activeIndex === 0 ? "border-[#2a8bea]" : "border-white"
              }`}
            >
              <Image
                src={cardSets[0].leftPrimary.src}
                alt={cardSets[0].leftPrimary.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 18vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-left text-xs font-medium text-white">
                {cardSets[0].leftPrimary.caption}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setActiveIndex(1)}
              animate={{
                y: activeIndex === 1 ? -8 : 10,
                scale: activeIndex === 1 ? 1.04 : 0.96,
                rotate: activeIndex === 1 ? 3 : 6,
              }}
              whileHover={{ scale: 1.06, rotate: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className={`relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 bg-slate-900 focus:outline-none ${
                activeIndex === 1 ? "border-[#f73c5c]" : "border-white"
              }`}
            >
              <Image
                src={cardSets[0].leftSecondary.src}
                alt={cardSets[0].leftSecondary.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 18vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-left text-xs font-medium text-white">
                {cardSets[0].leftSecondary.caption}
              </span>
            </motion.button>
          </motion.div>

          {/* Center Content */}
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 text-center px-2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] leading-tight mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <motion.p
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-slate-600 text-sm sm:text-base leading-relaxed min-h-[112px]"
            >
              {active.description}
            </motion.p>

            {/* Interactive Controls */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {cardSets.map((set, idx) => (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Highlight ${set.label}`}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    activeIndex === idx
                      ? "bg-[#00418d] text-white shadow-sm"
                      : "bg-blue-50 text-[#00418d] hover:bg-blue-100"
                  }`}
                >
                  {set.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Pair - Both images side-by-side offset so BOTH are clearly visible */}
          <motion.div
            initial={{ x: 16 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 grid grid-cols-2 gap-4 items-center"
          >
            <motion.button
              type="button"
              onClick={() => setActiveIndex(0)}
              animate={{
                y: activeIndex === 0 ? -8 : 10,
                scale: activeIndex === 0 ? 1.04 : 0.96,
                rotate: activeIndex === 0 ? -2 : -5,
              }}
              whileHover={{ scale: 1.06, rotate: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className={`relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 bg-slate-900 focus:outline-none ${
                activeIndex === 0 ? "border-[#ff9d00]" : "border-white"
              }`}
            >
              <Image
                src={cardSets[0].rightPrimary.src}
                alt={cardSets[0].rightPrimary.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 18vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-left text-xs font-medium text-white">
                {cardSets[0].rightPrimary.caption}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setActiveIndex(1)}
              animate={{
                y: activeIndex === 1 ? -8 : 8,
                scale: activeIndex === 1 ? 1.04 : 0.96,
                rotate: activeIndex === 1 ? 3 : 6,
              }}
              whileHover={{ scale: 1.06, rotate: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className={`relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 bg-slate-900 focus:outline-none ${
                activeIndex === 1 ? "border-[#48caed]" : "border-white"
              }`}
            >
              <Image
                src={cardSets[0].rightSecondary.src}
                alt={cardSets[0].rightSecondary.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 18vw"
                className="object-cover scale-[1.18]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-left text-xs font-medium text-white">
                {cardSets[0].rightSecondary.caption}
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
