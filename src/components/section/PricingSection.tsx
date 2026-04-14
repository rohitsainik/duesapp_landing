"use client";

import { PRICING_PLANS } from "@/lib/constants";
import PricingCard from "../ui/PricingCard";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Pricing Plans
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Choose the plan that fits your business needs.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {PRICING_PLANS.map((plan, idx) => (
            <PricingCard key={idx} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
