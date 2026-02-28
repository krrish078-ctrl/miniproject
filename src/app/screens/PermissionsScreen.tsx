import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { Bell, Calendar, Camera } from "lucide-react";

const permissions = [
  {
    icon: Bell,
    title: "Notifications",
    description: "Get timely medicine reminders and appointment alerts",
    key: "notifications",
    color: "#7C3AED",
  },
  {
    icon: Calendar,
    title: "Calendar Access",
    description: "Sync your appointments with your device calendar",
    key: "calendar",
    color: "#EC4899",
  },
  {
    icon: Camera,
    title: "Camera",
    description: "Scan prescriptions and upload medical documents",
    key: "camera",
    color: "#10B981",
  },
];

export function PermissionsScreen() {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    notifications: true,
    calendar: false,
    camera: false,
  });

  const toggle = (key: string) => {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <div className="flex flex-col gap-6 px-6 pt-12 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-2"
        >
          <h1
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "28px",
              color: "#F8FAFC",
            }}
          >
            Allow Permissions
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: "#94A3B8" }}>
            Enable these to get the best MediCare+ experience
          </p>
        </motion.div>

        {/* Permission cards */}
        <div className="flex flex-col gap-4">
          {permissions.map(({ icon: Icon, title, description, key, color }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard padding="20px" glow={enabled[key] ? "purple" : "none"}>
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: enabled[key]
                        ? `linear-gradient(135deg, ${color}, #7C3AED)`
                        : "rgba(30, 39, 73, 0.8)",
                      boxShadow: enabled[key] ? `0 8px 20px ${color}40` : "none",
                      transition: "all 0.3s",
                    }}
                  >
                    <Icon size={24} color={enabled[key] ? "white" : "#64748B"} />
                  </div>
                  <div className="flex-1">
                    <div
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 600,
                        fontSize: "15px",
                        color: "#F8FAFC",
                        marginBottom: "3px",
                      }}
                    >
                      {title}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        color: "#94A3B8",
                      }}
                    >
                      {description}
                    </div>
                  </div>
                  {/* Toggle */}
                  <button
                    onClick={() => toggle(key)}
                    className="flex-shrink-0"
                    style={{
                      width: "48px",
                      height: "28px",
                      borderRadius: "14px",
                      background: enabled[key]
                        ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                        : "rgba(100, 116, 139, 0.3)",
                      position: "relative",
                      border: "none",
                      cursor: "pointer",
                      transition: "background 0.25s",
                    }}
                  >
                    <motion.div
                      animate={{ x: enabled[key] ? 22 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        background: "white",
                        position: "absolute",
                        top: "3px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                      }}
                    />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Info */}
        <div
          className="rounded-2xl p-4"
          style={{ background: "rgba(124, 58, 237, 0.1)", border: "1px solid rgba(124, 58, 237, 0.2)" }}
        >
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8", lineHeight: 1.6 }}>
            🔒 Your privacy matters. All permissions can be changed anytime in Settings. We never share your health data with third parties.
          </p>
        </div>

        <GradientButton onClick={() => navigate("/home")} fullWidth>
          All Set! Let's Go 🎉
        </GradientButton>
      </div>
    </div>
  );
}
