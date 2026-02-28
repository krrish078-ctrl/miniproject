import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { BottomNav } from "../components/BottomNav";
import { TopBar } from "../components/TopBar";
import { Edit2, Pill, Heart, AlertCircle, Stethoscope, Phone, Shield, ChevronRight, User } from "lucide-react";

const conditions = ["Type 2 Diabetes", "Hypertension", "High Cholesterol"];
const allergies = ["Penicillin", "Sulfa drugs", "Latex"];
const doctors = [
  { name: "Dr. Sarah Johnson", spec: "Cardiologist", phone: "+1 (555) 0123" },
  { name: "Dr. Mike Chen", spec: "Endocrinologist", phone: "+1 (555) 0456" },
];
const medsList = ["Metformin 500mg", "Lisinopril 10mg", "Atorvastatin 20mg", "Vitamin D3 1000IU"];

export function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar
        title="My Profile"
        rightAction={
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(124, 58, 237, 0.15)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
          >
            <Edit2 size={16} color="#A78BFA" />
          </button>
        }
      />

      <div className="flex flex-col gap-4 px-5 pt-4 pb-28">
        {/* Hero card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            <div className="flex items-center gap-4">
              <div className="relative">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 0 24px rgba(124, 58, 237, 0.5)" }}
                >
                  <User size={40} color="white" />
                </div>
                <div
                  className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "#10B981", border: "2px solid #0A0E27" }}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
                  Alex Johnson
                </h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8", marginTop: "2px" }}>
                  Age 34 • Blood Group: O+
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="px-2 py-0.5 rounded-full" style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.4)" }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#10B981" }}>✓ Medical ID Active</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-3 mt-5 pt-4" style={{ borderTop: "1px solid rgba(124, 58, 237, 0.15)" }}>
              {[
                { label: "Adherence", value: "88%", color: "#10B981" },
                { label: "Streak", value: "🔥 12d", color: "#F59E0B" },
                { label: "Total Doses", value: "1,240", color: "#A78BFA" },
              ].map((stat) => (
                <div key={stat.label} className="flex-1 flex flex-col items-center gap-1 p-3 rounded-2xl"
                  style={{ background: "rgba(20, 27, 58, 0.6)", border: "1px solid rgba(124, 58, 237, 0.15)" }}>
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "16px", color: stat.color }}>{stat.value}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Current Medicines */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard padding="16px">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Pill size={16} color="#A78BFA" />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
                  Current Medicines
                </span>
              </div>
              <button onClick={() => navigate("/medicines")} style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#A78BFA" }}>
                See all
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {medsList.map((med) => (
                <div
                  key={med}
                  className="px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(124, 58, 237, 0.15)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
                >
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#A78BFA" }}>💊 {med}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Health Conditions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <GlassCard padding="16px">
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} color="#EC4899" />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
                Health Conditions
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {conditions.map((c) => (
                <div key={c} className="flex items-center gap-2 p-2 rounded-xl" style={{ background: "rgba(236, 72, 153, 0.08)" }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: "#EC4899", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#F8FAFC" }}>{c}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Allergies */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard padding="16px" glow="red">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle size={16} color="#EF4444" />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
                Allergies
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {allergies.map((a) => (
                <div
                  key={a}
                  className="px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.4)" }}
                >
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#EF4444" }}>⚠️ {a}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* My Doctors */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <GlassCard padding="16px">
            <div className="flex items-center gap-2 mb-3">
              <Stethoscope size={16} color="#A78BFA" />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
                My Doctors
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {doctors.map((doc) => (
                <div key={doc.name} className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: "rgba(20, 27, 58, 0.6)" }}>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                  >
                    <Stethoscope size={16} color="white" />
                  </div>
                  <div className="flex-1">
                    <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "#F8FAFC" }}>{doc.name}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{doc.spec}</div>
                  </div>
                  <Phone size={14} color="#A78BFA" />
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Emergency Contact */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard padding="16px" glow="amber">
            <div className="flex items-center gap-2 mb-3">
              <Phone size={16} color="#F59E0B" />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
                Emergency Contact
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: "rgba(245, 158, 11, 0.1)" }}>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: "rgba(245, 158, 11, 0.2)" }}
              >
                👤
              </div>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "#F8FAFC" }}>Maria Johnson</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>Spouse • +1 (555) 9876</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Medical ID */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <button
            className="w-full flex items-center justify-between p-4 rounded-3xl"
            style={{
              background: "linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(236, 72, 153, 0.2))",
              border: "1px solid rgba(124, 58, 237, 0.4)",
              cursor: "pointer",
            }}
          >
            <div className="flex items-center gap-3">
              <Shield size={20} color="#A78BFA" />
              <div className="text-left">
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>Medical ID</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>Accessible from lock screen</div>
              </div>
            </div>
            <ChevronRight size={18} color="#64748B" />
          </button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
