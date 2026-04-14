"use client";

import { FAQS } from "@/lib/constants";
import FAQItem from "../ui/FAQItem";

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-gray-50 px-4 md:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-gray-600">
          Answers to the most common questions about our loan platform.
        </p>

        <div className="mt-12">
          {FAQS.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
