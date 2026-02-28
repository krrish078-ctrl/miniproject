import { ReactNode, CSSProperties } from "react";

interface GradientButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  style?: CSSProperties;
  fullWidth?: boolean;
  disabled?: boolean;
}

export function GradientButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  style = {},
  fullWidth = false,
  disabled = false,
}: GradientButtonProps) {
  if (variant === "primary") {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center justify-center gap-2 ${fullWidth ? "w-full" : ""} ${className}`}
        style={{
          background: disabled
            ? "rgba(124, 58, 237, 0.3)"
            : "linear-gradient(135deg, #7C3AED, #EC4899)",
          color: "#F8FAFC",
          borderRadius: "16px",
          padding: "14px 24px",
          fontFamily: "'Poppins', sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          border: "none",
          cursor: disabled ? "not-allowed" : "pointer",
          boxShadow: disabled ? "none" : "0 8px 32px rgba(124, 58, 237, 0.35)",
          transition: "transform 150ms, box-shadow 150ms",
          opacity: disabled ? 0.6 : 1,
          ...style,
        }}
        onMouseDown={(e) => {
          if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.95)";
        }}
        onMouseUp={(e) => {
          if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
        }}
      >
        {children}
      </button>
    );
  }

  if (variant === "secondary") {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center justify-center gap-2 ${fullWidth ? "w-full" : ""} ${className}`}
        style={{
          background: "transparent",
          color: "#A78BFA",
          borderRadius: "16px",
          padding: "13px 24px",
          fontFamily: "'Poppins', sans-serif",
          fontSize: "16px",
          fontWeight: 600,
          border: "2px solid transparent",
          backgroundClip: "padding-box",
          boxShadow: "inset 0 0 0 2px rgba(124, 58, 237, 0.5)",
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "transform 150ms",
          opacity: disabled ? 0.6 : 1,
          ...style,
        }}
        onMouseDown={(e) => {
          if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.95)";
        }}
        onMouseUp={(e) => {
          if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
        }}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 ${fullWidth ? "w-full" : ""} ${className}`}
      style={{
        background: "transparent",
        color: "#94A3B8",
        borderRadius: "16px",
        padding: "14px 24px",
        fontFamily: "'Poppins', sans-serif",
        fontSize: "16px",
        fontWeight: 600,
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "transform 150ms",
        opacity: disabled ? 0.6 : 1,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
