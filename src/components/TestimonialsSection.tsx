"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/homeData";

export default function TestimonialsSection() {
  return (
    <section className="relative bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-[560px] text-center"
        >
          <h2 className="font-display text-[30px] font-bold tracking-[-0.02em] text-[#141625] sm:text-[38px]">
            Testimonial
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-[#64667a]">
            Real stories from members who transformed their strength, stamina,
            and confidence with us.
          </p>
        </motion.div>

        {/* 3 Pastel Testimonial Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="testi-sheen flex flex-col items-center rounded-[22px] px-7 pt-9 pb-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-22px_rgba(30,30,55,0.25)]"
              style={{ backgroundColor: item.bgColor }}
            >
              {/* Faint Quote mark top-left */}
              <Quote
                aria-hidden="true"
                size={28}
                className="absolute top-5 left-5 opacity-15"
                style={{ color: item.accentColor }}
              />

              {/* Circular Portrait */}
              <div className="relative z-10 h-20 w-20 overflow-hidden rounded-full border-4 border-white/85 shadow-md">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>

              {/* Quote Copy */}
              <p className="relative z-10 mt-6 flex-1 text-[13.5px] leading-[1.75] text-[#2c2830]">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Stars */}
              <div
                className="relative z-10 mt-6 flex items-center justify-center gap-1"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {Array.from({ length: item.rating }).map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    size={15}
                    className="fill-[#f59e0b] text-[#f59e0b]"
                  />
                ))}
              </div>

              {/* Name & Role */}
              <div className="relative z-10 mt-3">
                <div className="font-display text-[15px] font-bold text-[#18161f]">
                  {item.name}
                </div>
                <div className="mt-0.5 text-[11.5px] font-medium text-[#4a444d]">
                  {item.role}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
