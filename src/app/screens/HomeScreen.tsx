import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { BottomNav } from "../components/BottomNav";
import { CircularProgress } from "../components/CircularProgress";
import { Bell, Plus, Flame, Clock, Zap, Activity, Users, Settings } from "lucide-react";

const weekData = [
  { day: "M", value: 100 },
  { day: "T", value: 75 },
  { day: "W", value: 88 },
  { day: "T", value: 100 },
  { day: "F", value: 50 },
  { day: "S", value: 90 },
  { day: "S", value: 65 },
];

const todayMeds = [
  { name: "Metformin 500mg", time: "8:00 AM", status: "taken", icon: "💊" },
  { name: "Lisinopril 10mg", time: "2:00 PM", status: "pending", icon: "💙" },
  { name: "Vitamin D3", time: "8:00 PM", status: "upcoming", icon: "🌟" },
];

const quickActions = [
  { icon: Plus, label: "Add Med", path: "/medicines/add", color: "#7C3AED" },
  { icon: Zap, label: "Vitals", path: "/vitals", color: "#EC4899" },
  { icon: Activity, label: "Insights", path: "/medicines", color: "#10B981" },
  { icon: Users, label: "Family", path: "/family", color: "#F59E0B" },
];

const statusColors = {
  taken: { bg: "rgba(16, 185, 129, 0.15)", border: "rgba(16, 185, 129, 0.4)", text: "#10B981", label: "Taken" },
  pending: { bg: "rgba(124, 58, 237, 0.15)", border: "rgba(124, 58, 237, 0.4)", text: "#A78BFA", label: "Take Now" },
  upcoming: { bg: "rgba(100, 116, 139, 0.15)", border: "rgba(100, 116, 139, 0.3)", text: "#64748B", label: "Later" },
};

export function HomeScreen() {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      {/* Background orbs */}
      <div className="fixed pointer-events-none" style={{ top: 0, left: 0, width: "393px", height: "400px", overflow: "hidden" }}>
        <div
          className="absolute rounded-full blur-3xl opacity-25"
          style={{ width: "300px", height: "300px", background: "radial-gradient(circle, #7C3AED, transparent)", top: "-50px", right: "-80px" }}
        />
      </div>

      <div className="flex flex-col gap-5 px-5 pt-6 pb-28">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#64748B" }}>{today}</p>
            <h1 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "22px", color: "#F8FAFC" }}>
              Good Morning, Alex! 👋
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/notification")}
              className="w-10 h-10 rounded-full flex items-center justify-center relative"
              style={{ background: "rgba(30, 39, 73, 0.8)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
            >
              <Bell size={18} color="#A78BFA" />
              <div
                className="absolute top-1 right-1 rounded-full"
                style={{ width: "8px", height: "8px", background: "#EC4899", border: "2px solid #0A0E27" }}
              />
            </button>
            <button
              onClick={() => navigate("/settings")}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(30, 39, 73, 0.8)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
            >
              <Settings size={18} color="#94A3B8" />
            </button>
          </div>
        </div>

        {/* Status card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8" }}>
                  Today's Adherence
                </span>
                <div className="flex items-center gap-2">
                  <Flame size={18} color="#F59E0B" />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "15px", color: "#F8FAFC" }}>
                    🔥 12 Day Streak!
                  </span>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex justify-between">
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>Overall progress</span>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#A78BFA" }}>88%</span>
                  </div>
                  <div className="rounded-full overflow-hidden" style={{ height: "8px", background: "rgba(124, 58, 237, 0.2)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: "88%", background: "linear-gradient(90deg, #7C3AED, #EC4899)", boxShadow: "0 0 8px rgba(124, 58, 237, 0.6)" }}
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-3">
                  {[{ label: "Taken", value: "7", color: "#10B981" }, { label: "Pending", value: "2", color: "#7C3AED" }, { label: "Missed", value: "1", color: "#EF4444" }].map((s) => (
                    <div key={s.label} className="flex flex-col">
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "18px", color: s.color }}>{s.value}</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <CircularProgress value={88} size={100} label="88%" sublabel="Today" />
            </div>
          </GlassCard>
        </motion.div>

        {/* Next medicine */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "10px" }}>
            Next Dose
          </div>
          <GlassCard glow="purple" padding="16px">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 8px 20px rgba(124, 58, 237, 0.4)" }}
              >
                💙
              </div>
              <div className="flex-1">
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC" }}>Lisinopril 10mg</div>
                <div className="flex items-center gap-1 mt-1">
                  <Clock size={12} color="#64748B" />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8" }}>Due in 2 hours • 2:00 PM</span>
                </div>
              </div>
              <button
                className="px-4 py-2 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(124, 58, 237, 0.4)",
                }}
              >
                Take
              </button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Week Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "10px" }}>
            This Week
          </div>
          <GlassCard padding="20px">
            <div className="flex items-end justify-between gap-2">
              {weekData.map(({ day, value }, i) => (
                <div key={day} className="flex flex-col items-center gap-2 flex-1">
                  <div
                    className="w-full rounded-full"
                    style={{
                      height: "60px",
                      background: "rgba(124, 58, 237, 0.15)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${value}%` }}
                      transition={{ delay: i * 0.05 + 0.3, duration: 0.6, ease: "easeOut" }}
                      className="absolute bottom-0 w-full rounded-full"
                      style={{
                        background: value === 100
                          ? "linear-gradient(180deg, #10B981, #059669)"
                          : "linear-gradient(180deg, #7C3AED, #EC4899)",
                        boxShadow: "0 0 8px rgba(124, 58, 237, 0.4)",
                      }}
                    />
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{day}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Today's medicines */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC" }}>Today's Schedule</span>
            <button onClick={() => navigate("/medicines")} style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#A78BFA" }}>See all</button>
          </div>
          <div className="flex flex-col gap-3">
            {todayMeds.map((med, i) => {
              const s = statusColors[med.status as keyof typeof statusColors];
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 + 0.25 }}>
                  <GlassCard padding="14px" glow={med.status === "taken" ? "green" : med.status === "pending" ? "purple" : "none"}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{med.icon}</span>
                      <div className="flex-1">
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>{med.name}</div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Clock size={11} color="#64748B" />
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{med.time}</span>
                        </div>
                      </div>
                      <div
                        className="px-3 py-1 rounded-full"
                        style={{ background: s.bg, border: `1px solid ${s.border}` }}
                      >
                        <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "11px", fontWeight: 600, color: s.text }}>{s.label}</span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "10px" }}>
            Quick Actions
          </div>
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map(({ icon: Icon, label, path, color }) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `${color}20`,
                    border: `1px solid ${color}40`,
                    boxShadow: `0 4px 16px ${color}20`,
                  }}
                >
                  <Icon size={22} color={color} />
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#94A3B8" }}>{label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      <BottomNav />

      {/* FAB */}
      <button
        onClick={() => navigate("/medicines/add")}
        className="fixed rounded-full flex items-center justify-center"
        style={{
          width: "56px",
          height: "56px",
          background: "linear-gradient(135deg, #7C3AED, #EC4899)",
          boxShadow: "0 0 24px rgba(124, 58, 237, 0.5), 0 8px 32px rgba(124, 58, 237, 0.3)",
          bottom: "104px",
          right: "calc(50% - 196.5px + 16px)",
          border: "none",
          cursor: "pointer",
          animation: "breathe 3s ease-in-out infinite",
        }}
      >
        <Plus size={24} color="white" />
        <style>{`@keyframes breathe { 0%, 100% { box-shadow: 0 0 24px rgba(124, 58, 237, 0.5), 0 8px 32px rgba(124, 58, 237, 0.3); } 50% { box-shadow: 0 0 40px rgba(124, 58, 237, 0.8), 0 8px 40px rgba(236, 72, 153, 0.4); } }`}</style>
      </button>
    </div>
  );
}
