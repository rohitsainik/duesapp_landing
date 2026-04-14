import { PricingPlan } from "@/types/page";

interface PricingCardProps extends PricingPlan {}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  popular,
  cta,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border p-6 shadow-sm hover:shadow-lg transition ${
        popular ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"
      }`}
    >
      {popular && (
        <div className="absolute top-0 right-0 rounded-bl-lg bg-blue-600 text-white text-xs font-semibold px-3 py-1">
          Most Popular
        </div>
      )}

      <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
      <p className="mt-2 text-3xl font-bold text-gray-900">
        {price}{" "}
        <span className="text-base font-normal text-gray-600">{period}</span>
      </p>
      <p className="mt-4 text-gray-700">{description}</p>

      <ul className="mt-6 mb-6 space-y-2 text-gray-600 list-disc list-inside">
        {features.map((feature, idx) => (
          <li key={idx}>{feature}</li>
        ))}
      </ul>

      <button
        className={`mt-auto rounded-md py-2 px-4 font-semibold text-white ${
          popular ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-800 hover:bg-gray-900"
        } transition`}
      >
        {cta}
      </button>
    </div>
  );
}
