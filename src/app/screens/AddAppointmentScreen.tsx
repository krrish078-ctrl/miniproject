import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { TopBar } from "../components/TopBar";
import { MapPin, FileText, Bell, Check } from "lucide-react";

const doctors = [
  "Dr. Sarah Johnson (Cardiologist)",
  "Dr. Mike Chen (Endocrinologist)",
  "Dr. Emily Park (General Practice)",
  "Dr. Robert Smith (Neurologist)",
  "Dr. Priya Kumar (Ophthalmologist)",
];

const reasons = ["Routine Checkup", "Follow-up", "Test Results", "New Symptoms", "Prescription Renewal", "Specialist Consultation"];

const docs = ["Insurance Card", "Medical History", "Previous Reports", "Blood Test Results", "X-Ray / Scan", "Prescription"];

export function AddAppointmentScreen() {
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const [reminders, setReminders] = useState({ day: true, hour: true, custom: false });
  const [saved, setSaved] = useState(false);

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => navigate("/calendar"), 1500);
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
      <TopBar title="Add Appointment" showBack />

      {saved && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: "rgba(10, 14, 39, 0.95)", backdropFilter: "blur(20px)" }}
        >
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #10B981, #7C3AED)", boxShadow: "0 0 40px rgba(16, 185, 129, 0.5)" }}
            >
              <Check size={48} color="white" strokeWidth={3} />
            </div>
          </motion.div>
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "22px", color: "#F8FAFC", marginTop: "20px" }}>
            Appointment Booked!
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#94A3B8", marginTop: "8px" }}>
            Reminders have been set 🔔
          </p>
        </motion.div>
      )}

      <div className="flex flex-col gap-5 px-5 pt-4 pb-24">
        {/* Doctor dropdown */}
        <div>
          <label style={labelStyle}>Doctor / Specialist</label>
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            style={{ ...inputStyle, appearance: "none" }}
          >
            <option value="" style={{ background: "#141B3A" }}>Select a doctor...</option>
            {doctors.map((d) => (
              <option key={d} value={d} style={{ background: "#141B3A" }}>{d}</option>
            ))}
          </select>
        </div>

        {/* Date & Time */}
        <div className="flex gap-3">
          <div className="flex-1">
            <label style={labelStyle}>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.3)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div className="flex-1">
            <label style={labelStyle}>Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.3)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label style={labelStyle}>Location</label>
          <div className="relative">
            <MapPin size={16} color="#64748B" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Hospital or clinic name"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{ ...inputStyle, paddingLeft: "40px" }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.3)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>

        {/* Reason */}
        <div>
          <label style={labelStyle}>Reason for Visit</label>
          <div className="flex flex-wrap gap-2">
            {reasons.map((r) => (
              <button
                key={r}
                onClick={() => setReason(r)}
                className="px-3 py-2 rounded-full"
                style={{
                  background: reason === r ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                  border: reason === r ? "1px solid transparent" : "1px solid rgba(124, 58, 237, 0.3)",
                  color: reason === r ? "white" : "#94A3B8",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label style={labelStyle}>Notes</label>
          <div className="relative">
            <FileText size={16} color="#64748B" style={{ position: "absolute", left: "14px", top: "14px" }} />
            <textarea
              placeholder="Any symptoms or things to discuss..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              style={{ ...inputStyle, paddingLeft: "40px", resize: "none" }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.7)"; e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(124, 58, 237, 0.3)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>

        {/* Documents checklist */}
        <GlassCard padding="16px">
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC", marginBottom: "12px" }}>
            Documents to Bring
          </div>
          <div className="flex flex-col gap-2">
            {docs.map((doc) => (
              <button
                key={doc}
                onClick={() => toggleDoc(doc)}
                className="flex items-center gap-3 py-2 rounded-xl px-2"
                style={{ background: checkedDocs.includes(doc) ? "rgba(124, 58, 237, 0.1)" : "transparent", transition: "all 0.2s" }}
              >
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                  style={{
                    background: checkedDocs.includes(doc) ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "transparent",
                    border: checkedDocs.includes(doc) ? "none" : "1px solid rgba(124, 58, 237, 0.4)",
                    transition: "all 0.2s",
                  }}
                >
                  {checkedDocs.includes(doc) && <Check size={12} color="white" />}
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: checkedDocs.includes(doc) ? "#F8FAFC" : "#94A3B8" }}>
                  {doc}
                </span>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Reminders */}
        <GlassCard padding="16px">
          <div className="flex items-center gap-2 mb-4">
            <Bell size={16} color="#A78BFA" />
            <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>
              Reminders
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { key: "day", label: "1 day before" },
              { key: "hour", label: "1 hour before" },
              { key: "custom", label: "30 min before" },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#94A3B8" }}>{label}</span>
                <button
                  onClick={() => setReminders((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
                  style={{
                    width: "48px",
                    height: "28px",
                    borderRadius: "14px",
                    background: reminders[key as keyof typeof reminders]
                      ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                      : "rgba(100, 116, 139, 0.3)",
                    position: "relative",
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.25s",
                  }}
                >
                  <motion.div
                    animate={{ x: reminders[key as keyof typeof reminders] ? 22 : 2 }}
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
            ))}
          </div>
        </GlassCard>

        <GradientButton onClick={handleSave} fullWidth>
          Book Appointment 📅
        </GradientButton>
      </div>
    </div>
  );
}
