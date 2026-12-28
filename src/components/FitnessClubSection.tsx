"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { CLUB_GALLERY } from "@/data/homeData";

interface FitnessClubSectionProps {
  onJoinClick: () => void;
}

export default function FitnessClubSection({
  onJoinClick,
}: FitnessClubSectionProps) {
  return (
    <section className="relative bg-white py-10 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="club-dark-bg relative overflow-hidden rounded-[30px] px-6 py-12 shadow-darkcard sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          {/* Subtle decorative glows */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#3849c9]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#16b8f3]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <span className="inline-block rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#b9c4e6]">
                Welcome to our club
              </span>

              <h2 className="mt-5 font-display text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
                Build your best body at our{" "}
                <span className="text-[#1cc2f5]">fitness club</span>
              </h2>

              <p className="mt-5 max-w-[400px] text-[14.5px] leading-[1.72] text-[#a7b2d1]">
                Train inside thoughtfully designed strength decks, sunlit
                conditioning rooms, and recovery zones built to keep your
                momentum unstoppable every day of the week.
              </p>

              <button
                type="button"
                onClick={onJoinClick}
                className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[13px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white hover:text-[#0d1328]"
              >
                Join Now
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </motion.div>

            {/* Right Staggered 2x2 Framed Photo Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="relative lg:col-span-7"
            >
              {/* Thin architectural outer border framing */}
              <div className="relative mx-auto max-w-[560px]">
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  {/* Left Staggered Column */}
                  <div className="space-y-4 border border-[#726aa8]/35 p-3 sm:space-y-5 sm:p-4">
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={CLUB_GALLERY[0].src}
                        alt={CLUB_GALLERY[0].alt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 250px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={CLUB_GALLERY[2].src}
                        alt={CLUB_GALLERY[2].alt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 250px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Right Staggered Column (shifted slightly lower) */}
                  <div className="mt-6 space-y-4 border border-[#726aa8]/35 p-3 sm:mt-9 sm:space-y-5 sm:p-4">
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={CLUB_GALLERY[1].src}
                        alt={CLUB_GALLERY[1].alt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 250px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-lg">
                      <Image
                        src={CLUB_GALLERY[3].src}
                        alt={CLUB_GALLERY[3].alt}
                        fill
                        sizes="(max-width: 1024px) 45vw, 250px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Glass Badge 1 (Left-middle seam) */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-[46%] -left-2 z-20 flex items-center gap-3 rounded-xl border border-white/15 bg-[#19203f]/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-left-7 sm:px-4 sm:py-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6d5fc7] text-white shadow-md">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <div className="text-[12.5px] font-bold leading-none text-white">
                      Expert Coach
                    </div>
                    <div className="mt-1 text-[10.5px] text-[#a7b2d1]">
                      Certified Trainers
                    </div>
                  </div>
                </motion.div>

                {/* Floating Glass Badge 2 (Bottom-right) */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-3 -right-1 z-20 flex items-center gap-3 rounded-xl border border-white/15 bg-[#14203f]/92 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-bottom-4 sm:-right-4 sm:px-4 sm:py-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16b8f3] text-[#081326] shadow-md">
                    <Clock size={17} strokeWidth={2.3} />
                  </div>
                  <div>
                    <div className="font-display text-[14px] font-bold leading-none text-white">
                      24/7
                    </div>
                    <div className="mt-1 text-[10.5px] text-[#a7b2d1]">
                      Open Access
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
