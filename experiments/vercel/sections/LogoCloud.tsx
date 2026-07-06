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
    <section className="py-16 border-y border-hairline">
      <Container>
        <p className="text-center text-sm font-semibold text-ink-tertiary uppercase tracking-[0.08em] mb-8">
          Trusted by teams shipping fast
        </p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {companies.map((company) => (
            <span
              key={company}
              className="text-lg font-medium text-ink-muted"
            >
              {company}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
