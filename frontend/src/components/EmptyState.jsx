import React from "react";
import { FaRegFolderOpen } from "react-icons/fa";

export default function EmptyState({
  title = "No data found",
  description = "There are no items to display right now.",
  action,
  icon = <FaRegFolderOpen size={32} />,
}) {
  return (
    <div
      className="text-center p-5 my-3"
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px dashed #CBD5E1",
        borderRadius: "20px",
        color: "#5E6D75",
      }}
    >
      <div className="mb-3 text-teal" style={{ color: "#0F766E" }}>
        {icon}
      </div>
      <h5 className="fw-bold text-dark mb-1">{title}</h5>
      <p className="text-muted small mb-3" style={{ maxWidth: "380px", margin: "0 auto" }}>
        {description}
      </p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
