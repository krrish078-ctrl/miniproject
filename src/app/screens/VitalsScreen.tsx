import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { TopBar } from "../components/TopBar";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Plus } from "lucide-react";

const bpData = [
  { time: "Mon", sys: 128, dia: 82 },
  { time: "Tue", sys: 132, dia: 85 },
  { time: "Wed", sys: 126, dia: 80 },
  { time: "Thu", sys: 130, dia: 84 },
  { time: "Fri", sys: 124, dia: 78 },
  { time: "Sat", sys: 129, dia: 83 },
  { time: "Sun", sys: 127, dia: 81 },
];

const sugarData = [
  { time: "Mon", value: 118 },
  { time: "Tue", value: 124 },
  { time: "Wed", value: 110 },
  { time: "Thu", value: 128 },
  { time: "Fri", value: 115 },
  { time: "Sat", value: 122 },
  { time: "Sun", value: 108 },
];

const stepsData = [
  { day: "M", steps: 8200 },
  { day: "T", steps: 5400 },
  { day: "W", steps: 10100 },
  { day: "T", steps: 7300 },
  { day: "F", steps: 9800 },
  { day: "S", steps: 4200 },
  { day: "S", steps: 6100 },
];

const weightData = [
  { day: "W1", weight: 82.5 },
  { day: "W2", weight: 82.0 },
  { day: "W3", weight: 81.5 },
  { day: "W4", weight: 81.2 },
];

const vitals = [
  {
    id: "bp",
    label: "Blood Pressure",
    value: "127/81",
    unit: "mmHg",
    status: "Normal",
    statusColor: "#10B981",
    emoji: "❤️",
    color: "#EC4899",
    change: "↓ 3 mmHg this week",
    changeColor: "#10B981",
  },
  {
    id: "sugar",
    label: "Blood Sugar",
    value: "108",
    unit: "mg/dL",
    status: "Good",
    statusColor: "#10B981",
    emoji: "🩸",
    color: "#F59E0B",
    change: "↓ 12 mg/dL this week",
    changeColor: "#10B981",
  },
  {
    id: "weight",
    label: "Weight",
    value: "81.2",
    unit: "kg",
    status: "On Track",
    statusColor: "#10B981",
    emoji: "⚖️",
    color: "#7C3AED",
    change: "↓ 1.3 kg this month",
    changeColor: "#10B981",
  },
  {
    id: "steps",
    label: "Steps Today",
    value: "9,847",
    unit: "steps",
    status: "Active",
    statusColor: "#F59E0B",
    emoji: "👟",
    color: "#10B981",
    change: "↑ 98% of daily goal",
    changeColor: "#10B981",
  },
];

const chartStyle = {
  background: "#141B3A",
  border: "1px solid rgba(124,58,237,0.3)",
  borderRadius: "8px",
  color: "#F8FAFC",
  fontFamily: "Inter",
  fontSize: "12px",
};

export function VitalsScreen() {
  const navigate = useNavigate();
  const [activeVital, setActiveVital] = useState("bp");

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar
        title="Health Vitals"
        showBack
        rightAction={
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 4px 12px rgba(124, 58, 237, 0.4)" }}
          >
            <Plus size={18} color="white" />
          </button>
        }
      />

      <div className="flex flex-col gap-5 px-5 pt-4 pb-12">
        {/* Vitals grid */}
        <div className="grid grid-cols-2 gap-3">
          {vitals.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <button
                onClick={() => setActiveVital(v.id)}
                className="w-full text-left"
              >
                <GlassCard
                  padding="14px"
                  glow={activeVital === v.id ? "purple" : "none"}
                  style={{
                    border: activeVital === v.id
                      ? `1px solid ${v.color}60`
                      : "1px solid rgba(124, 58, 237, 0.15)",
                    boxShadow: activeVital === v.id
                      ? `0 8px 32px ${v.color}30`
                      : "0 4px 16px rgba(124, 58, 237, 0.1)",
                    transition: "all 0.3s",
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl">{v.emoji}</span>
                    <div
                      className="px-2 py-0.5 rounded-full"
                      style={{ background: `${v.statusColor}20`, border: `1px solid ${v.statusColor}40` }}
                    >
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "10px", fontWeight: 600, color: v.statusColor }}>
                        {v.status}
                      </span>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
                    {v.value}
                    <span style={{ fontSize: "12px", fontWeight: 400, color: "#64748B", marginLeft: "4px" }}>{v.unit}</span>
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8", marginTop: "2px" }}>
                    {v.label}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: v.changeColor, marginTop: "4px" }}>
                    {v.change}
                  </div>
                </GlassCard>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          {activeVital === "bp" && (
            <GlassCard>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "4px" }}>
                Blood Pressure
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginBottom: "16px" }}>
                7-day systolic & diastolic
              </div>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={bpData}>
                  <defs>
                    <linearGradient id="sysGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EC4899" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="diaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={chartStyle} />
                  <Area type="monotone" dataKey="sys" stroke="#EC4899" strokeWidth={2} fill="url(#sysGrad)" name="Systolic" dot={{ fill: "#EC4899", strokeWidth: 0, r: 3 }} />
                  <Area type="monotone" dataKey="dia" stroke="#7C3AED" strokeWidth={2} fill="url(#diaGrad)" name="Diastolic" dot={{ fill: "#7C3AED", strokeWidth: 0, r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2">
                {[{ color: "#EC4899", label: "Systolic" }, { color: "#7C3AED", label: "Diastolic" }].map(({ color, label }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div className="rounded-full" style={{ width: "8px", height: "8px", background: color }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {activeVital === "sugar" && (
            <GlassCard>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "4px" }}>
                Blood Sugar
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginBottom: "16px" }}>
                7-day glucose levels (mg/dL)
              </div>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={sugarData}>
                  <defs>
                    <linearGradient id="sugarGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={chartStyle} />
                  <Area type="monotone" dataKey="value" stroke="#F59E0B" strokeWidth={2} fill="url(#sugarGrad)" name="Glucose" dot={{ fill: "#F59E0B", strokeWidth: 0, r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>
          )}

          {activeVital === "steps" && (
            <GlassCard>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "4px" }}>
                Daily Steps
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginBottom: "16px" }}>
                This week (goal: 10,000)
              </div>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={stepsData}>
                  <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={chartStyle} />
                  <Bar dataKey="steps" fill="url(#stepsGrad)" radius={[4, 4, 0, 0]} name="Steps" />
                  <defs>
                    <linearGradient id="stepsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          )}

          {activeVital === "weight" && (
            <GlassCard>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "4px" }}>
                Weight Trend
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginBottom: "16px" }}>
                Monthly progress (kg)
              </div>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={chartStyle} />
                  <Area type="monotone" dataKey="weight" stroke="#7C3AED" strokeWidth={2} fill="url(#weightGrad)" name="Weight (kg)" dot={{ fill: "#A78BFA", strokeWidth: 0, r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>
          )}
        </motion.div>

        {/* Quick log */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "12px" }}>
            Quick Log
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: "❤️", label: "Log BP", color: "#EC4899" },
              { emoji: "🩸", label: "Log Sugar", color: "#F59E0B" },
              { emoji: "⚖️", label: "Log Weight", color: "#7C3AED" },
              { emoji: "💊", label: "Log Vitals", color: "#10B981" },
            ].map(({ emoji, label, color }) => (
              <button
                key={label}
                className="flex items-center gap-3 p-3 rounded-2xl"
                style={{
                  background: "rgba(20, 27, 58, 0.8)",
                  border: "1px solid rgba(124, 58, 237, 0.2)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <span className="text-xl">{emoji}</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "#F8FAFC" }}>{label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
