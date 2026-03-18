import React from "react";

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
  fallback?: string;
}

export function Avatar({
  src,
  alt = "",
  size = "md",
  fallback,
}: AvatarProps) {
  return (
    <div className={`avatar avatar-${size}`}>
      {src ? (
        <img src={src} alt={alt} className="avatar-img" />
      ) : (
        <span className="avatar-fallback">{fallback ?? alt.charAt(0)}</span>
      )}
    </div>
  );
}
