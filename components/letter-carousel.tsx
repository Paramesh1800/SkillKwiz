"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

interface CarouselSlide {
  step: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

const slides: CarouselSlide[] = [
  {
    step: "01",
    label: "Skill Library",
    title: "The World's Largest Skill Assessment Library",
    description:
      "Choose from over 3,000 technical, professional, and soft skill assessments tailored to evaluate candidates with accuracy and consistency.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Tested seal and stack of skill assessment books",
    ctaLabel: "Explore Assessments",
    ctaHref: "/services",
  },
  {
    step: "02",
    label: "Candidate Verification",
    title: "Authenticated Candidate Verification",
    description:
      "Every candidate is verified using government-approved identification — passports, driver's licences, tax IDs, and social security numbers — recorded on the report.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Government-issued ID verification for skill assessments",
    ctaLabel: "Learn More",
    ctaHref: "/about",
  },
  {
    step: "03",
    label: "Secure Centers",
    title: "Assessments in Secure Centers",
    description:
      "Tests run inside secure, content-aware testing centers around the world with multi-layer biometric checks validated throughout every session.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates completing proctored assessments in a secure center",
    ctaLabel: "Schedule a Test",
    ctaHref: "/services",
  },
  {
    step: "04",
    label: "Hiring Simplified",
    title: "Pick the Right Talent, Every Time",
    description:
      "Replace guesswork and lengthy technical interviews with verified percentile-scored reports so your team selects the standout candidate quickly.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting the best verified candidate from a lineup",
    ctaLabel: "Get Started",
    ctaHref: "/services",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Preload all 4 carousel images immediately so transitions are instant with zero lag
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new window.Image();
      img.src = slide.image;
    });
  }, []);

  // Automatically advance slides every 4 seconds (within 5 seconds)
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [currentSlide, nextSlide]);

  const active = slides[currentSlide];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Main Slide Card */}
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200/80">
        <div className="relative min-h-[440px] md:h-[380px] flex items-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center px-12 sm:px-16 py-8 pb-14 md:py-10 md:pb-14"
            >
              {/* Text Column */}
              <div className="md:col-span-6 text-center md:text-left flex flex-col items-center md:items-start">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#69226F] bg-purple-50 px-3 py-1 rounded-full mb-4">
                  {active.step} · {active.label}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#00418d] leading-tight mb-3">
                  {active.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 max-w-lg">
                  {active.description}
                </p>
                <Link
                  href={active.ctaHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#f73e5d] hover:bg-[#e12d4d] text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-sm transition-colors"
                >
                  {active.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Image Column - Clean white box, zero cropping */}
              <div className="md:col-span-6 flex items-center justify-center">
                <div className="relative w-full h-[210px] sm:h-[240px] md:h-[270px] rounded-xl bg-white overflow-hidden">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-contain p-3"
                    priority
                    loading="eager"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-slate-50 border border-slate-200 p-2 rounded-full shadow-md z-10 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-slate-50 border border-slate-200 p-2 rounded-full shadow-md z-10 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-[#00418d]" />
        </button>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 z-10">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.step}
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-slate-300 hover:bg-slate-400 w-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.label}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
