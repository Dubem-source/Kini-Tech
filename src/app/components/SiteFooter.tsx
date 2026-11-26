"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Dubem-source",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/emmanuel-chidubem-m-663851377/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BIcg97LSoQ9GUoqDhobWjXg%3D%3D",
    icon: FaLinkedin,
  },
  {
    label: "X",
    href: "https://x.com/Miracle1576420",
    icon: FaXTwitter,
  },
  {
    label: "YouTube",
    href: "http://www.youtube.com/@dubemCodes",
    icon: FaYoutube,
  },
];

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Our Work", href: "/#work" },
  { label: "Contact Us", href: "/contact" },
];

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative border-t border-neutral-200/80 bg-[#F9F9F8] text-neutral-900">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-10">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-90"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#FF6B00] text-lg font-extrabold text-white shadow-xs">
                K
              </span>
              <span className="text-xl font-bold tracking-tight text-[#1E2530]">
                Kini-Tech
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-600">
              Building modern web solutions, creating digital experiences, and
              helping businesses grow online.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAEAE8] text-neutral-700 transition-colors hover:bg-[#FF6B00] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              <a
                href="mailto:dubem1817@gmail.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAEAE8] text-neutral-700 transition-colors hover:bg-[#FF6B00] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#1E2530]">Quick Links</h3>
            <div
              className="mt-2 h-[2px] w-6 rounded-full bg-[#FF6B00]"
              aria-hidden="true"
            />
            <ul className="mt-5 space-y-2.5 text-sm text-neutral-600">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#FF6B00]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#1E2530]">Contact Info</h3>
            <div
              className="mt-2 h-[2px] w-6 rounded-full bg-[#FF6B00]"
              aria-hidden="true"
            />
            <ul className="mt-5 space-y-3.5 text-sm text-neutral-600">
              <li>
                <a
                  href="mailto:dubem1817@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF6B00]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-neutral-700"
                    strokeWidth={1.8}
                  />
                  <span>dubem1817@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+2347065968213"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FF6B00]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-neutral-700"
                    strokeWidth={1.8}
                  />
                  <span>+234 706 596 8213</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-neutral-700"
                  strokeWidth={1.8}
                />
                <span>Owerri, Imo State, Nigeria</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#1E2530]">Stay Connected</h3>
            <div
              className="mt-2 h-[2px] w-6 rounded-full bg-[#FF6B00]"
              aria-hidden="true"
            />
            <p className="mt-5 text-sm leading-relaxed text-neutral-600">
              Get updates on new projects, tips and more.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Your email address"
                aria-label="Your email address"
                required
                className="w-full rounded-lg bg-[#EAEAE8] px-3.5 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#FF6B00] text-white shadow-xs transition-colors hover:bg-orange-600 active:scale-95"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {subscribed && (
              <p className="mt-2 text-xs font-medium text-emerald-600">
                Thanks for subscribing! We&apos;ll keep you posted.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Divider & Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-neutral-200/80 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>&copy; 2026 Kini-Tech. All rights reserved.</p>
          <p className="flex items-center gap-2.5 font-medium text-neutral-500">
            <span>Code</span>
            <span className="text-neutral-300">/</span>
            <span>Build</span>
            <span className="text-neutral-300">/</span>
            <span>Grow</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
