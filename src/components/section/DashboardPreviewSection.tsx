"use client";

export default function DashboardPreviewSection() {
  return (
    <section className="py-20 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Intuitive Dashboard Preview
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Manage users, loans, repayments, and deposits all from one centralized dashboard designed to give you full control and insight.
          </p>
          <p className="mt-2 text-lg text-gray-600">
            Experience real-time updates and easy navigation built for admins and users alike.
          </p>
        </div>

        {/* Image / Preview */}
        <div className="md:w-1/2">
          <img
            src="/Screenshot_Dashboard.png"
            alt="Dashboard preview screenshot"
            className="rounded-lg shadow-xl border border-gray-200 max-w-full"
          />
        </div>
      </div>
    </section>
  );
}
