"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const companies = [
  "Lumos",
  "Rove",
  "Cadence",
  "Aperture",
  "Vantage",
  "Nexus",
];

export function LogoCloud() {
  return (
    <section className="py-12 border-y border-border">
      <Container>
        <p className="text-center text-[12px] font-medium text-ink-mute uppercase tracking-[0.5px] mb-6">
          Trusted by teams shipping fast
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
        >
          {companies.map((company) => (
            <span
              key={company}
              className="text-[14px] text-ink-mute/60"
            >
              {company}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
