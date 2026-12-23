import React, { useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from "react-icons/fa";

export default function Toast({
  message,
  onClose,
  type = "success", // success, danger, warning, info
  duration = 4000,
}) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, onClose, duration]);

  if (!message) return null;

  const bgStyles = {
    success: { bg: "#E8F6EF", color: "#16845B", border: "#16845B" },
    danger: { bg: "#FCECEC", color: "#C34444", border: "#C34444" },
    warning: { bg: "#FFF4DF", color: "#A96812", border: "#A96812" },
    info: { bg: "#EAF2FC", color: "#2867A5", border: "#2867A5" },
  };

  const current = bgStyles[type] || bgStyles.success;

  return (
    <div
      className="toast-fixed shadow-lg d-flex align-items-center gap-3 p-3 rounded-4"
      style={{
        position: "fixed",
        right: "24px",
        bottom: "24px",
        zIndex: 1100,
        backgroundColor: current.bg,
        color: current.color,
        border: `1px solid ${current.border}`,
        minWidth: "280px",
        maxWidth: "400px",
      }}
    >
      <div>
        {type === "success" ? <FaCheckCircle size={20} /> : <FaExclamationCircle size={20} />}
      </div>
      <div className="flex-grow-1 fw-medium small">{message}</div>
      <button
        onClick={onClose}
        className="btn p-0 border-0 bg-transparent"
        style={{ color: current.color }}
        aria-label="Close toast"
      >
        <FaTimes size={16} />
      </button>
    </div>
  );
}
