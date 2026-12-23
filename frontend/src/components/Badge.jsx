import React from "react";

export default function Badge({ children, variant = "success", className = "", ...props }) {
  const allowed = ["success", "warning", "danger", "info", "primary", "neutral"];
  const tone = allowed.includes(variant) ? variant : "neutral";
  return <span className={`ui-badge ui-badge-${tone} ${className}`.trim()} {...props}>{children}</span>;
}
