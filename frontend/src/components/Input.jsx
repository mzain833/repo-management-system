import React from "react";

export default function Input({
  label,
  error,
  id,
  className = "",
  type = "text",
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="mb-3">
      {label && (
        <label htmlFor={inputId} className="form-label fw-bold text-dark small mb-1">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={`form-control ${error ? "is-invalid" : ""} ${className}`}
        style={{
          borderRadius: "12px",
          minHeight: "44px",
          padding: "10px 14px",
          borderColor: error ? "#c34444" : "#E3E9EC",
          boxShadow: "none",
        }}
        {...props}
      />
      {error && <div className="invalid-feedback d-block small mt-1">{error}</div>}
    </div>
  );
}
