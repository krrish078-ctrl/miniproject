import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { BottomNav } from "../components/BottomNav";
import { TopBar } from "../components/TopBar";
import { Plus, Clock, AlertTriangle, Phone } from "lucide-react";

const members = [
  {
    id: 1,
    name: "Alex",
    role: "You",
    emoji: "👤",
    age: 34,
    adherence: 88,
    streak: 12,
    color: "#7C3AED",
    meds: [
      { name: "Metformin 500mg", time: "8:00 AM", status: "taken", icon: "💊" },
      { name: "Lisinopril 10mg", time: "2:00 PM", status: "pending", icon: "💙" },
    ],
    appointments: [{ title: "Dr. Johnson", date: "Mar 5, 2:30 PM" }],
  },
  {
    id: 2,
    name: "Maria",
    role: "Spouse",
    emoji: "👩",
    age: 32,
    adherence: 95,
    streak: 20,
    color: "#EC4899",
    meds: [
      { name: "Prenatal Vitamins", time: "9:00 AM", status: "taken", icon: "🌟" },
      { name: "Iron Supplement", time: "6:00 PM", status: "upcoming", icon: "💪" },
    ],
    appointments: [{ title: "OB-GYN Checkup", date: "Mar 3, 10:00 AM" }],
  },
  {
    id: 3,
    name: "Jake",
    role: "Son",
    emoji: "👦",
    age: 8,
    adherence: 72,
    streak: 5,
    color: "#F59E0B",
    meds: [
      { name: "Vitamin C", time: "8:00 AM", status: "missed", icon: "🍊" },
    ],
    appointments: [{ title: "Pediatrician", date: "Mar 10, 3:00 PM" }],
  },
];

const statusColors = {
  taken: { bg: "rgba(16, 185, 129, 0.15)", border: "rgba(16, 185, 129, 0.4)", text: "#10B981", label: "Taken ✓" },
  pending: { bg: "rgba(124, 58, 237, 0.15)", border: "rgba(124, 58, 237, 0.4)", text: "#A78BFA", label: "Due Now" },
  upcoming: { bg: "rgba(100, 116, 139, 0.1)", border: "rgba(100, 116, 139, 0.3)", text: "#64748B", label: "Later" },
  missed: { bg: "rgba(239, 68, 68, 0.1)", border: "rgba(239, 68, 68, 0.4)", text: "#EF4444", label: "Missed ✗" },
};

export function FamilyHubScreen() {
  const navigate = useNavigate();
  const [selectedMember, setSelectedMember] = useState(0);
  const member = members[selectedMember];

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar
        title="Family Hub"
        rightAction={
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 4px 12px rgba(124, 58, 237, 0.4)" }}
          >
            <Plus size={18} color="white" />
          </button>
        }
      />

      <div className="flex flex-col gap-5 px-5 pt-4 pb-28">
        {/* Member switcher carousel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex gap-4 pb-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            {members.map((m, i) => (
              <button
                key={m.id}
                onClick={() => setSelectedMember(i)}
                className="flex flex-col items-center gap-2 flex-shrink-0"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl relative"
                  style={{
                    background: selectedMember === i
                      ? `linear-gradient(135deg, ${m.color}, #7C3AED)`
                      : "rgba(20, 27, 58, 0.8)",
                    border: selectedMember === i
                      ? `2px solid ${m.color}`
                      : "2px solid rgba(124, 58, 237, 0.2)",
                    boxShadow: selectedMember === i
                      ? `0 0 20px ${m.color}60`
                      : "none",
                    transition: "all 0.3s",
                  }}
                >
                  {m.emoji}
                  {/* Online indicator */}
                  <div
                    className="absolute bottom-0 right-0 w-4 h-4 rounded-full"
                    style={{
                      background: m.adherence >= 90 ? "#10B981" : m.adherence >= 75 ? "#F59E0B" : "#EF4444",
                      border: "2px solid #0A0E27",
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: selectedMember === i ? "#F8FAFC" : "#94A3B8" }}>
                    {m.name}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B", textAlign: "center" }}>{m.role}</div>
                </div>
              </button>
            ))}
            <button className="flex flex-col items-center gap-2 flex-shrink-0">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "rgba(124, 58, 237, 0.1)", border: "2px dashed rgba(124, 58, 237, 0.4)" }}
              >
                <Plus size={22} color="#A78BFA" />
              </div>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", color: "#64748B" }}>Add</span>
            </button>
          </div>
        </motion.div>

        {/* Selected member overview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMember}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4"
          >
            {/* Stats */}
            <GlassCard padding="16px">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${member.color}20`, border: `2px solid ${member.color}40` }}
                >
                  {member.emoji}
                </div>
                <div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "18px", color: "#F8FAFC" }}>
                    {member.name} • Age {member.age}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8" }}>{member.role}</div>
                </div>
              </div>
              <div className="flex gap-3">
                {[
                  { label: "Adherence", value: `${member.adherence}%`, color: member.adherence >= 90 ? "#10B981" : member.adherence >= 75 ? "#F59E0B" : "#EF4444" },
                  { label: "Streak", value: `🔥 ${member.streak}d`, color: "#F59E0B" },
                ].map((stat) => (
                  <div key={stat.label} className="flex-1 flex flex-col items-center gap-1 p-3 rounded-2xl"
                    style={{ background: "rgba(20, 27, 58, 0.6)", border: "1px solid rgba(124, 58, 237, 0.15)" }}>
                    <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "16px", color: stat.color }}>{stat.value}</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Today's meds */}
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC", marginBottom: "10px" }}>
                Today's Medicines
              </div>
              <div className="flex flex-col gap-3">
                {member.meds.map((med, i) => {
                  const s = statusColors[med.status as keyof typeof statusColors];
                  return (
                    <GlassCard key={i} padding="14px" glow={med.status === "missed" ? "red" : "purple"}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{med.icon}</span>
                        <div className="flex-1">
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "13px", color: "#F8FAFC" }}>{med.name}</div>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Clock size={11} color="#64748B" />
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{med.time}</span>
                          </div>
                        </div>
                        <div className="px-3 py-1 rounded-full" style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                          <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "11px", fontWeight: 600, color: s.text }}>{s.label}</span>
                        </div>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>

            {/* Upcoming appointments */}
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC", marginBottom: "10px" }}>
                Upcoming Appointments
              </div>
              {member.appointments.map((apt, i) => (
                <GlassCard key={i} padding="14px" glow="pink">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(236, 72, 153, 0.15)" }}>🏥</div>
                    <div className="flex-1">
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "13px", color: "#F8FAFC" }}>{apt.title}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8", marginTop: "2px" }}>{apt.date}</div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* SOS Button */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <button
            className="w-full flex items-center justify-center gap-3 py-4 rounded-3xl"
            style={{
              background: "linear-gradient(135deg, rgba(239, 68, 68, 0.3), rgba(239, 68, 68, 0.1))",
              border: "2px solid rgba(239, 68, 68, 0.5)",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(239, 68, 68, 0.2)",
            }}
          >
            <AlertTriangle size={20} color="#EF4444" />
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "15px", color: "#EF4444" }}>
              Emergency SOS
            </span>
            <Phone size={18} color="#EF4444" />
          </button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
