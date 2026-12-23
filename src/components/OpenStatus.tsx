import { useEffect, useState } from "react";
import { getOpenStatus } from "../utils/openStatus";

export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState(getOpenStatus);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className={`flex min-w-0 items-center gap-2.5 text-base font-medium ${className}`}>
      <span
        aria-hidden
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${status.open ? "bg-[#4f8a43]" : "bg-terracota"}`}
      />
      <span>{status.label}</span>
    </p>
  );
}
