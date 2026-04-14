import { Testimonial } from "@/types/page";
import Image from "next/image";

interface TestimonialCardProps extends Testimonial {}

export default function TestimonialCard({
  name,
  role,
  company,
  content,
  rating,
  avatar,
}: TestimonialCardProps) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <svg
      key={i}
      className={`w-5 h-5 ${
        i < rating ? "text-yellow-400" : "text-gray-300"
      }`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.973c.3.922-.755 1.688-1.538 1.118l-3.386-2.46a1 1 0 00-1.175 0l-3.386 2.46c-.783.57-1.838-.196-1.538-1.118l1.286-3.973a1 1 0 00-.364-1.118L2.04 9.4c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.974z" />
    </svg>
  ));

  return (
    <div className="relative bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center border border-purple-100 hover:shadow-xl transition">
      {/* Subtle gradient ring */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-100 via-white to-purple-50 opacity-60 -z-10" />

      <Image
        src={avatar}
        alt={`${name} avatar`}
        width={80}
        height={80}
        className="rounded-full object-cover border-4 border-purple-200 shadow-sm"
      />
      <p className="mt-6 text-gray-700 italic leading-relaxed">“{content}”</p>

      <div className="flex mt-4 justify-center">{stars}</div>

      <div className="mt-5">
        <p className="font-semibold text-gray-900">{name}</p>
        <p className="text-purple-700 text-sm font-medium">
          {role} @ {company}
        </p>
      </div>
    </div>
  );
}
