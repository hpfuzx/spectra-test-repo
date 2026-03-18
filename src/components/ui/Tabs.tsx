import React from "react";

export interface TabsProps {
  items: { label: string; value: string }[];
  activeTab?: string;
  onTabChange?: (value: string) => void;
}

export function Tabs({
  items,
  activeTab,
  onTabChange,
}: TabsProps) {
  return (
    <div className="tabs">
      {items.map((item) => (
        <button
          key={item.value}
          className={`tab ${activeTab === item.value ? "tab-active" : ""}`}
          onClick={() => onTabChange?.(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
