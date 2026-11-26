"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Laptop } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiPython,
  SiNodedotjs,
  SiPostgresql,
} from "react-icons/si";

const TECH_STACK = [
  { name: "React", icon: SiReact, colorClass: "text-[#087EA4]" },
  { name: "Next.js", icon: SiNextdotjs, colorClass: "text-neutral-900" },
  { name: "Python", icon: SiPython, colorClass: "text-[#3776AB]" },
  { name: "Node.js", icon: SiNodedotjs, colorClass: "text-[#339933]" },
  { name: "PostgreSQL", icon: SiPostgresql, colorClass: "text-[#336791]" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F9F9F8] py-16 text-neutral-900 scroll-mt-16 md:scroll-mt-[72px] md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro, Copy, Tech Pills, CTAs */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span
                className="h-[1.5px] w-6 bg-[#FF6B00]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                ABOUT ME
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl lg:text-[36px] xl:text-[40px] leading-tight">
              Meet{" "}
              <span className="text-[#FF6B00]">Emmanuel Chidubem</span>{" "}
              <span role="img" aria-label="developer">
                👨‍💻
              </span>
            </h2>

            {/* Copy */}
            <div className="mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px] lg:leading-[1.7]">
              <p>
                I&apos;m a Passionate Full-Stack Developer.With the Zeal and
                dedication of building Mordern web Applications.From your nice
                looking UI down to your Backend..Always feeling good when it
                comes to building Solutions for the Web.
              </p>
              <p>
                From personal brands to growing businesses, I help clients build
                meaningful online identities that attract, engage, and convert.
                Every project I handle is approached with precision and
                creativity — because good design should do more than just look
                good; it should deliver results.
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div
              className="mt-6 flex flex-wrap items-center gap-2.5"
              aria-label="Core technologies"
            >
              {TECH_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-2xs transition-colors hover:border-orange-200 sm:text-[13px]"
                  >
                    <Icon className={`h-3.5 w-3.5 ${tech.colorClass}`} />
                    <span>{tech.name}</span>
                  </span>
                );
              })}
            </div>

            {/* Action Links */}
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-[#FF6B00] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-orange-600 active:scale-[0.98]"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="#work"
                className="group inline-flex items-center gap-1.5 border-b border-neutral-800 pb-0.5 text-sm font-medium text-neutral-800 transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Tilted Portrait Card + Floating Badge + Handwritten Callout */}
          <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-start">
            <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[320px] lg:mx-0 lg:max-w-[330px]">
              {/* Soft Peach Backdrop Accent (Bottom-Left) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-5 h-[68%] w-[82%] rounded-2xl bg-[#FBE9DF]"
              />

              {/* Subtle Thin Orange Outline Frame (Top-Right) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 right-1 h-28 w-24 rounded-2xl border border-[#F5B084]/80"
              />

              {/* Portrait Container with Subtle 3D Tilt matching reference */}
              <div className="relative z-10 overflow-hidden rounded-2xl bg-neutral-200 shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:[transform:perspective(1000px)_rotateY(-7deg)]">
                <div className="relative aspect-[4/4.6] w-full">
                  <Image
                    src="/images/MGG.jpeg"
                    alt="Emmanuel Chidubem portrait"
                    fill
                    sizes="(max-width: 640px) 290px, 330px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Floating Info Badge (Bottom-Right) */}
              <div className="absolute -bottom-3 right-0 z-20 flex items-center gap-3 rounded-xl border border-neutral-100 bg-white px-4 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.08)] sm:-right-7">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E8] text-[#FF6B00]">
                  <Laptop className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-neutral-900 sm:text-[13px]">
                    Full-Stack Developer
                  </p>
                  <p className="mt-0.5 text-[11px] text-neutral-500">
                    FUTO &bull; 200 Level
                  </p>
                </div>
              </div>

              {/* Handwritten Callout: Build / Create / Solve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 -rotate-6 flex-col items-start select-none xl:flex"
                style={{ fontFamily: "'Caveat', 'Segoe Script', cursive" }}
              >
                <span className="text-[22px] font-medium leading-[1.1] text-neutral-500">
                  Build
                </span>
                <span className="text-[22px] font-medium leading-[1.1] text-neutral-500">
                  Create
                </span>
                <span className="text-[22px] font-medium leading-[1.1] text-neutral-500">
                  Solve
                </span>
                <svg
                  viewBox="0 0 64 10"
                  className="mt-1 h-2.5 w-14 text-[#FF6B00]"
                  fill="none"
                >
                  <path
                    d="M2 7C18 4 42 2.5 62 2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

