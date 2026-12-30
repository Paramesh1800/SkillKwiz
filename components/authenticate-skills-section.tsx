"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { RotateCcw } from "lucide-react";

const cards = [
  {
    id: 0,
    src: "/images/homepage/skills_6.png",
    alt: "Professional evaluating technical workflows on digital screens",
    caption: "Structured Benchmarking",
    borderActive: "border-[#2a8bea]",
    highlightSet: 0,
    // Starts stacked near center, splashes outward to far-left
    collapsedDesktop: { x: "265%", y: "-8%", rotate: -10, scale: 0.72 },
    collapsedMobile: { x: "55%", y: "65%", rotate: -8, scale: 0.78 },
    expanded: (active: number) => ({
      x: "0%",
      y: active === 0 ? -10 : 8,
      rotate: active === 0 ? -5 : -7,
      scale: active === 0 ? 1.04 : 0.96,
    }),
    imgClass: "object-cover",
    zCollapsed: 10,
  },
  {
    id: 1,
    src: "/images/homepage/skills_5.png",
    alt: "Professional completing a digital tablet skill assessment",
    caption: "Practical Evaluations",
    borderActive: "border-[#f73c5c]",
    highlightSet: 1,
    // Starts stacked near center, splashes outward to inner-left
    collapsedDesktop: { x: "160%", y: "8%", rotate: 7, scale: 0.76 },
    collapsedMobile: { x: "-55%", y: "65%", rotate: 8, scale: 0.78 },
    expanded: (active: number) => ({
      x: "0%",
      y: active === 1 ? -10 : 12,
      rotate: active === 1 ? 3 : 5,
      scale: active === 1 ? 1.04 : 0.96,
    }),
    imgClass: "object-cover",
    zCollapsed: 20,
  },
  {
    id: 2,
    src: "/images/homepage/futurism-perspective-digital-nomads-lifestyle 1.png",
    alt: "Software engineer focused on a coding assessment at a laptop",
    caption: "Real-World Scenarios",
    borderActive: "border-[#ff9d00]",
    highlightSet: 0,
    // Starts stacked near center, splashes outward to inner-right
    collapsedDesktop: { x: "-160%", y: "-8%", rotate: -7, scale: 0.76 },
    collapsedMobile: { x: "55%", y: "-65%", rotate: -8, scale: 0.78 },
    expanded: (active: number) => ({
      x: "0%",
      y: active === 0 ? -10 : 12,
      rotate: active === 0 ? -3 : -5,
      scale: active === 0 ? 1.04 : 0.96,
    }),
    imgClass: "object-cover",
    zCollapsed: 20,
  },
  {
    id: 3,
    src: "/images/homepage/skills_4.png",
    alt: "Business professional reviewing analytics at a workstation",
    caption: "Verified Reports",
    borderActive: "border-[#48caed]",
    highlightSet: 1,
    // Starts stacked near center, splashes outward to far-right
    collapsedDesktop: { x: "-265%", y: "8%", rotate: 10, scale: 0.72 },
    collapsedMobile: { x: "-55%", y: "-65%", rotate: 8, scale: 0.78 },
    expanded: (active: number) => ({
      x: "0%",
      y: active === 1 ? -10 : 8,
      rotate: active === 1 ? 5 : 7,
      scale: active === 1 ? 1.04 : 0.96,
    }),
    imgClass: "object-cover scale-[1.18]",
    zCollapsed: 10,
  },
];

const copySets = [
  {
    id: 0,
    label: "Technical Assessment",
    description:
      "SkillKwiz benchmarks professionals accurately in their chosen fields. Our secure testing centers deliver authenticated assessments, giving you instant access to verified reports—eliminating lengthy preliminary technical interviews.",
  },
  {
    id: 1,
    label: "Verified Skills",
    description:
      "Every candidate is verified through multi-layered identity checks and evaluated across role-specific skills so hiring teams can shortlist top talent based on objective proof rather than guesswork.",
  },
];

export default function AuthenticateSkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.25, once: false });

  const [activeIndex, setActiveIndex] = useState(0);
  const [splashed, setSplashed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const replayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Trigger dramatic center -> 4-parts splash whenever scrolled into view
  useEffect(() => {
    if (isInView) {
      const t = setTimeout(() => setSplashed(true), 180);
      return () => clearTimeout(t);
    }
    setSplashed(false);
  }, [isInView]);

  useEffect(() => {
    return () => {
      if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    };
  }, []);

  const triggerReplay = (nextIndex?: number) => {
    if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    setSplashed(false);
    replayTimerRef.current = setTimeout(() => {
      if (typeof nextIndex === "number") setActiveIndex(nextIndex);
      setSplashed(true);
    }, 480);
  };

  const renderCard = (card: (typeof cards)[number]) => {
    const isHighlighted = activeIndex === card.highlightSet;
    const collapsedState = isDesktop
      ? card.collapsedDesktop
      : card.collapsedMobile;
    const target = splashed ? card.expanded(activeIndex) : collapsedState;

    return (
      <motion.button
        key={card.id}
        type="button"
        onClick={() => triggerReplay(card.highlightSet)}
        initial={collapsedState}
        animate={target}
        whileHover={
          splashed
            ? { scale: 1.08, rotate: 0, y: -14, zIndex: 30 }
            : undefined
        }
        transition={{
          type: "spring",
          stiffness: splashed ? 120 : 180,
          damping: splashed ? 15 : 22,
          mass: 0.85,
          delay: splashed ? Math.abs(card.id - 1.5) * 0.06 : 0,
        }}
        style={{
          zIndex: splashed ? (isHighlighted ? 22 : 15) : card.zCollapsed,
        }}
        className={`relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 bg-slate-900 focus:outline-none transform-gpu ${
          isHighlighted && splashed ? card.borderActive : "border-white"
        }`}
      >
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="(max-width: 1024px) 44vw, 18vw"
          className={card.imgClass}
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-left text-xs font-medium text-white">
          {card.caption}
        </span>
      </motion.button>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-to-b from-white via-[#f7faff] to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left 2 Cards (splash outward from center to far-left & inner-left) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            {renderCard(cards[0])}
            {renderCard(cards[1])}
          </div>

          {/* Center Copy (emerges right as the 4 cards burst outward) */}
          <motion.div
            animate={{
              scale: splashed ? 1 : 0.86,
              opacity: splashed ? 1 : 0.25,
            }}
            transition={{
              duration: 0.45,
              delay: splashed ? 0.12 : 0,
              ease: "easeOut",
            }}
            className="lg:col-span-4 text-center px-2 relative z-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] leading-tight mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed min-h-[112px]">
              {copySets[activeIndex].description}
            </p>

            {/* Interactive Controls + Replay Splash */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {copySets.map((set, idx) => (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => triggerReplay(idx)}
                  aria-label={`Highlight ${set.label}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    activeIndex === idx
                      ? "bg-[#00418d] text-white shadow-sm"
                      : "bg-blue-50 text-[#00418d] hover:bg-blue-100"
                  }`}
                >
                  {set.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => triggerReplay()}
                aria-label="Replay splash animation"
                title="Replay splash animation"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#00418d] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Replay
              </button>
            </div>
          </motion.div>

          {/* Right 2 Cards (splash outward from center to inner-right & far-right) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            {renderCard(cards[2])}
            {renderCard(cards[3])}
          </div>
        </div>
      </div>
    </section>
  );
}
