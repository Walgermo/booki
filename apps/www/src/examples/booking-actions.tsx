import { Button, personOnlyFor } from "@booki-aui/react/base";
import { bookingPolicy } from "./booking-policy";

export function BookingActions(props: { onHold: () => void; onConfirm: () => void }) {
  return (
    <>
      <Button variant="secondary" onClick={props.onHold}>
        Hold 14:00
      </Button>
      <Button data-agent-confirm={personOnlyFor(bookingPolicy, "booking.confirm")} onClick={props.onConfirm}>
        Confirm booking
      </Button>
    </>
  );
}
