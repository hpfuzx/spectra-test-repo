import React from "react";

export interface ToggleProps {
  checked?: boolean;
  disabled?: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
}

export function Toggle({
  checked = false,
  disabled = false,
  label,
  onChange,
}: ToggleProps) {
  return (
    <label className={`toggle ${disabled ? "toggle-disabled" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="toggle-track" />
      {label && <span className="toggle-label">{label}</span>}
    </label>
  );
}
