import React from "react";

export default function Card({ children, className = "", padding = "normal", hoverable = false, ...props }) {
  const paddingClass = {
    compact: "card-padding-compact",
    normal: "card-padding-normal",
    relaxed: "card-padding-relaxed",
    none: "card-padding-none",
  }[padding] || "card-padding-normal";

  return (
    <section className={`ui-card ${paddingClass} ${hoverable ? "ui-card-hoverable" : ""} ${className}`.trim()} {...props}>
      {children}
    </section>
  );
}
