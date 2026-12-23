import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import Button from "./Button";

export default function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the requested data from the server. Please try again.",
  onRetry,
}) {
  return (
    <div
      className="text-center p-5 my-3"
      style={{
        backgroundColor: "#FCECEC",
        border: "1px solid #F5C6CB",
        borderRadius: "20px",
        color: "#C34444",
      }}
    >
      <div className="mb-3">
        <FaExclamationTriangle size={32} />
      </div>
      <h5 className="fw-bold mb-1" style={{ color: "#991B1B" }}>{title}</h5>
      <p className="small mb-3" style={{ maxWidth: "400px", margin: "0 auto", color: "#5E6D75" }}>
        {message}
      </p>
      {onRetry && (
        <Button variant="danger" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}
