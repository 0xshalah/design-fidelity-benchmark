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
    <section id="pricing" className="py-24 bg-canvas-soft">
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
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[960px] mx-auto"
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
              className={`rounded-[12px] p-8 border flex flex-col ${
                plan.featured
                  ? "bg-canvas-night text-on-dark border-transparent shadow-[0_8px_24px_rgba(0,0,0,0.12),0_2px_6px_rgba(0,0,0,0.06)]"
                  : "bg-canvas text-ink border-hairline shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              }`}
            >
              {plan.featured && (
                <span className="text-xs font-normal uppercase tracking-[0.1em] text-on-dark/70 mb-2">
                  Most popular
                </span>
              )}
              <h3
                className="text-[22px] font-medium leading-[1.2]"
                style={{ letterSpacing: 0 }}
              >
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span
                  className="text-[28px] font-medium leading-[1.2]"
                  style={{ letterSpacing: "-0.42px" }}
                >
                  {plan.price}
                </span>
                {plan.suffix && (
                  <span className="text-sm font-normal opacity-70">
                    {plan.suffix}
                  </span>
                )}
              </div>
              <p className="mt-4 text-[16px] font-normal leading-[1.5] opacity-80 flex-1">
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
