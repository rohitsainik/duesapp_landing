import { Step } from "@/types/page";

export default function StepCard({ number, title, description }: Step) {
  return (
    <div className="group relative flex flex-col items-center text-center bg-gradient-to-b from-purple-900 via-purple-800 to-purple-950 rounded-2xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-purple-600/30 border border-purple-700/30">
      {/* Step Number */}
      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white flex items-center justify-center text-lg font-bold shadow-md group-hover:scale-110 transition-transform duration-300">
        {number}
      </div>

      {/* Content */}
      <div className="mt-4">
        <h4 className="text-xl font-semibold text-white group-hover:text-purple-200 transition-colors duration-300">
          {title}
        </h4>
        <p className="text-purple-200/80 text-sm mt-2 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Subtle Glow on Hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300 pointer-events-none" />
    </div>
  );
}
