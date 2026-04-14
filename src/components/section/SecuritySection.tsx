"use client";

export default function SecuritySection() {
  return (
    <section
      id="security"
      className="relative py-20 sm:py-24 px-4 md:px-8 bg-gradient-to-b from-purple-50 via-white to-purple-100 overflow-hidden"
    >
      {/* Decorative gradient blob for depth */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-gradient-to-tr from-purple-200 via-purple-300 to-purple-400 rounded-full blur-3xl opacity-25 -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-100 via-purple-200 to-purple-300 rounded-full blur-2xl opacity-20 -z-10" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Illustration */}
        <div className="md:w-1/2 flex justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-200 via-purple-100 to-transparent rounded-full blur-3xl opacity-30 -z-10" />
          <img
            src="/undraw_two-factor-authentication_8tds.svg"
            alt="Security illustration"
            className="w-72 h-72 md:w-80 md:h-80 object-contain drop-shadow-lg"
          />
        </div>

        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 shadow-md border border-purple-100">
          <h2 className="text-3xl md:text-4xl font-extrabold text-purple-900 leading-tight">
            Robust Security You Can Trust
          </h2>
          <p className="mt-4 text-purple-700 text-base md:text-lg leading-relaxed">
            We take your data security seriously. Our platform is built with advanced encryption, secure authentication, and continuous system monitoring to ensure your information stays protected at every level.
          </p>
          <ul className="mt-6 list-disc list-inside text-gray-700 space-y-3 text-left md:pl-3">
            <li>End-to-end data encryption (AES-256)</li>
            <li>Multi-factor authentication for all users</li>
            <li>Regular security audits and compliance checks</li>
            <li>Role-based access control for admin and users</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
