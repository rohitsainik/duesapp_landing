"use client";

import { STATS } from "@/lib/constants";
import StatCard from "../ui/StatCard";

export default function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Accent underline */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative inline-block pb-2 mb-4">
          Key Statistics
          <span className="absolute left-0 bottom-0 w-20 h-1 bg-blue-600 rounded"></span>
        </h2>

        <p className="mt-2 md:mt-0 text-gray-600 max-w-2xl mx-auto mb-12">
          See how our platform is making a difference in loan management.
        </p>

        {/* Stats grid with subtle shadow and hover */}
        <div className="mt-8 grid gap-8 md:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <StatCard {...stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
