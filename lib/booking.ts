export function phuketNow(now = new Date()) {
  const iso = new Date(now.getTime() + 7 * 3600000).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}
export const slots = Array.from(
  { length: 19 },
  (_, i) => 11 + Math.floor(i / 2) + ":" + (i % 2 ? "30" : "00"),
);
export function validDate(value: string) {
  return (
    /^\d{4}-\d\d-\d\d$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().startsWith(value)
  );
}
