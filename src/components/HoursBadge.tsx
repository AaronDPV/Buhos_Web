import { schedule } from "../data/menu";

const tones = {
  light: "text-espresso",
  dark: "text-crema",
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
    <ul className={`space-y-1 ${className}`}>
      {schedule.map((row) => (
        <li key={row.days} className={`flex items-start gap-2 text-base font-medium ${tones[tone]}`}>
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="mt-[3px] shrink-0 opacity-70"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>
            {row.days} ·{" "}
            <span className="whitespace-nowrap">{row.hours}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
