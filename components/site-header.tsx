"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50 pointer-events-none">
      <nav
        aria-label="Main navigation"
        className="pointer-events-auto relative flex flex-col w-full md:w-[86%] lg:w-[70%] xl:w-[55%] max-w-4xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-lg"
      >
        <div className="flex items-center justify-between md:justify-center gap-4 lg:gap-6 px-5 sm:px-7 py-2.5 h-[72px]">
          {/* SkillKwiz icon + Aardvark Cafe name + GardensC tagline merged directly on #335f92 */}
          <Link
            href="/"
            prefetch={true}
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-md"
            aria-label="SkillKwiz - How much do you know?"
          >
            <Image
              src="/images/logo-icon-tight.png"
              alt=""
              width={84}
              height={53}
              priority
              className="h-[36px] sm:h-[40px] w-auto object-contain"
            />
            <div className="flex flex-col items-start justify-center gap-[3px]">
              <Image
                src="/images/skillkwiz-wordmark-white.png"
                alt="SkillKwiz"
                width={248}
                height={35}
                priority
                className="h-[16px] sm:h-[18px] w-auto object-contain"
              />
              <Image
                src="/images/skillkwiz-tagline-white.png"
                alt="How much do you know?"
                width={260}
                height={25}
                priority
                className="h-[10px] sm:h-[11px] w-auto object-contain opacity-95"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  className={`relative group py-3 px-3 lg:px-4 text-sm lg:text-base whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-1.5 h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transition-transform duration-300 origin-left ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center pb-4 px-4 border-t border-white/15">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative group py-3 text-base w-full text-center transition-colors ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`block mx-auto mt-1 h-0.5 w-20 bg-gradient-to-r from-blue-400 to-yellow-400 transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );
}
