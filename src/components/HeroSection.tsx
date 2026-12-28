"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onJoinClick?: () => void;
}

export default function HeroSection({}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="hero-bg relative w-full overflow-hidden pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural grid texture */}
      <div
        className="hero-grid-lines pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      {/* Soft ambient blurs */}
      <div
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-white/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-[#b9ebff]/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 lg:col-span-6"
        >
          {/* Faint outlined FITNESS watermark behind description */}
          <div
            aria-hidden="true"
            className="fitness-watermark pointer-events-none absolute top-[155px] -left-6 -z-10 select-none font-display text-[88px] font-bold uppercase leading-none tracking-[0.06em] sm:top-[185px] sm:text-[116px] lg:top-[205px] lg:text-[134px]"
          >
            FITNESS
          </div>

          <p className="mb-4 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5e568f]">
            <span
              className="inline-block h-[1.5px] w-7 bg-[#6f64a8]"
              aria-hidden="true"
            />
            Unleash Your Potential
          </p>

          <h1 className="font-display text-[42px] font-bold leading-[1.06] tracking-[-0.025em] text-[#4e4390] sm:text-[56px] lg:text-[64px]">
            Once you start
            <span className="outline-heading my-1 block text-[40px] font-bold uppercase tracking-[0.04em] sm:text-[54px] lg:text-[60px]">
              Exercising
            </span>
            Never Stop
          </h1>

          <p className="mt-5 max-w-[440px] text-[14.5px] leading-[1.7] text-[#55566c] sm:text-[15.5px]">
            As soon as you start using our advanced training methodologies, you
            will see how effective and transformative they are. Start your
            journey to a healthier you today.
          </p>

          {/* Stats row matching reference */}
          <div className="mt-9 flex flex-wrap items-center gap-8 sm:gap-10">
            <div>
              <div className="font-display text-[32px] font-bold leading-none text-[#161827] sm:text-[38px]">
                500+
              </div>
              <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d6e82]">
                Members
              </div>
            </div>

            <div className="h-10 w-[1px] bg-[#161827]/15" aria-hidden="true" />

            <div>
              <div className="font-display text-[32px] font-bold leading-none text-[#161827] sm:text-[38px]">
                50+
              </div>
              <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d6e82]">
                Trainers
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Athlete + Shield Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto flex w-full max-w-[460px] items-end justify-center pt-12 lg:col-span-6 lg:max-w-[520px] lg:pt-8"
        >
          {/* Animated dashed orbital ring */}
          <div
            className="animate-slow-spin pointer-events-none absolute top-2 right-4 h-[320px] w-[320px] rounded-full border-[1.5px] border-dashed border-[#7d74b8]/40 sm:h-[400px] sm:w-[400px]"
            aria-hidden="true"
          >
            <span className="absolute top-6 left-8 h-2 w-2 rounded-full bg-[#6d619d]/50" />
            <span className="absolute bottom-14 right-3 h-2.5 w-2.5 rounded-full bg-[#3eb8e5]/60" />
            <span className="absolute top-1/2 -left-1 h-1.5 w-1.5 rounded-full bg-[#8e84c6]/60" />
          </div>

          {/* Faint light-blue hexagon/shape behind top of shield */}
          <div
            className="pointer-events-none absolute top-10 left-1/2 h-[220px] w-[260px] -translate-x-1/2 bg-[#d5eeff]/75 sm:h-[260px] sm:w-[310px]"
            style={{
              clipPath:
                "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
            }}
            aria-hidden="true"
          />

          {/* Purple Shield Shape */}
          <div className="relative flex w-[280px] justify-center sm:w-[345px] lg:w-[385px]">
            <div className="hero-shield relative h-[285px] w-full sm:h-[345px] lg:h-[385px]">
              {/* Inner subtle top highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-t-[10px] bg-gradient-to-b from-white/15 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Dynamic Jumping Athlete Image centered over shield */}
            <div className="pointer-events-none absolute -top-16 left-[49%] w-[265px] -translate-x-1/2 select-none sm:-top-20 sm:w-[335px] lg:-top-24 lg:w-[365px]">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/images/hero-athlete.png"
                  alt="Athletic woman leaping mid-air in black sportswear and orange sneakers"
                  width={681}
                  height={846}
                  priority
                  className="h-auto w-full object-contain drop-shadow-[0_22px_32px_rgba(38,28,74,0.34)]"
                />
              </motion.div>
            </div>

            {/* Floating Stat Card bottom-left of shield */}
            <motion.div
              initial={{ opacity: 0, x: -22, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="absolute bottom-3 -left-4 z-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-float backdrop-blur-md sm:bottom-5 sm:-left-10 sm:px-5 sm:py-3.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff5e0] text-[20px] shadow-inner">
                <span role="img" aria-label="strong">
                  💪
                </span>
              </div>
              <div>
                <div className="font-display text-[17px] font-bold leading-none text-[#161827] sm:text-[19px]">
                  100%
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#686a7f]">
                  Guaranteed
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
