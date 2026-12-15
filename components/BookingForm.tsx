import { GuestForm } from "./GuestForm";
export function BookingForm({ thai = false }: { thai?: boolean }) {
  return <GuestForm thai={thai} booking={true} />;
}
