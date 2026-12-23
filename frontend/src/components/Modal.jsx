import React, { useEffect } from "react";
import { FaTimes } from "react-icons/fa";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "560px",
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="overlay" onClick={onClose} style={{ zIndex: 1050 }} />
      <div
        className="modal-dialog-centered position-fixed top-50 start-50 translate-middle w-100 p-3"
        style={{ maxWidth, zIndex: 1060 }}
      >
        <div
          className="modal-content shadow-lg border-0"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "20px",
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div className="d-flex align-items-center justify-content:space-between px-4 py-3 border-bottom">
            <h5 className="fw-bold mb-0 text-dark">{title}</h5>
            <button
              onClick={onClose}
              className="btn btn-light btn-sm rounded-circle p-2 d-grid place-items-center"
              style={{ width: "36px", height: "36px", border: "0", background: "#F0F4F6" }}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>
          </div>

          {/* Body with internal scroll */}
          <div className="p-4 overflow-y-auto" style={{ maxHeight: "calc(90vh - 120px)" }}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
