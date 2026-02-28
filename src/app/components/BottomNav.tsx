import { useNavigate, useLocation } from "react-router";
import { Home, Pill, Calendar, Users, User } from "lucide-react";

const tabs = [
  { icon: Home, label: "Home", path: "/home" },
  { icon: Pill, label: "Medicines", path: "/medicines" },
  { icon: Calendar, label: "Calendar", path: "/calendar" },
  { icon: Users, label: "Family", path: "/family" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 flex items-center justify-around px-4"
      style={{
        width: "393px",
        height: "88px",
        background: "rgba(20, 27, 58, 0.85)",
        backdropFilter: "blur(24px)",
        borderTop: "1px solid rgba(124, 58, 237, 0.2)",
      }}
    >
      {tabs.map(({ icon: Icon, label, path }) => {
        const active = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className="flex flex-col items-center gap-1 min-w-[44px] min-h-[44px] justify-center"
            style={{ transition: "transform 150ms" }}
          >
            <div className="relative">
              {active && (
                <div
                  className="absolute inset-0 rounded-full blur-md opacity-60"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", transform: "scale(1.5)" }}
                />
              )}
              <Icon
                size={22}
                style={{
                  color: active ? "#A78BFA" : "#64748B",
                  position: "relative",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "10px",
                fontWeight: active ? 600 : 400,
                background: active ? "linear-gradient(135deg, #7C3AED, #EC4899)" : undefined,
                WebkitBackgroundClip: active ? "text" : undefined,
                WebkitTextFillColor: active ? "transparent" : "#64748B",
                color: active ? undefined : "#64748B",
              }}
            >
              {label}
            </span>
            {active && (
              <div
                className="absolute bottom-2 rounded-full"
                style={{
                  width: "32px",
                  height: "3px",
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  position: "absolute",
                  bottom: "8px",
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
