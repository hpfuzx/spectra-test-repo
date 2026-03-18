import React from "react";

export interface InputProps {
  type?: "text" | "email" | "password" | "number";
  placeholder?: string;
  disabled?: boolean;
  label?: string;
  helperText?: string;
  errorText?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({
  type = "text",
  placeholder,
  disabled = false,
  label,
  helperText,
  errorText,
  value,
  onChange,
}: InputProps) {
  return (
    <div className="input-wrapper">
      {label && <label className="input-label">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onChange={onChange}
        className={`input ${errorText ? "input-error" : ""}`}
      />
      {errorText ? (
        <span className="input-error-text">{errorText}</span>
      ) : helperText ? (
        <span className="input-helper">{helperText}</span>
      ) : null}
    </div>
  );
}
