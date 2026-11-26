"use client";

import { Check, Eye, Star } from "lucide-react";

const WHAT_YOU_GET = [
  "Custom website tailored to your goals",
  "Fast-loading & SEO-optimized designs",
  "Cross-device responsiveness",
  "Secure & scalable websites",
  "Ongoing support and maintenance",
];

const OUR_VISION = [
  "To empower Nigerian brands with world-class digital solutions.",
  "To craft digital experiences that drive growth and results.",
  "To raise the standard of design and development in Africa.",
];

const INDUSTRIES = [
  "Real Estate & Property Brands",
  "Fashion & Lifestyle Startups",
  "Tech & SaaS Companies",
  "NGOs & Educational Platforms",
  "Personal Brands & Creatives",
];

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#F9F9F8] py-16 text-neutral-900 md:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <div
            className="mx-auto h-[2px] w-7 rounded-full bg-[#FF6B00]"
            aria-hidden="true"
          />
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl lg:text-[36px]">
            Why <span className="text-[#FF6B00]">Choose Us</span>
          </h2>
          <p className="mt-1.5 text-xs font-medium text-neutral-500 sm:text-sm">
            Website Development in Nigeria
          </p>
        </div>

        {/* Two Cards: What You Get & Our Vision */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12">
          {/* Left Card: What You Get */}
          <div className="rounded-xl border border-neutral-200/80 bg-[#FCFCFB] p-7 shadow-[0_2px_14px_rgba(0,0,0,0.02)] transition-colors hover:border-orange-200 sm:p-9">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5B084]/80 bg-[#FFF8F4] text-[#FF6B00]">
                <Star className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <h3 className="text-lg font-bold tracking-tight text-[#1E2530] sm:text-xl">
                What You Get
              </h3>
            </div>

            <ul className="mt-6 space-y-4">
              {WHAT_YOU_GET.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-neutral-600 sm:text-[15px]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Card: Our Vision */}
          <div className="rounded-xl border border-neutral-200/80 bg-[#FCFCFB] p-7 shadow-[0_2px_14px_rgba(0,0,0,0.02)] transition-colors hover:border-orange-200 sm:p-9">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5B084]/80 bg-[#FFF8F4] text-[#FF6B00]">
                <Eye className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <h3 className="text-lg font-bold tracking-tight text-[#1E2530] sm:text-xl">
                Our Vision
              </h3>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
              {OUR_VISION.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Industries We Work With */}
        <div className="mt-14 text-center md:mt-16">
          <div
            className="mx-auto h-[2px] w-7 rounded-full bg-[#FF6B00]"
            aria-hidden="true"
          />
          <h3 className="mt-3 text-xl font-bold tracking-tight text-[#1E2530] sm:text-2xl lg:text-[28px]">
            Industries <span className="text-[#FF6B00]">We Work With</span>
          </h3>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {INDUSTRIES.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-neutral-200/90 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-2xs transition-colors hover:border-orange-200 hover:text-[#FF6B00] sm:text-[13px]"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

