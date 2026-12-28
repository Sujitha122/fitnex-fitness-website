"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Sparkles, X } from "lucide-react";
import { TRAINERS, TrainerItem } from "@/data/homeData";

interface TrainersSectionProps {
  onBookTrainer: (trainerName: string) => void;
}

export default function TrainersSection({
  onBookTrainer,
}: TrainersSectionProps) {
  const [selected, setSelected] = useState<TrainerItem | null>(null);

  return (
    <section
      id="trainers"
      className="relative bg-white py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-[580px] text-center"
        >
          <h2 className="font-display text-[30px] font-bold tracking-[-0.02em] text-[#141625] sm:text-[38px]">
            Our Trainers
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#64667a]">
            Meet our dedicated team of certified strength, conditioning, and
            mobility coaches committed to guiding every milestone.
          </p>
        </motion.div>

        {/* 2x2 Arched Trainer Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:gap-x-14 lg:gap-y-16">
          {TRAINERS.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setSelected(trainer)}
              className="group relative mx-auto w-full max-w-[390px] cursor-pointer pt-8"
            >
              {/* Faint Thin Arch Frame matching reference */}
              <div className="relative h-[300px] w-full rounded-t-[200px] border border-[#e3e1f1] bg-gradient-to-b from-[#faf9fe] to-white transition-all duration-300 group-hover:border-[#b7afe0] group-hover:shadow-[0_22px_50px_-24px_rgba(92,82,148,0.28)] sm:h-[340px]">
                {/* Inner faint secondary ring */}
                <div
                  className="pointer-events-none absolute top-5 left-1/2 h-[220px] w-[220px] -translate-x-1/2 rounded-full border border-dashed border-[#dedaee]"
                  aria-hidden="true"
                />

                {/* Portrait rising slightly above arch */}
                {trainer.isCutout ? (
                  <div className="pointer-events-none absolute inset-x-0 -top-10 bottom-4 flex items-end justify-center overflow-hidden rounded-t-[200px]">
                    <div className="relative h-[340px] w-[82%] sm:h-[380px]">
                      <Image
                        src={trainer.image}
                        alt={`${trainer.name} - ${trainer.role}`}
                        fill
                        sizes="(max-width: 640px) 85vw, 340px"
                        className="portrait-blend brightness-[1.04] contrast-[1.05] object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[200px]">
                    <Image
                      src={trainer.image}
                      alt={`${trainer.name} - ${trainer.role}`}
                      fill
                      sizes="(max-width: 640px) 85vw, 390px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161329]/35 via-transparent to-transparent" />
                  </div>
                )}
              </div>

              {/* Overlapping Purple Pill Name Badge */}
              <div className="relative z-20 -mt-8 mx-auto w-[78%] rounded-xl bg-gradient-to-r from-[#877bb9] to-[#6f63a8] px-5 py-3.5 text-center text-white shadow-[0_14px_28px_-10px_rgba(92,82,148,0.55)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_-10px_rgba(92,82,148,0.7)]">
                <h3 className="font-display text-[17px] font-bold leading-tight">
                  {trainer.name}
                </h3>
                <p className="mt-0.5 text-[11.5px] font-medium text-white/85">
                  {trainer.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Trainer Bio Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0f1120]/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[490px] overflow-hidden rounded-[28px] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f3fa] text-[#181a28] transition hover:bg-[#e5e2f5]"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center bg-gradient-to-b from-[#f1eefb] to-white px-7 pt-8 pb-5 text-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-white shadow-lg">
                  <Image
                    src={selected.image}
                    alt={selected.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-4 font-display text-[24px] font-bold text-[#141625]">
                  {selected.name}
                </h3>
                <p className="mt-0.5 text-[13px] font-semibold text-[#6d619d]">
                  {selected.role}
                </p>
              </div>

              <div className="px-7 pb-7">
                <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#f7f6fc] p-4">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#3b3d54]">
                    <Award size={16} className="shrink-0 text-[#6d619d]" />
                    <span>{selected.experience}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#3b3d54]">
                    <Sparkles size={16} className="shrink-0 text-[#6d619d]" />
                    <span>{selected.specialty}</span>
                  </div>
                </div>

                <p className="mt-4 text-[14px] leading-[1.7] text-[#5c5e73]">
                  {selected.bio}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const name = selected.name;
                    setSelected(null);
                    onBookTrainer(name);
                  }}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c6ec4] to-[#564c8f] px-6 py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:opacity-95"
                >
                  Book a Session with {selected.name.split(" ")[0]}
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
