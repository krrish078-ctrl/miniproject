import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { TopBar } from "../components/TopBar";
import { CircularProgress } from "../components/CircularProgress";
import { Edit2, Package, Clock, AlertTriangle, ChevronRight } from "lucide-react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const trendData = [
  { day: "Mon", adherence: 100 },
  { day: "Tue", adherence: 75 },
  { day: "Wed", adherence: 100 },
  { day: "Thu", adherence: 88 },
  { day: "Fri", adherence: 100 },
  { day: "Sat", adherence: 50 },
  { day: "Sun", adherence: 90 },
];

const intakeHistory = [
  { date: "Today, Feb 28", time: "8:05 AM", status: "taken", note: "Taken on time" },
  { date: "Yesterday, Feb 27", time: "7:58 AM", status: "taken", note: "Taken on time" },
  { date: "Feb 26", time: "—", status: "missed", note: "Missed dose" },
  { date: "Feb 25", time: "8:12 AM", status: "taken", note: "Taken 12 min late" },
  { date: "Feb 24", time: "8:02 AM", status: "taken", note: "Taken on time" },
];

const statusStyle = {
  taken: { color: "#10B981", label: "✓ Taken" },
  missed: { color: "#EF4444", label: "✗ Missed" },
  skipped: { color: "#F59E0B", label: "⊘ Skipped" },
};

export function MedicineDetailsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  const medicine = {
    id,
    name: "Metformin 500mg",
    type: "Tablet",
    icon: "💊",
    condition: "Type 2 Diabetes",
    doctor: "Dr. Sarah Johnson",
    frequency: "Twice daily",
    times: ["8:00 AM", "8:00 PM"],
    instructions: "Take after meals with water",
    stock: 45,
    duration: "Ongoing",
    adherence: 88,
    streak: 12,
    startDate: "Jan 15, 2026",
    color: "#10B981",
    interactions: ["Avoid alcohol", "Monitor blood sugar"],
  };

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar
        title="Medicine Details"
        showBack
        rightAction={
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(124, 58, 237, 0.15)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
          >
            <Edit2 size={16} color="#A78BFA" />
          </button>
        }
      />

      <div className="flex flex-col gap-5 px-5 pt-4 pb-12">
        {/* Hero card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{ background: `${medicine.color}20`, border: `1px solid ${medicine.color}40`, boxShadow: `0 8px 20px ${medicine.color}30` }}
              >
                {medicine.icon}
              </div>
              <div className="flex-1">
                <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "18px", color: "#F8FAFC" }}>
                  {medicine.name}
                </h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8", marginTop: "4px" }}>
                  {medicine.type} • {medicine.condition}
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginTop: "2px" }}>
                  {medicine.doctor}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-4 pt-4" style={{ borderTop: "1px solid rgba(124, 58, 237, 0.15)" }}>
              {[
                { label: "Frequency", value: medicine.frequency, icon: Clock },
                { label: "Stock", value: `${medicine.stock} left`, icon: Package },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex-1 flex items-center gap-2 p-3 rounded-2xl"
                  style={{ background: "rgba(20, 27, 58, 0.6)", border: "1px solid rgba(124, 58, 237, 0.15)" }}>
                  <Icon size={14} color="#94A3B8" />
                  <div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "#64748B" }}>{label}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "#F8FAFC" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Adherence ring */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "16px" }}>
              Adherence Overview
            </div>
            <div className="flex items-center gap-6">
              <CircularProgress value={medicine.adherence} size={100} label={`${medicine.adherence}%`} sublabel="Rate" />
              <div className="flex flex-col gap-3 flex-1">
                {[
                  { label: "Current Streak", value: `🔥 ${medicine.streak} days` },
                  { label: "Started", value: medicine.startDate },
                  { label: "Schedule", value: medicine.times.join(", ") },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{label}</div>
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "#F8FAFC" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Trend chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <GlassCard>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "16px" }}>
              7-Day Trend
            </div>
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 11, fontFamily: "Inter" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#141B3A", border: "1px solid rgba(124,58,237,0.3)", borderRadius: "8px", color: "#F8FAFC", fontFamily: "Inter", fontSize: "12px" }}
                />
                <Area type="monotone" dataKey="adherence" stroke="#7C3AED" strokeWidth={2} fill="url(#gradientArea)" dot={{ fill: "#EC4899", strokeWidth: 0, r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Stock status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard padding="16px">
            <div className="flex items-center justify-between mb-3">
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>Stock Status</div>
              <div className="px-3 py-1 rounded-full" style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.4)" }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#10B981" }}>Good Stock</span>
              </div>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: "8px", background: "rgba(124, 58, 237, 0.2)" }}>
              <div className="h-full rounded-full" style={{ width: "75%", background: "linear-gradient(90deg, #10B981, #7C3AED)" }} />
            </div>
            <div className="flex justify-between mt-2">
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{medicine.stock} tablets left</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>~22 days supply</span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Interactions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <GlassCard padding="16px" glow="amber">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} color="#F59E0B" />
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>Important Notes</div>
            </div>
            <div className="flex flex-col gap-2">
              {medicine.interactions.map((note, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-xl" style={{ background: "rgba(245, 158, 11, 0.1)" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#F8FAFC" }}>⚠️ {note}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Intake history */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "10px" }}>
            Intake History
          </div>
          <div className="flex flex-col gap-3">
            {intakeHistory.map((entry, i) => {
              const s = statusStyle[entry.status as keyof typeof statusStyle];
              return (
                <GlassCard key={i} padding="14px" glow="none">
                  <div className="flex items-center justify-between">
                    <div>
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "13px", color: "#F8FAFC" }}>{entry.date}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8", marginTop: "2px" }}>{entry.note}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: s.color }}>{s.label}</span>
                      {entry.time !== "—" && (
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{entry.time}</span>
                      )}
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            className="flex-1 py-3 rounded-2xl flex items-center justify-center gap-2"
            style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)", cursor: "pointer" }}
          >
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "#EF4444" }}>Delete</span>
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-3 rounded-2xl flex items-center justify-center gap-2"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", cursor: "pointer", border: "none" }}
          >
            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "white" }}>Refill Stock</span>
            <ChevronRight size={16} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
}
