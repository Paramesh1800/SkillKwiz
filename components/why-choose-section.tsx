"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const reasons = [
  {
    title: "Skill Library",
    icon: "/images/homepage/books.png",
    alt: "Skill Library icon",
    description:
      "Access our extensive library of over 3,000 skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    restRotate: -3,
    restY: 8,
    accent: "hover:ring-2 hover:ring-[#48caed]",
  },
  {
    title: "Secure Testing",
    icon: "/images/homepage/guard.png",
    alt: "Secure Testing icon",
    description:
      "Testing is performed in secure, content-aware centers. Candidates are authenticated through government ID and multi-layer biometric verification validated throughout the test.",
    restRotate: 0,
    restY: -6,
    accent: "hover:ring-2 hover:ring-[#f6c648]",
  },
  {
    title: "Flexible Pricing",
    icon: "/images/homepage/dollar.png",
    alt: "Flexible Pricing icon",
    description:
      "Our pricing scales with your needs. Pay only for what you use with our credit-based model, or choose an Enterprise plan with unlimited testing and custom features.",
    restRotate: 3,
    restY: 8,
    accent: "hover:ring-2 hover:ring-[#f73c5c]",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 md:py-20 text-white relative overflow-hidden bg-[#001a4d]">
      {/* Continuous Background Banner */}
      <div className="absolute inset-0">
        <img
          src="/images/homepage/why_choose_banner_2.jpg"
          alt=""
          className="w-full h-full object-cover opacity-90"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a4d]/55 via-[#00286b]/45 to-[#001a4d]/75" />
      </div>

      {/* Subtle Globe Watermark Behind Bottom CTA */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md opacity-25 pointer-events-none">
        <img
          src="/images/homepage/home_globe.png"
          alt=""
          className="w-full h-auto"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="max-w-2xl mx-auto text-blue-100 text-sm sm:text-base">
            Discover our unique value propositions designed to enhance your
            recruitment strategy and experience the difference SkillKwiz makes
            in your organization.
          </p>
        </motion.div>

        {/* 3 Cards - Zero overlap, full legible text, smooth fan/hover animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-14">
          {reasons.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{
                y: 22,
                rotate: index === 0 ? -6 : index === 2 ? 6 : 0,
              }}
              whileInView={{
                y: card.restY,
                rotate: card.restRotate,
              }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{
                y: -12,
                rotate: 0,
                scale: 1.03,
                zIndex: 30,
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
                delay: index * 0.08,
              }}
              className={`relative bg-white rounded-2xl p-6 sm:p-7 text-slate-800 shadow-2xl flex flex-col items-center text-center cursor-default ${card.accent}`}
            >
              <div className="w-20 h-20 bg-[#e6f1ff] rounded-full flex items-center justify-center overflow-hidden mb-5 shadow-inner shrink-0">
                <img
                  src={card.icon}
                  alt={card.alt}
                  className={`w-14 h-14 object-contain ${
                    index === 0
                      ? "animate-icon-bob"
                      : index === 1
                      ? "animate-icon-bob-delay-1"
                      : "animate-icon-bob-delay-2"
                  }`}
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-3">
                {card.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="text-center pt-4"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-7 text-blue-100 text-sm sm:text-base">
            Take the first step towards transforming your hiring process. Make
            selections backed by our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f6c648] hover:bg-[#eab308] text-[#001a4d] font-semibold px-8 py-3 rounded-full shadow-lg transition-all"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
