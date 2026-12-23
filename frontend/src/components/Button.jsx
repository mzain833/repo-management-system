import React from "react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) {
  const variantClass = variant === "outline" ? "btn-outline-primary" : `btn-${variant}`;
  const sizeClass = size !== "md" ? `btn-${size}` : "";

  return (
    <button type={type} disabled={disabled || loading} className={`btn ${variantClass} ${sizeClass} ${className}`.trim()} {...props}>
      {loading ? (
        <span className="d-inline-flex align-items-center gap-2">
          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
          <span>Loading…</span>
        </span>
      ) : children}
    </button>
  );
}
