import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import TopNav from "../components/TopNav";
import ScrollTopButton from "../components/ScrollTopButton";
import { ProjectCard } from "../components/WorkSection";
import { PROJECTS } from "../data/projects";

const WORKFLOW_STEPS = [
  "Discovery and strategy workshop",
  "Wireframes and visual direction",
  "Full-stack development and QA",
  "Launch, optimization, and support",
];

export default function OurWorkPage() {
  return (
    <div className="min-h-screen bg-[#F9F9F8] text-neutral-900">
      <TopNav />

      <main className="py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Page Header */}
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                className="h-[1.5px] w-6 bg-[#FF6B00]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                ALL PROJECTS
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1E2530] leading-[1.16] sm:text-4xl lg:text-[42px]">
              Our Work That Turns{" "}
              <span className="text-[#FF6B00]">
                Websites Into Revenue Machines
              </span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px] md:text-base">
              Explore all completed websites and full-stack platforms crafted
              for speed, trust, clean UI direction, and measurable business
              growth.
            </p>
          </div>

          {/* All Projects 2-Column Grid */}
          <div
            className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-2"
            aria-label="All projects showcase"
          >
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

          {/* Workflow Summary */}
          <section className="mt-16 rounded-2xl border border-neutral-200/80 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span
                    className="h-[1.5px] w-6 bg-[#FF6B00]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                    OUR WORKFLOW
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl">
                  How We Deliver{" "}
                  <span className="text-[#FF6B00]">Every Project</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                  We keep things simple and transparent from strategy to launch
                  so your team always knows what is next and why it matters.
                </p>
              </div>

              <ol className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
                {WORKFLOW_STEPS.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-3.5 rounded-xl border border-neutral-200/80 bg-[#FCFCFB] px-4 py-4"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#FFF3EB] text-xs font-bold text-[#FF6B00]">
                      0{index + 1}
                    </span>
                    <p className="text-sm font-medium text-[#1E2530]">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="mt-12 rounded-2xl border border-orange-200/70 bg-white px-6 py-10 text-center shadow-2xs sm:px-10">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#FFF3EB] px-3.5 py-1 text-xs font-semibold text-[#FF6B00]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Available for new projects</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#1E2530] sm:text-3xl">
              Ready To Build Your{" "}
              <span className="text-[#FF6B00]">Next Project?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
              Let&apos;s craft a website that looks sharp, loads fast, and
              performs like a real business asset from day one.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-orange-600 active:scale-[0.98]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center rounded-md border border-neutral-200 bg-[#FAFAFA] px-5 py-3 text-sm font-medium text-neutral-700 transition-colors hover:border-orange-200 hover:text-[#FF6B00]"
              >
                Back to Home
              </Link>
            </div>
          </section>
        </div>
      </main>

      <ScrollTopButton />
    </div>
  );
}
