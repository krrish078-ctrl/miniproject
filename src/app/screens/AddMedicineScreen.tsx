import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { TopBar } from "../components/TopBar";
import { Camera, Scan, Plus, Minus } from "lucide-react";

const medTypes = [
  { label: "Tablet", icon: "💊" },
  { label: "Capsule", icon: "💉" },
  { label: "Syrup", icon: "🍶" },
  { label: "Injection", icon: "💉" },
  { label: "Drops", icon: "💧" },
  { label: "Inhaler", icon: "🫁" },
];

const frequencies = [
  { label: "Once Daily", value: "1x" },
  { label: "Twice Daily", value: "2x" },
  { label: "Three Times", value: "3x" },
  { label: "As Needed", value: "prn" },
];

const instructions = ["Before meal", "After meal", "With water", "With food", "Empty stomach", "At bedtime"];

const durations = ["7 days", "14 days", "30 days", "60 days", "90 days", "Ongoing"];

export function AddMedicineScreen() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [selectedType, setSelectedType] = useState("Tablet");
  const [dosage, setDosage] = useState("1");
  const [unit, setUnit] = useState("mg");
  const [frequency, setFrequency] = useState("1x");
  const [selectedInstructions, setSelectedInstructions] = useState<string[]>(["After meal"]);
  const [duration, setDuration] = useState("30 days");
  const [stock, setStock] = useState(30);
  const [times, setTimes] = useState(["08:00"]);
  const [saved, setSaved] = useState(false);

  const toggleInstruction = (inst: string) => {
    setSelectedInstructions((prev) =>
      prev.includes(inst) ? prev.filter((i) => i !== inst) : [...prev, inst]
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => navigate("/medicines"), 1500);
  };

  const inputStyle = {
    background: "rgba(20, 27, 58, 0.8)",
    border: "1px solid rgba(124, 58, 237, 0.3)",
    borderRadius: "12px",
    padding: "13px 16px",
    color: "#F8FAFC",
    fontFamily: "'Inter', sans-serif",
    fontSize: "15px",
    width: "100%",
    outline: "none",
  };

  const labelStyle = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "13px",
    fontWeight: 500,
    color: "#94A3B8",
    marginBottom: "6px",
    display: "block",
  } as React.CSSProperties;

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar title="Add Medicine" showBack />

      {/* Success overlay */}
      {saved && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: "rgba(10, 14, 39, 0.95)", backdropFilter: "blur(20px)" }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: "80px" }}
          >
            🎉
          </motion.div>
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "24px", color: "#F8FAFC", marginTop: "16px" }}>
            Medicine Added!
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#94A3B8", marginTop: "8px" }}>
            Reminders are all set ✓
          </p>
        </motion.div>
      )}

      <div className="flex flex-col gap-5 px-5 pt-4 pb-24">
        {/* Scan prescription */}
        <GlassCard padding="16px" glow="pink">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #EC4899, #7C3AED)" }}
            >
              <Scan size={22} color="white" />
            </div>
            <div className="flex-1">
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
                Scan Prescription
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8", marginTop: "2px" }}>
                Auto-fill details from your prescription
              </div>
            </div>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(236, 72, 153, 0.2)", border: "1px solid rgba(236, 72, 153, 0.4)" }}
            >
              <Camera size={18} color="#EC4899" />
            </div>
          </div>
        </GlassCard>

        <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: "13px", fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "1px" }}>
          — Or Fill Manually —
        </div>

        {/* Medicine name */}
        <div>
          <label style={labelStyle}>Medicine Name</label>
          <input
            type="text"
            placeholder="e.g. Metformin 500mg"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
            onFocus={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.3)"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {/* Type */}
        <div>
          <label style={labelStyle}>Type</label>
          <div className="flex gap-2 flex-wrap">
            {medTypes.map(({ label, icon }) => (
              <button
                key={label}
                onClick={() => setSelectedType(label)}
                className="flex items-center gap-2 px-3 py-2 rounded-2xl"
                style={{
                  background: selectedType === label ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                  border: selectedType === label ? "1px solid transparent" : "1px solid rgba(124, 58, 237, 0.3)",
                  color: selectedType === label ? "white" : "#94A3B8",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>

        {/* Dosage */}
        <div>
          <label style={labelStyle}>Dosage</label>
          <div className="flex gap-3">
            <input
              type="number"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              style={{ ...inputStyle, width: "100px" }}
            />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              style={{ ...inputStyle, flex: 1, appearance: "none" }}
            >
              {["mg", "mcg", "g", "ml", "IU", "drops"].map((u) => (
                <option key={u} value={u} style={{ background: "#141B3A" }}>{u}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Frequency */}
        <div>
          <label style={labelStyle}>Frequency</label>
          <div className="flex gap-2">
            {frequencies.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setFrequency(value)}
                className="flex-1 py-2 rounded-xl"
                style={{
                  background: frequency === value ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                  border: frequency === value ? "1px solid transparent" : "1px solid rgba(124, 58, 237, 0.3)",
                  color: frequency === value ? "white" : "#94A3B8",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "11px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Times */}
        <div>
          <label style={labelStyle}>Reminder Times</label>
          <div className="flex flex-col gap-2">
            {times.map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="time"
                  value={t}
                  onChange={(e) => {
                    const newTimes = [...times];
                    newTimes[i] = e.target.value;
                    setTimes(newTimes);
                  }}
                  style={{ ...inputStyle, flex: 1 }}
                />
                {times.length > 1 && (
                  <button
                    onClick={() => setTimes(times.filter((_, idx) => idx !== i))}
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)" }}
                  >
                    <Minus size={14} color="#EF4444" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => setTimes([...times, "12:00"])}
              className="flex items-center justify-center gap-2 py-2 rounded-xl"
              style={{ background: "rgba(124, 58, 237, 0.1)", border: "1px dashed rgba(124, 58, 237, 0.4)", cursor: "pointer" }}
            >
              <Plus size={14} color="#A78BFA" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#A78BFA" }}>Add Time</span>
            </button>
          </div>
        </div>

        {/* Duration */}
        <div>
          <label style={labelStyle}>Duration</label>
          <div className="flex flex-wrap gap-2">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className="px-4 py-2 rounded-full"
                style={{
                  background: duration === d ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                  border: duration === d ? "1px solid transparent" : "1px solid rgba(124, 58, 237, 0.3)",
                  color: duration === d ? "white" : "#94A3B8",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div>
          <label style={labelStyle}>Instructions</label>
          <div className="flex flex-wrap gap-2">
            {instructions.map((inst) => (
              <button
                key={inst}
                onClick={() => toggleInstruction(inst)}
                className="px-3 py-2 rounded-full"
                style={{
                  background: selectedInstructions.includes(inst) ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                  border: selectedInstructions.includes(inst) ? "1px solid transparent" : "1px solid rgba(124, 58, 237, 0.3)",
                  color: selectedInstructions.includes(inst) ? "white" : "#94A3B8",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {inst}
              </button>
            ))}
          </div>
        </div>

        {/* Stock */}
        <div>
          <label style={labelStyle}>Current Stock</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setStock(Math.max(0, stock - 1))}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(124, 58, 237, 0.15)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
            >
              <Minus size={16} color="#A78BFA" />
            </button>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "24px", color: "#F8FAFC", flex: 1, textAlign: "center" }}>
              {stock}
            </span>
            <button
              onClick={() => setStock(stock + 1)}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(124, 58, 237, 0.15)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
            >
              <Plus size={16} color="#A78BFA" />
            </button>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginTop: "4px", textAlign: "center" }}>
            You'll be notified when stock falls below 10
          </p>
        </div>

        <GradientButton onClick={handleSave} fullWidth disabled={!name}>
          Save Medicine 💊
        </GradientButton>
      </div>
    </div>
  );
}
