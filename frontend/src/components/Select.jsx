import React from "react";

export default function Select({
  label,
  error,
  id,
  children,
  className = "",
  ...props
}) {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="mb-3">
      {label && (
        <label htmlFor={selectId} className="form-label fw-bold text-dark small mb-1">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`form-select ${error ? "is-invalid" : ""} ${className}`}
        style={{
          borderRadius: "12px",
          minHeight: "44px",
          padding: "10px 14px",
          borderColor: error ? "#c34444" : "#E3E9EC",
          boxShadow: "none",
        }}
        {...props}
      >
        {children}
      </select>
      {error && <div className="invalid-feedback d-block small mt-1">{error}</div>}
    </div>
  );
}
