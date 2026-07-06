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
    <section id="pricing" className="py-16">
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
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-[720px] mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, ease: "easeOut" },
                },
              }}
              className={`rounded-[8px] p-4 border flex flex-col ${
                plan.featured
                  ? "bg-primary text-white border-primary"
                  : "bg-surface-card text-ink border-border"
              }`}
            >
              {plan.featured && (
                <span className="text-[11px] font-medium uppercase tracking-[0.5px] text-white/80 mb-1">
                  Most popular
                </span>
              )}
              <h3 className="text-[14px] font-semibold leading-[1.3]">
                {plan.name}
              </h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-[20px] font-semibold leading-[1.2] -tracking-[0.15px]">
                  {plan.price}
                </span>
                {plan.suffix && (
                  <span className="text-[12px] text-ink-mute">
                    {plan.suffix}
                  </span>
                )}
              </div>
              <p className="mt-2 text-[13px] leading-[1.35] text-ink-secondary flex-1">
                {plan.description}
              </p>
              <div className="mt-4">
                <Button
                  variant={plan.featured ? "ghost" : "primary"}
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
