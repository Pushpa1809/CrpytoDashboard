interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      style={{
        padding: "20px",
        margin: "20px",
        backgroundColor: "#ffe6e6",
        border: "1px solid #ff4d4d",
        borderRadius: "8px",
        color: "#cc0000",
        textAlign: "center",
      }}
    >
      <p style={{ marginBottom: "10px" }}>{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "#ff4d4d",
            color: "white",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      )}
    </div>
  );
}
