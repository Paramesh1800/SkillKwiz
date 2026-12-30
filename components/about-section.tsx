import Image from "next/image";
import Link from "next/link";
import AboutVideoPlayer from "@/components/about-video-player";

const pillars = [
  {
    title: "OUR VISION",
    icon: "/images/aboutpage/eye.png",
    alt: "Our Vision",
    description:
      "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    icon: "/images/aboutpage/mission.png",
    alt: "Our Mission",
    description:
      "To deliver secure, accurate, and accessible skill evaluations that help organizations identify verified capabilities and save valuable hiring time.",
  },
  {
    title: "OUR PURPOSE",
    icon: "/images/aboutpage/purpose.png",
    alt: "Our Purpose",
    description:
      "To create lasting value for candidates and employers alike by building a fair, transparent, and merit-driven talent ecosystem.",
  },
];

interface AboutSectionProps {
  isStandalonePage?: boolean;
}

export default function AboutSection({
  isStandalonePage = false,
}: AboutSectionProps) {
  const Heading = isStandalonePage ? "h1" : "h2";
  const signUpHref = isStandalonePage ? "/services?mode=signup" : "#services";

  return (
    <div className="bg-white">
      {/* Hero Section - Smooth GPU animated network backdrop & floating globe (zero video lag) */}
      <section className="relative w-full bg-[#001a4d] text-white overflow-hidden">
        <Image
          src="/images/homepage/why_choose_banner_2.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-90 z-0 animate-hero-pan transform-gpu"
        />
        <div className="absolute inset-0 bg-[#00286b]/45 z-0" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-25 pointer-events-none hidden md:flex items-center justify-end">
          <Image
            src="/images/homepage/home_globe.png"
            alt=""
            width={420}
            height={420}
            className="w-auto h-full object-contain animate-float transform-gpu"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-28 pb-12 md:pt-32 md:pb-16 relative z-10 text-center">
          <Heading className="text-4xl md:text-5xl font-bold mb-4">
            ELEVATE YOUR BUSINESS
          </Heading>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-blue-100 mb-6">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <Link
            href={signUpHref}
            className="inline-flex items-center justify-center bg-[#f73e5d] hover:bg-[#e12d4d] text-white px-8 py-3 rounded-md font-semibold shadow-md transition-all"
          >
            Sign Up
          </Link>
        </div>
      </section>

      {/* Vision / Mission / Purpose Cards - Smooth GPU icon animations */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-5">
          {pillars.map((item, idx) => (
            <div
              key={item.title}
              className="group bg-white hover:bg-[#00418d] hover:-translate-y-1.5 border border-slate-100 transition-all duration-300 p-6 rounded-xl shadow-md hover:shadow-xl flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-blue-50/70 group-hover:bg-white flex items-center justify-center mb-3 p-2 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={item.icon}
                  alt={item.alt}
                  width={96}
                  height={96}
                  className={`w-20 h-20 object-contain ${
                    idx === 0
                      ? "animate-icon-bob"
                      : idx === 1
                      ? "animate-icon-bob-delay-1"
                      : "animate-icon-bob-delay-2"
                  }`}
                />
              </div>
              <h3 className="text-[#00418d] font-bold text-lg group-hover:text-white transition-colors duration-300 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 group-hover:text-blue-50 transition-colors duration-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="w-full bg-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them with
                accuracy and integrity so organizations can hire and develop
                talent confidently.
              </p>
              <blockquote className="border-l-4 border-[#f73e5d] pl-4 text-sm italic text-slate-700 mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value.&rdquo;
              </blockquote>
              <p className="text-sm font-medium text-[#00418d]">
                — Venugopal B A
                <span className="block text-xs font-normal text-slate-500">
                  CEO, SkillKwiz
                </span>
              </p>
            </div>

            <div className="md:col-span-6 flex items-center justify-center gap-3 sm:gap-4">
              <div className="relative w-24 sm:w-32 h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-24 sm:w-32 h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg animate-float-delay-1">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Team unity"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-24 sm:w-32 h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md animate-float-delay-2">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Team working together"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-slate-50/70 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className="md:col-span-4 lg:col-span-3 max-w-xs mx-auto w-full">
              <div className="rounded-xl overflow-hidden shadow-lg bg-[#f73e5d]">
                <div className="p-3 pb-0">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded-t-lg object-cover"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-2.5 font-bold text-lg">
                  CEO
                </div>
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-9 space-y-4">
              <h2 className="text-2xl font-bold text-[#00418d]">
                Venugopal B A
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-slate-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-white py-10">
        <div className="max-w-5xl mx-auto px-6">
          <AboutVideoPlayer />
        </div>
      </section>
    </div>
  );
}
