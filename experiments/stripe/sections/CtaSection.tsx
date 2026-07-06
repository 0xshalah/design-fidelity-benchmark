"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaSection() {
  return (
    <section className="py-24 bg-canvas-cream">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[640px] mx-auto text-center"
        >
          <h2
            className="text-[32px] sm:text-[48px] font-light leading-[1.15] text-ink"
            style={{ letterSpacing: "-0.96px" }}
          >
            Start moving work today
          </h2>
          <p className="mt-4 text-lg font-light leading-[1.4] text-ink-secondary">
            Join thousands of teams already using Flowboard. Free for 14 days.
          </p>
          <div className="mt-10">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
