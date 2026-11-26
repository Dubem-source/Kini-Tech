"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Code2,
  Globe,
  Mail,
  MapPin,
  Send,
  AlertCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import TopNav from "../components/TopNav";
import ScrollTopButton from "../components/ScrollTopButton";

const PROJECT_PRESETS = [
  "Portfolio Website",
  "Business Platform",
  "E-Commerce Store",
  "Full-Stack Web App",
];

const INFO_CARDS = [
  {
    title: "Fast Replies",
    eyebrow: "Response Time",
    description: "I usually respond within 24 hours on business days.",
    icon: Clock,
  },
  {
    title: "What I Handle",
    eyebrow: "Services",
    description:
      "Brand portfolios, business websites, payment integrations, and custom full-stack web apps.",
    icon: Code2,
  },
  {
    title: "Working Remotely",
    eyebrow: "Availability",
    description:
      "Based in Owerri, Nigeria — available for remote freelancing and project collaborations worldwide.",
    icon: Globe,
  },
];

export default function ContactPage() {
  const recipientEmail = "dubem1817@gmail.com";

  const [projectType, setProjectType] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleQuickContactSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setStatus(null);
    setSending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const submittedProjectType = String(
      formData.get("projectType") ?? "",
    ).trim();
    const details = String(formData.get("details") ?? "").trim();

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          projectType: submittedProjectType,
          details,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus({
          type: "success",
          message:
            "Message sent successfully! I’ll review your details and reply shortly.",
        });
        form.reset();
        setProjectType("");
      } else {
        setStatus({
          type: "error",
          message: data?.error
            ? `Failed to send message: ${data.error}`
            : "Failed to send message. Please try again or reach out via WhatsApp.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending message. Please try again or reach out via WhatsApp.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-neutral-900">
      <TopNav />

      <main className="py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Top 2-Column Section: Intro + Contact Info (Left) & Form (Right) */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  className="h-[1.5px] w-6 bg-[#FF6B00]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                  LET&apos;S TALK
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1E2530] leading-[1.16] sm:text-4xl lg:text-[40px]">
                Have a Project in Mind?{" "}
                <span className="text-[#FF6B00]">Let&apos;s Build It.</span>
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                Whether you need a personal brand portfolio, a high-converting
                business site, or a custom full-stack web platform, I&apos;m
                ready to help bring it to life with clean UI and solid
                engineering.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${recipientEmail}`}
                  className="group flex items-center gap-4 rounded-xl border border-neutral-200/80 bg-white p-4 shadow-2xs transition-all hover:border-orange-200 hover:shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6B00] transition-colors group-hover:bg-[#FF6B00] group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#1E2530] transition-colors group-hover:text-[#FF6B00] sm:text-[15px]">
                      {recipientEmail}
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/2347065968213?text=Hello%2C%20i%20am%20contacting%20you%20from%20your%20website.%20I%20need%20your%20service%20for%20%28_______%29"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-neutral-200/80 bg-white p-4 shadow-2xs transition-all hover:border-orange-200 hover:shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6B00] transition-colors group-hover:bg-[#FF6B00] group-hover:text-white">
                    <FaWhatsapp className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                      WhatsApp &amp; Phone
                    </p>
                    <p className="text-sm font-semibold text-[#1E2530] transition-colors group-hover:text-[#FF6B00] sm:text-[15px]">
                      +234 706 596 8213 &bull; Chat on WhatsApp
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-neutral-200/80 bg-white p-4 shadow-2xs">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6B00]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#1E2530] sm:text-[15px]">
                      Owerri, Imo State, Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-[0_6px_28px_rgba(0,0,0,0.03)] sm:p-8 lg:p-9">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">
                    Quick Contact
                  </span>
                  <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#1E2530] sm:text-2xl">
                    Send a <span className="text-[#FF6B00]">Message</span>
                  </h2>
                  <div
                    className="mt-2.5 h-[2px] w-7 rounded-full bg-[#FF6B00]"
                    aria-hidden="true"
                  />
                </div>

                <form
                  className="mt-6 space-y-5"
                  onSubmit={handleQuickContactSubmit}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-neutral-700"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="Emmanuel Chidubem"
                        required
                        className="w-full rounded-lg border border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#FF6B00] focus:bg-white focus:ring-2 focus:ring-[#FF6B00]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-neutral-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-lg border border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#FF6B00] focus:bg-white focus:ring-2 focus:ring-[#FF6B00]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="mb-1.5 block text-xs font-semibold text-neutral-700"
                    >
                      Project Type
                    </label>
                    <input
                      id="contact-project-type"
                      type="text"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      placeholder="e.g. Portfolio, Business Website, Web App"
                      className="w-full rounded-lg border border-neutral-200 bg-[#FAFAFA] px-4 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#FF6B00] focus:bg-white focus:ring-2 focus:ring-[#FF6B00]/15"
                    />
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {PROJECT_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setProjectType(preset)}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            projectType === preset
                              ? "border-[#FF6B00] bg-[#FFF3EB] text-[#FF6B00]"
                              : "border-neutral-200 bg-[#FAFAFA] text-neutral-600 hover:border-orange-200 hover:text-[#FF6B00]"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-xs font-semibold text-neutral-700"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-details"
                      rows={5}
                      name="details"
                      placeholder="Tell me about your goals, timeline, and what you want to build..."
                      required
                      className="w-full resize-none rounded-lg border border-neutral-200 bg-[#FAFAFA] px-4 py-3 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#FF6B00] focus:bg-white focus:ring-2 focus:ring-[#FF6B00]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-orange-500/20 transition-all hover:bg-orange-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{sending ? "Sending Message..." : "Send Message"}</span>
                    <Send className="h-4 w-4" />
                  </button>

                  {status && (
                    <div
                      role="status"
                      className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                        status.type === "success"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-rose-200 bg-rose-50 text-rose-800"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Bottom 3 Info Cards */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3">
            {INFO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-neutral-200/80 bg-[#FCFCFB] p-7 shadow-[0_2px_14px_rgba(0,0,0,0.02)] transition-colors hover:border-orange-200 hover:bg-white sm:p-8"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5B084]/80 bg-[#FFF8F4] text-[#FF6B00]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-[#1E2530]">
                    {card.title}
                  </h3>
                  <div
                    className="mt-2.5 h-[2px] w-7 rounded-full bg-[#FF6B00]"
                    aria-hidden="true"
                  />
                  <p className="mt-3.5 text-sm leading-relaxed text-neutral-600">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <ScrollTopButton />
    </div>
  );
}
