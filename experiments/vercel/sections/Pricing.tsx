"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const plans = [
  {
    name: "Starter",
    price: "Free",
    suffix: "",
    description: "Up to 3 projects, 5 team members, basic boards and docs.",
    cta: "Get started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$12",
    suffix: "/seat/month",
    description:
      "Unlimited projects, timelines, reports, and 50 GB storage.",
    cta: "Start trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Contact us",
    suffix: "",
    description: "SSO, dedicated support, custom roles, and on-premise option.",
    cta: "Talk to sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-32">
      <Container>
        <SectionHeader
          headline="Simple pricing. No surprises."
          subheadline="Start free. Upgrade when you grow."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[960px] mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.3, ease: "easeOut" },
                },
              }}
              className={`p-8 border flex flex-col ${
                plan.featured
                  ? "bg-primary text-white border-primary"
                  : "bg-canvas-elevated text-ink border-hairline"
              }`}
            >
              {plan.featured && (
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70 mb-2">
                  Most popular
                </span>
              )}
              <h3
                className="text-[24px] font-semibold leading-[1.3]"
                style={{ letterSpacing: "-0.24px" }}
              >
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span
                  className="text-[32px] font-semibold leading-[1.15]"
                  style={{ letterSpacing: "-0.64px" }}
                >
                  {plan.price}
                </span>
                {plan.suffix && (
                  <span className="text-sm text-ink-tertiary">
                    {plan.suffix}
                  </span>
                )}
              </div>
              <p className="mt-4 text-base leading-[1.6] text-ink-secondary flex-1">
                {plan.description}
              </p>
              <div className="mt-8">
                <Button
                  variant={plan.featured ? "dark" : "primary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
