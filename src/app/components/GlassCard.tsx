import { ReactNode, CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  glow?: "purple" | "green" | "amber" | "red" | "pink" | "none";
  padding?: string;
}

const glowColors = {
  purple: "rgba(124, 58, 237, 0.25)",
  green: "rgba(16, 185, 129, 0.25)",
  amber: "rgba(245, 158, 11, 0.25)",
  red: "rgba(239, 68, 68, 0.25)",
  pink: "rgba(236, 72, 153, 0.25)",
  none: "transparent",
};

const borderColors = {
  purple: "rgba(124, 58, 237, 0.3)",
  green: "rgba(16, 185, 129, 0.3)",
  amber: "rgba(245, 158, 11, 0.3)",
  red: "rgba(239, 68, 68, 0.3)",
  pink: "rgba(236, 72, 153, 0.3)",
  none: "rgba(124, 58, 237, 0.15)",
};

export function GlassCard({
  children,
  className = "",
  style = {},
  onClick,
  glow = "purple",
  padding = "24px",
}: GlassCardProps) {
  return (
    <div
      className={`rounded-3xl ${className}`}
      onClick={onClick}
      style={{
        background: "rgba(30, 39, 73, 0.6)",
        backdropFilter: "blur(24px)",
        border: `1px solid ${borderColors[glow]}`,
        boxShadow: `0 8px 32px ${glowColors[glow]}`,
        padding,
        cursor: onClick ? "pointer" : undefined,
        transition: "transform 200ms, box-shadow 200ms",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
