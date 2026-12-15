import { GuestForm } from "./GuestForm";
export function ContactForm({ thai = false }: { thai?: boolean }) {
  return <GuestForm thai={thai} booking={false} />;
}
