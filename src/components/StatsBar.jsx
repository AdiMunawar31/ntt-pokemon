import { Line } from "rc-progress";

export default function StatsBar({ label, value, max = 150 }) {
  const percent = Math.min((value / max) * 100, 100);

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm font-semibold text-gray-200">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <Line
        percent={percent}
        strokeWidth={1}
        strokeColor="#22c55e"
        trailWidth={2}
        trailColor="rgba(255,255,255,0.2)"
        strokeLinecap="round"
      />
    </div>
  );
}
