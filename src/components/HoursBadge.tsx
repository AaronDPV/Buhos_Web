import { schedule } from "../data/menu";

const tones = {
  light: "bg-matcha text-espresso",
  dark: "bg-crema/10 text-crema ring-1 ring-crema/25",
};

export default function HoursBadge({
  tone = "light",
  className = "",
}: {
  tone?: keyof typeof tones;
  className?: string;
}) {
  if (schedule.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {schedule.map((row) => (
        <li key={row.days} className={`rounded-2xl px-3.5 py-1.5 text-sm font-medium ${tones[tone]}`}>
          {row.days} · {row.hours}
        </li>
      ))}
    </ul>
  );
}
