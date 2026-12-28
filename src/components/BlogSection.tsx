"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight, Clock, X } from "lucide-react";
import {
  BLOG_ARTICLES_MAP,
  BLOG_HERO,
  BLOG_RUNNING_LINKS,
  BLOG_TAGS,
  BlogArticle,
} from "@/data/homeData";

export default function BlogSection() {
  const [activeTag, setActiveTag] = useState<string>("Strength Training");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const openArticle = (id: string) => {
    const found = BLOG_ARTICLES_MAP[id];
    if (found) setActiveArticle(found);
  };

  return (
    <section id="blog" className="relative bg-white pt-10 pb-24 md:pb-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[28px] font-bold uppercase tracking-[0.02em] text-[#141625] sm:text-[34px]">
            Blog
          </h2>
          <button
            type="button"
            onClick={() => openArticle("home-gym-machines")}
            className="group inline-flex items-center gap-2 rounded-full border border-[#d6d7e2] bg-white px-5 py-2 text-[12.5px] font-semibold text-[#232535] transition-all duration-200 hover:border-[#141625] hover:bg-[#141625] hover:text-white"
          >
            View More
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Bento Grid */}
        <div className="mt-8 space-y-5 sm:space-y-6">
          {/* Top Full-Width Hero Article Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            onClick={() => openArticle("home-gym-machines")}
            className="group relative h-[320px] w-full cursor-pointer overflow-hidden rounded-[26px] bg-[#dfd6c9] sm:h-[380px] lg:h-[420px]"
          >
            <Image
              src={BLOG_HERO.image || "/images/blog-hero.jpg"}
              alt={BLOG_HERO.title}
              fill
              sizes="(max-width: 1200px) 100vw, 1160px"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-transparent" />

            {/* Notched White Corner Label Panel */}
            <div className="blog-hero-notch absolute bottom-0 left-0 max-w-[85%] bg-white px-6 pt-5 pb-4 sm:max-w-[430px] sm:px-8 sm:pt-6 sm:pb-5">
              <span className="inline-block rounded-full bg-[#f0eef9] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5c5294]">
                {BLOG_HERO.category}
              </span>
              <h3 className="mt-2.5 font-display text-[19px] font-bold uppercase leading-[1.18] tracking-[-0.01em] text-[#141625] transition-colors group-hover:text-[#5c5294] sm:text-[24px]">
                {BLOG_HERO.title}
              </h3>
            </div>
          </motion.article>

          {/* Middle 2-Column Row */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
            {/* Lime Green Running Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between rounded-[26px] bg-[#dff5b1] p-7 sm:p-8"
            >
              <div>
                <h3 className="font-display text-[22px] font-bold uppercase leading-[1.16] text-[#18220d] sm:text-[26px]">
                  Ready, Set, Go! How to Start Running to Stay Fit
                </h3>
                <p className="mt-3.5 text-[13.5px] leading-[1.68] text-[#3a4a24]">
                  Build aerobic endurance comfortably without burning out. Our
                  coaches break down weekly pacing, warm-ups, and recovery habits
                  for beginners and returning runners alike.
                </p>
              </div>

              <div className="mt-7 divide-y divide-[#18220d]/15 border-t border-[#18220d]/15">
                {BLOG_RUNNING_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => openArticle(link.id)}
                    className="group flex w-full items-center justify-between gap-3 py-3.5 text-left text-[13px] font-semibold text-[#18220d] transition-colors hover:text-[#446317]"
                  >
                    <span>{link.title}</span>
                    <ChevronRight
                      size={17}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                ))}
              </div>
            </motion.article>

            {/* Sky Blue Runner Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              onClick={() => openArticle("overcoming-laziness")}
              className="group relative flex min-h-[300px] cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] bg-[#bddde8] p-7 sm:p-8"
            >
              <div className="relative z-10 max-w-[320px]">
                <h3 className="font-display text-[22px] font-bold uppercase leading-[1.16] text-[#112430] sm:text-[26px]">
                  Overcoming Laziness in Sports
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#2c4757]">
                  Practical mindset shifts to turn skipped sessions into
                  effortless daily habits.
                </p>
              </div>

              <div className="relative mt-4 h-[210px] w-full overflow-hidden rounded-2xl sm:h-[225px]">
                <Image
                  src="/images/blog-runner.jpg"
                  alt="Athletic woman running outdoors"
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.article>
          </div>

          {/* Bottom 2-Column Row */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
            {/* Dark Pilates Photo Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              onClick={() => openArticle("core-pilates")}
              className="group relative min-h-[260px] cursor-pointer overflow-hidden rounded-[26px] bg-[#2a2420]"
            >
              <Image
                src="/images/blog-pilates.jpg"
                alt="Woman doing core Pilates stretch in warm studio"
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  Pilates &amp; Core
                </span>
                <h3 className="mt-2 font-display text-[19px] font-bold uppercase leading-[1.2] text-white sm:text-[22px]">
                  Core Transformation: 15-Minute Pilates Flow
                </h3>
              </div>
            </motion.article>

            {/* Lilac Tags Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex min-h-[260px] flex-col justify-between rounded-[26px] bg-[#dfb8f2] p-7 sm:p-8"
            >
              <div className="flex flex-wrap gap-2.5">
                {BLOG_TAGS.map((tag) => {
                  const isActive = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#241630] text-white shadow-md"
                          : "bg-[#fff6dc] text-[#281e30] hover:bg-white hover:-translate-y-0.5"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <div>
                  <div className="text-[12px] font-medium text-[#4f3460]">
                    Selected Topic:{" "}
                    <span className="font-bold text-[#23142e]">{activeTag}</span>
                  </div>
                  <div className="mt-0.5 font-display text-[16px] font-bold text-[#23142e]">
                    View More Tags
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openArticle("home-gym-machines")}
                  aria-label="Browse all blog tags"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1c1324] shadow-sm transition-transform duration-200 hover:scale-110 hover:shadow-md"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0f1120]/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeArticle.title}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[540px] overflow-hidden rounded-[28px] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141625] shadow-sm transition hover:bg-white"
              >
                <X size={18} />
              </button>

              {activeArticle.image && (
                <div className="relative h-52 w-full">
                  <Image
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-7">
                <div className="flex items-center gap-3 text-[11.5px] font-semibold">
                  <span className="rounded-full bg-[#efeafa] px-3 py-1 uppercase tracking-[0.12em] text-[#5c5294]">
                    {activeArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#686b80]">
                    <Clock size={13} />
                    {activeArticle.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[23px] font-bold leading-snug text-[#141625]">
                  {activeArticle.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.75] text-[#54576d]">
                  {activeArticle.excerpt}
                </p>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#66697f]">
                  Combine progressive intensity with consistent sleep, hydration,
                  and mobility work to lock in sustainable progress. Ask any
                  FITNEX coach at the front desk for a tailored weekly template.
                </p>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="mt-6 rounded-full bg-[#141625] px-6 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#5c5294]"
                >
                  Done Reading
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
