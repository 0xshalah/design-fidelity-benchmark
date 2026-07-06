"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <div
        className="absolute inset-0 top-0 h-[60vh] opacity-80"
        style={{
          background:
            "linear-gradient(135deg, #f5e9d4 0%, #fde68a 15%, #c4b5fd 35%, #a78bfa 50%, #533afd 70%, #ea2261 85%, #f96bee 100%)",
          filter: "blur(60px)",
          transform: "scale(1.2)",
        }}
      />
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[720px] mx-auto text-center"
        >
          <h1
            className="text-[48px] sm:text-[56px] font-light leading-[1.03] text-ink"
            style={{ letterSpacing: "-1.4px" }}
          >
            Plan less. Do more.
          </h1>
          <p className="mt-6 text-lg font-light leading-[1.4] text-ink-secondary max-w-[600px] mx-auto">
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-10">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
          <p className="mt-4 text-sm font-light text-ink-mute">
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
