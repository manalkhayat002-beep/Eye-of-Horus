import PolicyLayout from "../components/PolicyLayout";
import { bookingPolicy } from "../data/policies";

export default function BookingPolicy() {
  return (
    <PolicyLayout
      title="Booking Policy"
      updated="December 31, 2026"
      sections={bookingPolicy}
    />
  );
}