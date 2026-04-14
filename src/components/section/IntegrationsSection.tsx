"use client";

import Image from "next/image";

const integrations = [
  { name: "Stripe", logo: "/integrations/stripe.svg", category: "Payments" },
  { name: "Plaid", logo: "/integrations/plaid.svg", category: "Banking" },
  { name: "Twilio", logo: "/integrations/twilio.svg", category: "Communication" },
  { name: "SendGrid", logo: "/integrations/sendgrid.svg", category: "Email" },
  { name: "QuickBooks", logo: "/integrations/quickbooks.svg", category: "Accounting" },
  { name: "Zapier", logo: "/integrations/zapier.svg", category: "Automation" },
];

export default function IntegrationsSection() {
  return (
    <section className="py-20 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Seamless Integrations
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Connect with the tools you already use to streamline your loan management workflow.
        </p>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-center">
          {integrations.map(({ name, logo }) => (
            <div
              key={name}
              className="flex items-center justify-center p-4 filter grayscale hover:grayscale-0 transition duration-300"
              title={name}
            >
              <Image
                src={logo}
                alt={`${name} logo`}
                width={100}
                height={40}
                className="object-contain"
                unoptimized={true}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
