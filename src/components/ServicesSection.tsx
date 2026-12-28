"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/homeData";

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export default function ServicesSection({
  onBookService,
}: ServicesSectionProps) {
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="relative bg-white py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-[600px] text-center"
        >
          <h2 className="font-display text-[30px] font-bold tracking-[-0.02em] text-[#141625] sm:text-[38px]">
            Services
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#64667a]">
            Personalized programs combining strength, smart analytics, mindful
            recovery, and everyday nutrition under one roof.
          </p>
        </motion.div>

        {/* 4 Pastel Cards */}
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setSelected(service)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[26px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_45px_-20px_rgba(25,28,55,0.22)]"
              style={{ backgroundColor: service.bgColor }}
            >
              {/* Circular Photo Window framed cleanly */}
              <div className="relative flex w-full justify-center pt-0">
                <div
                  className="relative -mt-3 aspect-square w-[112%] shrink-0 overflow-hidden rounded-b-full p-3"
                  style={{ backgroundColor: service.ringColor }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full shadow-md">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 260px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>

              {/* Footer Title + Circular White Arrow Button */}
              <div className="flex flex-1 items-center justify-between gap-3 px-6 pt-5 pb-6">
                <h3
                  className="flex min-h-[48px] items-center font-display text-[19px] font-bold leading-[1.22]"
                  style={{ color: service.textColor }}
                >
                  {service.title}
                </h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(service);
                  }}
                  aria-label={`Explore ${service.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#181a28] shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:shadow-md"
                >
                  <ArrowRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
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
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[520px] overflow-hidden rounded-[28px] bg-white shadow-2xl"
            >
              <div
                className="relative flex items-center gap-4 px-7 pt-7 pb-6"
                style={{ backgroundColor: selected.bgColor }}
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-md">
                  <Image
                    src={selected.image}
                    alt={selected.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/55">
                    FITNEX Program
                  </span>
                  <h3
                    className="mt-0.5 font-display text-[24px] font-bold"
                    style={{ color: selected.textColor }}
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#161827] transition hover:bg-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-7">
                <p className="text-[14.5px] leading-[1.7] text-[#56586d]">
                  {selected.summary}
                </p>

                <ul className="mt-5 space-y-3">
                  {selected.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#282b3e]"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[#5c5294]"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selected.title;
                      setSelected(null);
                      onBookService(title);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#171928] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[#5c5294]"
                  >
                    Book Free Intro Session
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-[#dcdde8] px-5 py-3 text-[13px] font-semibold text-[#47495c] transition hover:bg-[#f6f6fb]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
