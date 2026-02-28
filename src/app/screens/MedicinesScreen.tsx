import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { BottomNav } from "../components/BottomNav";
import { TopBar } from "../components/TopBar";
import { Plus, ChevronDown, ChevronUp, Check, Clock, Package } from "lucide-react";

const medicines = [
  {
    id: "1",
    name: "Metformin 500mg",
    type: "Tablet",
    icon: "💊",
    time: "8:00 AM",
    status: "taken",
    stock: 45,
    condition: "Diabetes",
    color: "#10B981",
  },
  {
    id: "2",
    name: "Lisinopril 10mg",
    type: "Tablet",
    icon: "💙",
    time: "2:00 PM",
    status: "pending",
    stock: 12,
    condition: "Blood Pressure",
    color: "#7C3AED",
  },
  {
    id: "3",
    name: "Atorvastatin 20mg",
    type: "Tablet",
    icon: "❤️",
    time: "10:00 PM",
    status: "upcoming",
    stock: 5,
    condition: "Cholesterol",
    color: "#EF4444",
  },
  {
    id: "4",
    name: "Vitamin D3 1000IU",
    type: "Capsule",
    icon: "🌟",
    time: "8:00 PM",
    status: "upcoming",
    stock: 30,
    condition: "Supplement",
    color: "#F59E0B",
  },
];

const allMeds = [
  { id: "5", name: "Aspirin 75mg", type: "Tablet", icon: "💊", frequency: "Once daily", stock: 60, color: "#EC4899" },
  { id: "6", name: "Omeprazole 20mg", type: "Capsule", icon: "🔵", frequency: "Twice daily", stock: 28, color: "#7C3AED" },
];

const statusStyle = {
  taken: { bg: "rgba(16, 185, 129, 0.12)", border: "rgba(16, 185, 129, 0.5)", glow: "0 0 16px rgba(16, 185, 129, 0.3)", label: "Taken ✓", color: "#10B981" },
  pending: { bg: "rgba(124, 58, 237, 0.12)", border: "rgba(124, 58, 237, 0.5)", glow: "0 0 16px rgba(124, 58, 237, 0.4)", label: "Take Now", color: "#A78BFA" },
  upcoming: { bg: "rgba(100, 116, 139, 0.1)", border: "rgba(100, 116, 139, 0.25)", glow: "none", label: "Upcoming", color: "#64748B" },
};

export function MedicinesScreen() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [tab, setTab] = useState<"today" | "all">("today");

  const adherence = 88;

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar
        title="My Medicines"
        rightAction={
          <button
            onClick={() => navigate("/medicines/add")}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 4px 12px rgba(124, 58, 237, 0.4)" }}
          >
            <Plus size={18} color="white" />
          </button>
        }
      />

      <div className="flex flex-col gap-4 px-5 pt-4 pb-28">
        {/* Adherence banner */}
        <GlassCard padding="16px">
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>Monthly Adherence</span>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "18px", color: "#A78BFA" }}>{adherence}%</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: "8px", background: "rgba(124, 58, 237, 0.2)" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${adherence}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)", boxShadow: "0 0 8px rgba(124, 58, 237, 0.6)" }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B" }}>6 medicines tracked</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B" }}>🔥 12 day streak</span>
          </div>
        </GlassCard>

        {/* Tabs */}
        <div
          className="flex rounded-2xl p-1"
          style={{ background: "rgba(20, 27, 58, 0.8)", border: "1px solid rgba(124, 58, 237, 0.2)" }}
        >
          {(["today", "all"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2 rounded-xl"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                background: tab === t ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                color: tab === t ? "white" : "#64748B",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: tab === t ? "0 4px 12px rgba(124, 58, 237, 0.4)" : "none",
              }}
            >
              {t === "today" ? "Today's Schedule" : "All Medicines"}
            </button>
          ))}
        </div>

        {/* Medicine list */}
        <AnimatePresence mode="wait">
          {tab === "today" ? (
            <motion.div key="today" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
              {medicines.map((med, i) => {
                const s = statusStyle[med.status as keyof typeof statusStyle];
                const isExpanded = expanded === med.id;
                const lowStock = med.stock < 10;
                return (
                  <motion.div key={med.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                    <div
                      className="rounded-3xl overflow-hidden"
                      style={{
                        background: s.bg,
                        border: `1px solid ${s.border}`,
                        boxShadow: s.glow,
                      }}
                    >
                      <div
                        className="flex items-center gap-3 p-4 cursor-pointer"
                        onClick={() => setExpanded(isExpanded ? null : med.id)}
                      >
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                          style={{ background: `${med.color}20`, border: `1px solid ${med.color}40` }}
                        >
                          {med.icon}
                        </div>
                        <div className="flex-1">
                          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>{med.name}</div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Clock size={11} color="#64748B" />
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{med.time}</span>
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>• {med.condition}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className="px-3 py-1 rounded-full"
                            style={{ background: `${med.color}20`, border: `1px solid ${med.color}40` }}
                          >
                            <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "11px", fontWeight: 600, color: s.color }}>{s.label}</span>
                          </div>
                          {isExpanded ? <ChevronUp size={16} color="#64748B" /> : <ChevronDown size={16} color="#64748B" />}
                        </div>
                      </div>

                      {/* Expanded details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            style={{ overflow: "hidden" }}
                          >
                            <div
                              className="px-4 pb-4 flex flex-col gap-3"
                              style={{ borderTop: "1px solid rgba(124, 58, 237, 0.15)" }}
                            >
                              <div className="flex items-center justify-between pt-3">
                                <div className="flex items-center gap-2">
                                  <Package size={14} color={lowStock ? "#EF4444" : "#64748B"} />
                                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: lowStock ? "#EF4444" : "#94A3B8" }}>
                                    Stock: {med.stock} {lowStock ? "⚠️ Low!" : "tablets"}
                                  </span>
                                </div>
                                <button
                                  onClick={() => navigate(`/medicines/${med.id}`)}
                                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#A78BFA" }}
                                >
                                  View Details →
                                </button>
                              </div>
                              <div className="flex gap-2">
                                {med.status !== "taken" && (
                                  <button
                                    className="flex-1 py-2 rounded-xl flex items-center justify-center gap-2"
                                    style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", border: "none", cursor: "pointer" }}
                                  >
                                    <Check size={14} color="white" />
                                    <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "white" }}>Mark Taken</span>
                                  </button>
                                )}
                                <button
                                  className="flex-1 py-2 rounded-xl"
                                  style={{ background: "rgba(100, 116, 139, 0.2)", border: "1px solid rgba(100, 116, 139, 0.3)", cursor: "pointer" }}
                                >
                                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "#94A3B8" }}>Skip</span>
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div key="all" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
              {[...medicines, ...allMeds].map((med, i) => (
                <motion.div key={med.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <GlassCard padding="14px" onClick={() => navigate(`/medicines/${med.id}`)}>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: `${med.color}20`, border: `1px solid ${med.color}40` }}
                      >
                        {med.icon}
                      </div>
                      <div className="flex-1">
                        <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>{med.name}</div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8", marginTop: "2px" }}>
                          {"frequency" in med ? med.frequency : med.type} • Stock: {med.stock}
                        </div>
                      </div>
                      <div style={{ fontSize: "18px" }}>›</div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
}
