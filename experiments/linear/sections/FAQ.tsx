"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const faqs = [
  {
    question: "What is Flowboard?",
    answer:
      "Flowboard is a collaborative project workspace that combines kanban boards, docs, timelines, and reports in one app. It is designed for small teams who want structure without complexity.",
  },
  {
    question: "How is it different from other project tools?",
    answer:
      "Flowboard is ready to use out of the box — no setup, no configuration. It includes templates for common workflows, real-time sync across all views, and a clean interface that gets out of your way.",
  },
  {
    question: "Can I try it for free?",
    answer:
      "Yes. Start a free 14-day trial with no credit card required. The Starter plan is free forever for up to 3 projects and 5 team members.",
  },
  {
    question: "What happens when I upgrade?",
    answer:
      "Upgrading to Pro unlocks unlimited projects, timelines, reports, and 50 GB of storage. You can upgrade at any time, and there are no long-term contracts.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. Flowboard uses encryption at rest and in transit. Enterprise plans include SSO, dedicated support, custom roles, and an on-premise option.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-24">
      <Container>
        <SectionHeader
          headline="Frequently asked questions"
          subheadline="Everything you need to know about Flowboard."
        />
        <div className="max-w-[720px] mx-auto space-y-0">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border py-5">
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex items-center justify-between w-full text-left"
              >
                <span className="text-base font-semibold text-text-primary pr-4">
                  {faq.question}
                </span>
                <span
                  className={`text-text-secondary transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 text-base leading-[1.6] text-text-secondary">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
