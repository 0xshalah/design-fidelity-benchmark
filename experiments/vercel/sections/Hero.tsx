"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-[800px] mx-auto text-center"
        >
          <h1
            className="text-[40px] sm:text-[56px] md:text-[80px] font-bold leading-[1.0] text-ink"
            style={{ letterSpacing: "-3.2px" }}
          >
            Plan less. Do more.
          </h1>
          <p className="mt-6 text-xl leading-[1.6] text-ink-secondary max-w-[600px] mx-auto">
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-10">
            <Button href="/signup" variant="primary" size="lg">
              Start free trial
            </Button>
          </div>
          <p className="mt-4 text-sm leading-[1.6] text-ink-tertiary">
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
