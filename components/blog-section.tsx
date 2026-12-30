"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { downloadDummyPdf } from "@/lib/download-dummy-file";

interface BlogPost {
  img: string;
  title: string;
  subtitle: string;
  filename: string;
  summary: string;
}

const featuredPosts: BlogPost[] = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    filename: "skillkwiz-why-upskilling-matters-2025.pdf",
    summary:
      "Continuous upskilling keeps professionals competitive as technologies evolve. Verified skill assessments help both employees and hiring managers measure progress accurately and target learning where it creates the highest impact.",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    filename: "skillkwiz-psychology-behind-gamification.pdf",
    summary:
      "Interactive challenges, instant feedback, and structured milestones improve engagement and long-term knowledge retention. Organizations pair gamified learning with objective assessments to track real capability growth.",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    filename: "skillkwiz-soft-vs-hard-skills.pdf",
    summary:
      "Technical proficiency opens the door, while communication, adaptability, and collaboration sustain long-term team performance. Modern hiring evaluates both dimensions together through balanced, role-specific assessments.",
  },
];

const secondaryPosts: BlogPost[] = [
  {
    img: "/images/blogpage/4.jpg",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    filename: "skillkwiz-top-10-tech-skills-2025.pdf",
    summary:
      "From cloud engineering and AI/ML fundamentals to cybersecurity and full-stack development, verified technical skills remain the strongest signal in competitive recruitment pipelines.",
  },
  {
    img: "/images/blogpage/5.jpg",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    filename: "skillkwiz-motivation-skill-development.pdf",
    summary:
      "Breaking goals into small, measurable checkpoints and validating progress through periodic assessments helps learners build lasting momentum and confidence.",
  },
];

const knowledgeArticles: BlogPost[] = [
  {
    img: "/images/blogpage/6.png",
    title: "The Future of Online Learning",
    subtitle: "Trends to Watch in 2025",
    filename: "skillkwiz-future-of-online-learning.pdf",
    summary:
      "Adaptive curricula, AI-assisted tutoring, and proctored remote or center-based certifications are reshaping how global talent builds and proves expertise.",
  },
  {
    img: "/images/blogpage/7.png",
    title: "5 Essential Skills to Boost Your Career in 2025",
    subtitle: "Career Growth Guide",
    filename: "skillkwiz-5-essential-career-skills-2025.pdf",
    summary:
      "Data literacy, problem solving, effective communication, cloud fluency, and continuous learning consistently rank among the most valuable workplace capabilities.",
  },
  {
    img: "/images/blogpage/8.png",
    title: "How Gamification Enhances Learning & Engagement",
    subtitle: "Engagement Insights",
    filename: "skillkwiz-gamification-engagement.pdf",
    summary:
      "Well-designed feedback loops increase completion rates and reduce fatigue during upskilling programs while keeping learners focused on mastery.",
  },
  {
    img: "/images/blogpage/1.png",
    title: "Building Verified Talent Pipelines",
    subtitle: "Hiring Benchmarks 2025",
    filename: "skillkwiz-verified-talent-pipelines.pdf",
    summary:
      "Replacing unstructured initial screening with authenticated assessments lowers time-to-hire and improves candidate quality across engineering and business teams.",
  },
  {
    img: "/images/blogpage/4.jpg",
    title: "The Power of Microlearning",
    subtitle: "Bite-Sized Mastery",
    filename: "skillkwiz-power-of-microlearning.pdf",
    summary:
      "Short, focused learning modules integrate naturally into busy schedules and pair seamlessly with targeted skill checks to confirm retention.",
  },
  {
    img: "/images/blogpage/2.png",
    title: "Revolutionizing the Way We Learn",
    subtitle: "AI & Skill Assessments",
    filename: "skillkwiz-revolutionizing-learning.pdf",
    summary:
      "Data-driven assessment insights enable organizations to personalize development plans and close critical capability gaps quickly.",
  },
];

function triggerArticleDownload(post: BlogPost) {
  downloadDummyPdf({
    filename: post.filename,
    title: post.title,
    subtitle: post.subtitle,
    sections: [
      { heading: "Article Summary", body: post.summary },
      {
        heading: "Key Takeaways",
        body: "1. Measure current competency levels with objective, authenticated assessments. 2. Focus training resources on verified skill gaps. 3. Use percentile-based reports to compare readiness fairly across teams and candidates.",
      },
      {
        heading: "Note",
        body: "This is a sample downloadable PDF resource provided by SkillKwiz for demonstration purposes.",
      },
    ],
  });
}

interface BlogSectionProps {
  isStandalonePage?: boolean;
}

export default function BlogSection({
  isStandalonePage = false,
}: BlogSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const Heading = isStandalonePage ? "h1" : "h2";

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index
        ? "w-40 sm:w-64 bg-[#00418d]"
        : "w-16 sm:w-24 bg-[#c3dfff]"
    }`;

  return (
    <section
      className={`w-full bg-white ${
        isStandalonePage ? "pt-28 pb-12" : "py-10 md:py-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Featured Blog Section */}
        <div className="mb-14">
          <Heading className="text-3xl md:text-4xl font-bold text-[#00418d] text-center mb-3">
            Mastering Knowledge &amp; Growth
          </Heading>
          <p className="text-center text-slate-600 max-w-3xl mx-auto mb-7">
            In a world of constant change, continuous learning is the key to
            success. Click any blue topic link below to download a sample guide.
          </p>

          <div className="flex justify-center gap-2 mb-8">
            {featuredPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post, index) => (
              <article
                key={post.filename}
                className="flex flex-col group rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-3"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative mb-4 overflow-hidden rounded-lg aspect-[16/10]">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {post.title}
                </h3>
                <button
                  type="button"
                  onClick={() => triggerArticleDownload(post)}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#00418d] hover:text-[#69226F] font-semibold hover:underline text-left w-fit"
                >
                  <span>{post.subtitle}</span>
                  <Download className="w-4 h-4 shrink-0" />
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {secondaryPosts.map((post) => (
            <article
              key={post.filename}
              className="flex flex-col h-full rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-4"
            >
              <div className="relative h-56 sm:h-60 mb-4 rounded-lg overflow-hidden">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {post.title}
              </h3>
              <button
                type="button"
                onClick={() => triggerArticleDownload(post)}
                className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#00418d] hover:text-[#69226F] font-semibold hover:underline text-left w-fit"
              >
                <span>{post.subtitle}</span>
                <Download className="w-4 h-4 shrink-0" />
              </button>
            </article>
          ))}
        </div>

        {/* Knowledge Articles */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-3">
            More Insights &amp; Articles
          </h2>
          <p className="max-w-4xl text-slate-600 mb-8">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and stay inspired with insights that empower you to
            achieve more in both your personal and professional journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {knowledgeArticles.map((post) => (
              <article
                key={post.filename}
                className="flex gap-4 p-3 rounded-xl border border-slate-100 hover:shadow-sm transition-shadow items-center"
              >
                <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => triggerArticleDownload(post)}
                    className="inline-flex items-center gap-1 text-sm text-[#00418d] hover:text-[#69226F] font-medium hover:underline mb-1 text-left"
                  >
                    <span>{post.subtitle}</span>
                    <Download className="w-3.5 h-3.5 shrink-0" />
                  </button>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {post.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
