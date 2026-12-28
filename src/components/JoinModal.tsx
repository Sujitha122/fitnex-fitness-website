"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

interface JoinModalProps {
  open: boolean;
  defaultNote?: string;
  onClose: () => void;
}

const PLANS = [
  { id: "starter", name: "Starter", price: "₹1,999/mo" },
  { id: "pro", name: "Pro Club", price: "₹3,499/mo" },
  { id: "elite", name: "Elite 1-on-1", price: "₹6,999/mo" },
];

export default function JoinModal({
  open,
  defaultNote,
  onClose,
}: JoinModalProps) {
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0d1020]/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Join FITNEX Club"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-[28px] bg-white p-7 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close membership modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f3fa] text-[#181a28] transition hover:bg-[#e5e2f5]"
            >
              <X size={18} />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dcf7eb] text-[#1e9e68]">
                  <CheckCircle2 size={30} />
                </div>
                <h3 className="mt-5 font-display text-[24px] font-bold text-[#141625]">
                  Welcome to FITNEX!
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#5c5e73]">
                  Thanks, <span className="font-semibold text-[#141625]">{name}</span>. Our
                  front desk has sent your free trial pass details to{" "}
                  <span className="font-semibold text-[#141625]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 w-full rounded-full bg-[#141625] px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#5c5294]"
                >
                  Back to Home
                </button>
              </div>
            ) : (
              <>
                <span className="inline-block rounded-full bg-[#efeafa] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#5c5294]">
                  Free 3-Day Pass
                </span>
                <h3 className="mt-3 font-display text-[25px] font-bold text-[#141625]">
                  Join FITNEX Club
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#606278]">
                  {defaultNote
                    ? `Selected interest: ${defaultNote}`
                    : "Choose your preferred membership tier to claim a complimentary intro session."}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-3 gap-2.5">
                    {PLANS.map((plan) => {
                      const active = selectedPlan === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlan(plan.id)}
                          className={`rounded-xl border px-2.5 py-3 text-center transition ${
                            active
                              ? "border-[#5c5294] bg-[#f4f1fc] text-[#281f54]"
                              : "border-[#e4e5ef] text-[#5c5e73] hover:border-[#b9b4d4]"
                          }`}
                        >
                          <div className="text-[12px] font-bold">{plan.name}</div>
                          <div className="mt-1 text-[10.5px] font-medium opacity-80">
                            {plan.price}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] font-semibold text-[#2d2f42]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sujitha M"
                      className="w-full rounded-xl border border-[#dcdeea] px-4 py-2.5 text-[13.5px] text-[#141625] focus:border-[#5c5294] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] font-semibold text-[#2d2f42]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#dcdeea] px-4 py-2.5 text-[13.5px] text-[#141625] focus:border-[#5c5294] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-gradient-to-r from-[#7c6ec4] to-[#564c8f] px-6 py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:opacity-95"
                  >
                    Claim Free Trial Pass
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
