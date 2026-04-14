import { Stat } from "@/types/page";

export default function StatCard({ value, label }: Stat) {
  return (
    <div className="bg-white rounded-lg shadow p-6 text-center">
      <p className="text-3xl font-bold text-blue-600">{value}</p>
      <p className="mt-2 text-gray-600 font-medium">{label}</p>
    </div>
  );
}
