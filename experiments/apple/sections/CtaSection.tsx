"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaSection() {
  return (
    <section className="py-20 bg-surface-black text-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[640px] mx-auto text-center"
        >
          <h2
            className="text-[34px] sm:text-[40px] font-semibold leading-[1.1] text-white"
            style={{ letterSpacing: "-0.374px" }}
          >
            Start moving work today
          </h2>
          <p
            className="mt-4 text-[17px] leading-[1.47] text-body-muted"
            style={{ letterSpacing: "-0.374px" }}
          >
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
