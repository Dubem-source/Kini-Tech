"use client";

import Image from "next/image";
import Link from "next/link";
import { FaYoutube, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa6";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const socialLinks = [
    {
      name: "YouTube",
      icon: FaYoutube,
      href: "http://www.youtube.com/@dubemCodes",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/emmanuel-chidubem-m-663851377/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BIcg97LSoQ9GUoqDhobWjXg%3D%3D",
    },
    {
      name: "GitHub",
      icon: FaGithub,
      href: "https://github.com/Dubem-source",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      href: "https://wa.me/2347065968213?text=Hello%2C%20i%20am%20contacting%20you%20from%20your%20website.%20I%20need%20your%20service%20for%20%28_______%29",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-b from-[#F5F4F2] via-[#EFEFED] to-[#E5E2DF] text-neutral-900 scroll-mt-16 md:scroll-mt-[72px] lg:bg-linear-to-r lg:from-[#F5F4F2] lg:via-[#EFEFED] lg:to-[#E4E1DE]"
    >
      {/* Desktop Seamless Right-Aligned Hero Image */}
      <div
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%] xl:w-[53%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 12%, black 28%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 12%, black 28%, black 100%)",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/kini_tech_hero_workspace_exact_crop.png"
          alt="Kini-Tech fullstack website development workspace setup"
          fill
          priority
          sizes="(min-width: 1280px) 53vw, 55vw"
          className="object-cover object-right"
        />
        {/* Soft left fade overlay to match background seamlessly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #EFEFED 0%, rgba(239,239,237,0.5) 14%, transparent 32%)",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-center pt-10 pb-4 sm:py-14 lg:min-h-[480px] xl:min-h-[520px] lg:py-16">
          <div className="flex items-start gap-6 lg:max-w-[54%] xl:max-w-[52%]">
            {/* Vertical Social Bar + Thin Divider Line (Tablet & Desktop only) */}
            <aside
              aria-label="Social links"
              className="hidden sm:flex flex-col items-center gap-5 border-r border-neutral-300/75 pr-5 pt-2 text-neutral-700"
            >
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="transition-colors hover:text-[#FF6B00]"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </aside>

            {/* Hero Copy */}
            <div className="flex-1 text-center sm:pl-1 sm:text-left">
              <h1 className="text-[28px] font-bold tracking-tight text-[#1E2530] leading-[1.16] sm:text-3xl md:text-[34px] lg:text-[38px] xl:text-[42px]">
                <span className="block">Kini-Tech Full-Stack</span>
                <span className="block">Website Development</span>
                <span className="block text-[#FF6B00]">
                  Solution in Nigeria
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-md text-[15px] font-medium text-neutral-800 leading-snug sm:mx-0 sm:max-w-none lg:text-base">
                We help Build Good looking and Stable Full-Stack websites.
              </p>

              <p className="mx-auto mt-3 max-w-[440px] text-[13.5px] leading-relaxed text-neutral-600 sm:mx-0 sm:max-w-[460px] sm:text-sm lg:text-[14.5px]">
                For Organisations, Freelancers, Companies And Business Owners
                Who are looking forward to increase there sales, marketing
                system and solve Problems.
              </p>

              <div className="mt-6 flex justify-center sm:justify-start">
                <Link
                  href="#about"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#FF6B00] px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-orange-600 active:scale-[0.98]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Seamless Image (Blended below copy, no box) */}
      <div
        className="relative -mt-2 h-64 w-full sm:h-80 lg:hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, black 34%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, black 34%, black 100%)",
        }}
      >
        <Image
          src="/images/kini_tech_hero_workspace_exact_crop.png"
          alt="Kini-Tech fullstack website development workspace setup"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-right"
        />
      </div>
    </section>
  );
}
