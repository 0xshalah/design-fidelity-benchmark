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
        <p className="text-center text-[13px] font-medium text-ink-mute uppercase tracking-[0.05em] mb-8">
          Trusted by teams shipping fast
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {companies.map((company) => (
            <span
              key={company}
              className="text-[17px] font-normal text-ink-mute/50"
            >
              {company}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
