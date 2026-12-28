"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="footer-dark-bg text-white">
      <div className="mx-auto max-w-[1160px] px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#9e73d8] to-[#5d5294]">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12H20M6 8V16M18 8V16M9 9.5V14.5M15 9.5V14.5"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-display text-[20px] font-bold tracking-[0.14em]">
                FITNEX
              </span>
            </a>

            <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.7] text-white/60">
              Your neighborhood destination for smart strength training,
              conditioning, recovery, and sustainable wellness habits.
            </p>

            {/* Location Card */}
            <div className="mt-6 flex max-w-[290px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#c39be8]">
                <MapPin size={17} />
              </div>
              <div className="text-[12px]">
                <div className="font-semibold text-white">Find Our Club</div>
                <div className="text-white/55">Anna Nagar, Chennai 600040</div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { label: "Instagram", Icon: Instagram },
                { label: "YouTube", Icon: Youtube },
                { label: "LinkedIn", Icon: Linkedin },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-white/70 transition-all duration-200 hover:border-white/30 hover:bg-white/15 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.18em] text-white/90">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-[13px] text-white/60">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Our Trainers", href: "#trainers" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.18em] text-white/90">
              Support
            </h3>
            <ul className="mt-5 space-y-3 text-[13px] text-white/60">
              {[
                { label: "Blog & Tips", href: "#blog" },
                { label: "Membership Plans", href: "#services" },
                { label: "Privacy Policy", href: "#contact" },
                { label: "Terms of Service", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.18em] text-white/90">
              Newsletter
            </h3>
            <p className="mt-5 text-[13px] leading-[1.68] text-white/60">
              Subscribe for weekly workout routines, mobility guides, and
              exclusive club challenges straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#3ee6a8]/30 bg-[#3ee6a8]/10 px-4 py-3 text-[13px] font-medium text-[#7cf3c6]">
                <CheckCircle2 size={18} />
                <span>You&apos;re subscribed! Welcome to FITNEX.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail
                      size={15}
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-white/40"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      aria-label="Email address"
                      className="w-full rounded-lg border border-white/15 bg-white/[0.06] py-2.5 pr-3.5 pl-10 text-[13px] text-white placeholder:text-white/40 focus:border-[#b76cb9] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-gradient-to-r from-[#b567b7] to-[#8f4c9a] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-md transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-[12px] text-[#ff9ea5]">{error}</p>
                )}
              </form>
            )}

            <p className="mt-3 text-[11px] text-white/40">
              No spam ever. Unsubscribe anytime with one click.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} FITNEX Fitness Club. All rights reserved.</p>
          <p>
            Crafted with precision for{" "}
            <span className="font-medium text-white/70">Next.js &amp; React</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
