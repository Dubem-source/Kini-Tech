"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, type WorkProject } from "../data/projects";

export function ProjectCard({ project }: { project: WorkProject }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Check out ${project.title}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-[0_22px_50px_rgba(0,0,0,0.09)]"
    >
      {/* Rectangular Top: Image with Subtle Blur & Transparent Glass Check Out CTA */}
      <div className="relative block h-56 w-full shrink-0 overflow-hidden bg-neutral-100 sm:h-64">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
        />

        {/* Lighter Backdrop Overlay + Subtle Blur on Hover */}
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/25 opacity-0 backdrop-blur-[1.5px] transition-all duration-300 group-hover:opacity-100">
          <span className="inline-flex translate-y-2 items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0">
            <span>Check Out</span>
            <ExternalLink className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Rectangular Body: Details & Description */}
      <div className="flex min-h-[240px] flex-1 flex-col justify-between border-t border-neutral-100 bg-white p-6 sm:min-h-[265px] sm:p-8">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-[#1E2530] transition-colors duration-200 group-hover:text-[#FF6B00] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-start border-t border-neutral-100 pt-5">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B00] transition-all group-hover:gap-2.5">
            <span>Open Live Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function WorkSection() {
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F9F9F8] pt-4 pb-16 text-neutral-900 scroll-mt-16 md:scroll-mt-[72px] md:pt-8 md:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span
              className="h-[1.5px] w-6 bg-[#FF6B00]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              OUR WORK
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl lg:text-[36px] xl:text-[40px] leading-tight">
            Check Out Few Of{" "}
            <span className="text-[#FF6B00]">Our Works</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
            Projects crafted for strong visual identity, blazing performance,
            and real business growth.
          </p>
        </div>

        {/* Two-Column Featured Project Cards */}
        <div
          className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-2"
          aria-label="Featured projects showcase"
        >
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            href="/our-work"
            className="group inline-flex items-center gap-2 border-b border-neutral-800 pb-0.5 text-sm font-semibold text-[#1E2530] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] sm:text-base"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
