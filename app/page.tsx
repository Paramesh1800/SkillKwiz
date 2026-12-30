import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Layers, FileCheck2, ArrowRight } from "lucide-react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

const heroHighlights = [
  { icon: Layers, label: "3,000+ Assessments" },
  { icon: ShieldCheck, label: "Biometric Proctoring" },
  { icon: FileCheck2, label: "Instant Reports" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Section - Instant dark navy fallback + poster eliminates white flash while video loads */}
      <section className="relative w-full bg-[#001a4d] text-white overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/homepage/why_choose_banner_2.png"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/25 backdrop-blur-sm border border-white/20 text-[#f6c648] text-xs sm:text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-[#f6c648]" />
                SkillKwiz – Verified Skills, Simplified Hiring
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.12] mb-5 drop-shadow-md">
                Assessments in{" "}
                <span className="text-[#48caed]">Secure Centers</span>
              </h1>

              <p className="text-white/95 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 drop-shadow">
                Evaluate real candidate capabilities in proctored, authenticated
                environments. Get instant percentile-scored reports and eliminate
                lengthy preliminary technical interviews.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                <Link
                  href="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#f73e5d] hover:bg-[#e12d4d] text-white px-8 py-3.5 rounded-full font-semibold shadow-lg transition-all"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/35 text-white px-8 py-3.5 rounded-full font-semibold transition-all"
                >
                  Learn More
                </Link>
              </div>

              {/* Clean Aligned Trust Highlights */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-6 border-t border-white/25">
                {heroHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 text-sm text-white whitespace-nowrap drop-shadow-sm"
                    >
                      <Icon className="w-4 h-4 text-[#f6c648] shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Visual Column - Original floating animated globe directly on video */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network"
                width={440}
                height={440}
                unoptimized
                priority
                className="w-72 sm:w-80 md:w-96 lg:w-[420px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Slide Banner Carousel Section */}
      <section className="py-14 sm:py-16 bg-[#f7faff] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
            How SkillKwiz Works
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            From our extensive skill library to authenticated center-based
            testing and verified hiring reports.
          </p>
        </div>
        <LetterCarousel />
      </section>

      {/* Rest of Home Page Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
