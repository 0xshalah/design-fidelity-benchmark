"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <div
        className="absolute inset-0 top-0 h-[60vh] opacity-60"
        style={{
          background:
            "linear-gradient(135deg, #ff7a5c 0%, #ffb89e 30%, #bca7e8 60%, #a78bfa 80%)",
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
            className="text-[40px] sm:text-[56px] md:text-[72px] font-normal leading-[1.05] text-ink font-display"
            style={{ letterSpacing: "-0.03em" }}
          >
            Plan less. Do more.
          </h1>
          <p className="mt-6 text-[17px] font-normal leading-[1.6] text-ink-secondary max-w-[600px] mx-auto">
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-10">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
          <p className="mt-4 text-sm font-medium text-ink-mute">
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
