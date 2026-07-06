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
    <section className="py-32 bg-canvas-soft">
      <Container>
        <SectionHeader headline="Loved by teams who ship fast" />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3, ease: "easeOut" },
                },
              }}
              className="bg-canvas-elevated border border-hairline p-6"
            >
              <Quote size={20} className="text-primary/30 mb-4" />
              <p className="text-base leading-[1.6] text-ink mb-6">
                {t.quote}
              </p>
              <p className="text-sm font-medium text-ink-secondary">{t.name}</p>
              <p className="text-xs text-ink-tertiary">{t.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
