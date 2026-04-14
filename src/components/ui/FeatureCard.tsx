import { Feature } from "@/types/page";

export default function FeatureCard({ icon: Icon, title, description, gradient }: Feature) {
  return (
    <div className="group relative bg-gradient-to-b from-purple-950 via-purple-900 to-purple-950 border border-purple-800/40 rounded-2xl p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-purple-700/30">
      {/* Icon Container */}
      <div
        className={`mx-auto mb-5 w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-white text-2xl shadow-md group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white group-hover:text-purple-200 transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm text-purple-200/80 leading-relaxed">
        {description}
      </p>

      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300 pointer-events-none" />
    </div>
  );
}
