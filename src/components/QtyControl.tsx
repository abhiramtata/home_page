import React from "react";
import Button from "./Button";

type Props = {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
};

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

const QtyControl: React.FC<Props> = ({ value, onChange, min = 0, max = 99 }) => {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <Button onClick={() => onChange(clamp(value - 1, min, max))}>-</Button>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const raw = e.target.value;
          if (raw === "") return;                    // don't drop item while user clears the box
          const n = Number(raw);
          if (Number.isNaN(n)) return;
          onChange(clamp(n, min, max));              // always keep ≥ min
        }}
        style={{ width: 50, textAlign: "center" }}
      />
      <Button onClick={() => onChange(clamp(value + 1, min, max))}>+</Button>
    </div>
  );
};

export default QtyControl;
