import React from "react";

export interface CardProps {
  padding?: "sm" | "md" | "lg";
  hover?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Card({
  padding = "md",
  hover = false,
  children,
  className,
}: CardProps) {
  return (
    <div className={`card card-${padding} ${hover ? "card-hover" : ""} ${className ?? ""}`}>
      {children}
    </div>
  );
}
