import React from "react";

export default function Stat({ icon: Icon, label, value, meta }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        {Icon && <span className="stat-icon"><Icon aria-hidden="true" /></span>}
      </div>
      <strong className="stat-value">{value ?? 0}</strong>
      {meta && <span className="stat-meta">{meta}</span>}
    </article>
  );
}
