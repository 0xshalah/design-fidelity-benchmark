"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-16 md:pt-20 md:pb-20 bg-canvas">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[720px] mx-auto text-center"
        >
          <h1
            className="text-[34px] sm:text-[40px] md:text-[56px] font-semibold leading-[1.07] text-ink"
            style={{ letterSpacing: "-0.28px" }}
          >
            Plan less. Do more.
          </h1>
          <p
            className="mt-4 text-[17px] leading-[1.47] text-ink-muted-80 max-w-[600px] mx-auto"
            style={{ letterSpacing: "-0.374px" }}
          >
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-8">
            <Button href="/signup" variant="primary" size="lg">
              Start free trial
            </Button>
          </div>
          <p
            className="mt-3 text-[14px] leading-[1.43] text-ink-muted-48"
            style={{ letterSpacing: "-0.224px" }}
          >
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
