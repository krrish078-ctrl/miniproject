import { ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

interface TopBarProps {
  title: string;
  showBack?: boolean;
  rightAction?: ReactNode;
  transparent?: boolean;
}

export function TopBar({ title, showBack = false, rightAction, transparent = false }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <div
      className="flex items-center justify-between px-6"
      style={{
        height: "64px",
        background: transparent ? "transparent" : "rgba(10, 14, 39, 0.8)",
        backdropFilter: transparent ? "none" : "blur(16px)",
        borderBottom: transparent ? "none" : "1px solid rgba(124, 58, 237, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(124, 58, 237, 0.15)",
              border: "1px solid rgba(124, 58, 237, 0.3)",
            }}
          >
            <ArrowLeft size={18} color="#A78BFA" />
          </button>
        )}
        <h2
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: "18px",
            color: "#F8FAFC",
          }}
        >
          {title}
        </h2>
      </div>
      {rightAction && <div>{rightAction}</div>}
    </div>
  );
}
