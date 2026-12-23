const OPEN_HOUR = 10;
const CLOSE_HOUR = 22;

export type OpenStatus = { open: boolean; label: string };

export function getOpenStatus(now = new Date()): OpenStatus {
  const hour =
    Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Lima",
        hour: "numeric",
        hourCycle: "h23",
      }).format(now),
    ) % 24;
  const open = hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  return open
    ? { open, label: "Abierto ahora · hasta las 10:00 p. m." }
    : { open, label: "Cerrado · abrimos 10:00 a. m." };
}
