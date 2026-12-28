"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, ShieldCheck } from "lucide-react";

interface AboutSectionProps {
  onLearnMore: () => void;
}

export default function AboutSection({ onLearnMore }: AboutSectionProps) {
  return (
    <section id="about" className="relative bg-white py-12 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="relative">
          {/* Decorative soft floating circle top-left */}
          <div
            className="pointer-events-none absolute -top-9 -left-7 z-0 h-24 w-24 rounded-full bg-[#e8e5f3]/80 blur-[1px] sm:-top-11 sm:-left-10 sm:h-28 sm:w-28"
            aria-hidden="true"
          />

          {/* Main Lavender Container */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#e3e0ef] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <span className="inline-block rounded-md bg-[#7c70b3]/20 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#4f4582]">
                About FITNEX
              </span>

              <h2 className="mt-4 font-display text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#171928] sm:text-[36px] lg:text-[40px]">
                We believe in making the right move
              </h2>

              <p className="mt-4 max-w-[460px] text-[14.5px] leading-[1.7] text-[#515269]">
                Our mission is to make consistent training effortless and
                rewarding. From science-backed strength programming to recovery
                lounges, every detail is crafted to keep you moving forward.
              </p>

              {/* 2 Mini White Stat Cards */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:max-w-[420px]">
                <div className="rounded-2xl bg-white p-5 shadow-[0_14px_30px_-18px_rgba(40,36,78,0.22)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff3cf] text-[#e1a519]">
                    <Award size={20} strokeWidth={2.2} />
                  </div>
                  <div className="mt-4 font-display text-[24px] font-bold leading-none text-[#171928]">
                    500+
                  </div>
                  <div className="mt-1.5 text-[12px] font-medium text-[#6c6d80]">
                    Guided Workouts
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-[0_14px_30px_-18px_rgba(40,36,78,0.22)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d6f5ec] text-[#28a684]">
                    <ShieldCheck size={20} strokeWidth={2.2} />
                  </div>
                  <div className="mt-4 font-display text-[24px] font-bold leading-none text-[#171928]">
                    98%
                  </div>
                  <div className="mt-1.5 text-[12px] font-medium text-[#6c6d80]">
                    Member Retention
                  </div>
                </div>
              </div>

              {/* Outlined Pill CTA */}
              <button
                type="button"
                onClick={onLearnMore}
                className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#5c5294]/40 bg-transparent px-6 py-2.5 text-[13px] font-semibold text-[#2d274e] transition-all duration-200 hover:border-[#2d274e] hover:bg-[#2d274e] hover:text-white"
              >
                About Us
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </motion.div>

            {/* Right Overlapping Gym Photo Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="relative lg:col-span-6 lg:-my-20"
            >
              <div className="relative mx-auto h-[360px] w-full max-w-[440px] overflow-hidden rounded-[26px] shadow-[0_28px_60px_-20px_rgba(24,20,52,0.42)] sm:h-[440px] lg:ml-auto lg:h-[500px]">
                <Image
                  src="/images/about-class.jpg"
                  alt="Energetic group fitness class inside modern gym studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-black/45 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <div className="text-[12.5px] font-semibold">
                      Live Group Conditioning
                    </div>
                    <div className="text-[11px] text-white/75">
                      Daily sessions • 6:00 AM – 10:00 PM
                    </div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3ee6a8] shadow-[0_0_10px_#3ee6a8]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
