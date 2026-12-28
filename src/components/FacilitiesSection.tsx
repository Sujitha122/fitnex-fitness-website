"use client";

import { motion } from "framer-motion";
import {
  Salad,
  Scale,
  ShowerHead,
  User,
  Users,
  Vault,
} from "lucide-react";
import { FACILITIES, Facility } from "@/data/homeData";

const ICON_MAP: Record<Facility["icon"], React.ElementType> = {
  user: User,
  salad: Salad,
  scale: Scale,
  shower: ShowerHead,
  locker: Vault,
  users: Users,
};

export default function FacilitiesSection() {
  return (
    <section className="relative bg-white py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-[600px] text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d619d]">
            What We Offer
          </p>
          <h2 className="mt-2 font-display text-[30px] font-bold tracking-[-0.02em] text-[#141625] sm:text-[38px]">
            Top Facilities
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#64667a]">
            Thoughtfully engineered training spaces outfitted with
            world-class equipment to elevate every workout from warm-up to
            recovery.
          </p>
        </motion.div>

        {/* Staggered 3x2 Card Grid matching reference */}
        <div className="mt-14 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {FACILITIES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-[22px] border border-[#f0f0f5] bg-white px-7 pt-9 pb-9 shadow-[0_18px_45px_-26px_rgba(32,36,74,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#dedaee] hover:shadow-[0_24px_50px_-24px_rgba(78,66,142,0.2)] ${
                  item.offsetClass ?? ""
                }`}
              >
                {/* Faint watermark icon bottom-right matching design */}
                <Icon
                  aria-hidden="true"
                  size={112}
                  strokeWidth={1.1}
                  className="pointer-events-none absolute -right-4 -bottom-4 text-[#f1f1f6] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                />

                {/* Tilted Pastel Halo + White Icon Tile */}
                <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center">
                  <div
                    className="absolute inset-0 rotate-6 rounded-2xl transition-transform duration-300 group-hover:rotate-12"
                    style={{ backgroundColor: item.haloBg }}
                    aria-hidden="true"
                  />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1b1d2b] shadow-[0_8px_18px_-8px_rgba(20,22,37,0.18)] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                </div>

                {/* Text */}
                <h3 className="relative z-10 mt-8 font-display text-[19px] font-bold text-[#171928]">
                  {item.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-[13.5px] leading-[1.68] text-[#7c7e90]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
