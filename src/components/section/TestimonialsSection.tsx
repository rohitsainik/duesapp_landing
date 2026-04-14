"use client";

import { TESTIMONIALS } from "@/lib/constants";
import TestimonialCard from "../ui/TestimonialCard";

export default function TestimonialsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-purple-50 via-white to-purple-100 px-4 md:px-8 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-10 w-56 h-56 bg-purple-200 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <div className="inline-block mb-4 px-4 py-1 text-sm font-semibold bg-purple-100 text-purple-700 rounded-full shadow-sm">
          Testimonials
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
          Trusted by Admins and Users Alike
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed tracking-wide">
          Hear how LoanApp simplifies loan tracking and management for teams that value transparency and efficiency.
        </p>

        {/* Cards */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div
              key={idx}
              className="transform hover:-translate-y-2 transition duration-300"
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
