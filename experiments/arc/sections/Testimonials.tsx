"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const testimonials = [
  {
    quote:
      "We replaced three tools with Flowboard. Our onboarding went from two days to two hours.",
    name: "Rebecca Chen",
    role: "Engineering Lead at Lumos",
  },
  {
    quote:
      "I've tried every project tool. Flowboard is the only one my team actually uses.",
    name: "Marcus Webb",
    role: "Co-founder of Rove",
  },
  {
    quote:
      "The timeline view alone saved our last release. We saw the blocker before it blocked us.",
    name: "Priya Sharma",
    role: "Product Manager at Cadence",
  },
];

export function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeader headline="Loved by teams who ship fast" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, ease: "easeOut" },
                },
              }}
              className="bg-canvas-white border border-hairline rounded-[16px] p-8 shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
            >
              <Quote size={20} className="text-primary/30 mb-4" />
              <p className="text-[15px] font-normal leading-[1.55] text-ink mb-6">
                {t.quote}
              </p>
              <p className="text-[13px] font-medium text-ink-mute">{t.name}</p>
              <p className="text-xs font-medium text-ink-mute/70">{t.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
