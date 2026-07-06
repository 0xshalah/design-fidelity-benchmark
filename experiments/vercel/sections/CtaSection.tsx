"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaSection() {
  return (
    <section className="py-32 bg-canvas-soft border-t border-hairline">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-[640px] mx-auto text-center"
        >
          <h2
            className="text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-ink"
            style={{ letterSpacing: "-0.8px" }}
          >
            Start moving work today
          </h2>
          <p className="mt-4 text-lg leading-[1.6] text-ink-secondary">
            Join thousands of teams already using Flowboard. Free for 14 days.
          </p>
          <div className="mt-10">
            <Button href="/signup" variant="primary" size="lg">
              Start free trial
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
