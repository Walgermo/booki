import { Button } from "@booki-aui/react";
import { useState } from "react";

export function TaskButton({
  label,
  totalLabel,
  onAdded,
}: {
  label: string;
  totalLabel: string;
  onAdded?: () => void;
}) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Button
        onClick={() => {
          setCount((previous) => previous + 1);
          onAdded?.();
        }}
      >
        {label}
      </Button>
      <p role="status">
        {totalLabel} {count}
      </p>
    </div>
  );
}
