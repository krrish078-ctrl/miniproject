import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { User, Phone } from "lucide-react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function ProfileSetupScreen() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [emergency, setEmergency] = useState("");

  const inputStyle = {
    background: "rgba(20, 27, 58, 0.8)",
    border: "1px solid rgba(124, 58, 237, 0.3)",
    borderRadius: "12px",
    padding: "14px 16px",
    color: "#F8FAFC",
    fontFamily: "'Inter', sans-serif",
    fontSize: "15px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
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
      {/* Background orbs */}
      <div
        className="fixed rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ width: "300px", height: "300px", background: "radial-gradient(circle, #7C3AED, transparent)", top: 0, right: "-50px" }}
      />

      <div className="flex flex-col gap-6 px-6 pt-12 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-2"
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-2"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
          >
            <User size={22} color="white" />
          </div>
          <h1
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "28px",
              color: "#F8FAFC",
            }}
          >
            Set Up Your Profile
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: "#94A3B8" }}>
            Tell us a bit about yourself for personalized care
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard>
            <div className="flex flex-col gap-5">
              {/* Full Name */}
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(124, 58, 237, 0.7)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(124, 58, 237, 0.3)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Age */}
              <div>
                <label style={labelStyle}>Age</label>
                <input
                  type="number"
                  placeholder="Enter your age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(124, 58, 237, 0.7)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(124, 58, 237, 0.3)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Blood Group */}
              <div>
                <label style={labelStyle}>Blood Group</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {bloodGroups.map((bg) => (
                    <button
                      key={bg}
                      onClick={() => setBloodGroup(bg)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "999px",
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: "13px",
                        fontWeight: 600,
                        transition: "all 0.2s",
                        background: bloodGroup === bg
                          ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                          : "transparent",
                        color: bloodGroup === bg ? "#F8FAFC" : "#94A3B8",
                        border: bloodGroup === bg
                          ? "1px solid transparent"
                          : "1px solid rgba(124, 58, 237, 0.3)",
                        boxShadow: bloodGroup === bg
                          ? "0 4px 12px rgba(124, 58, 237, 0.4)"
                          : "none",
                      }}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Emergency Contact */}
              <div>
                <label style={labelStyle}>Emergency Contact</label>
                <div className="relative">
                  <Phone size={16} color="#64748B" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                  <input
                    type="tel"
                    placeholder="Emergency phone number"
                    value={emergency}
                    onChange={(e) => setEmergency(e.target.value)}
                    style={{ ...inputStyle, paddingLeft: "40px" }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(124, 58, 237, 0.7)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(124, 58, 237, 0.3)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Avatar upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard padding="16px">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", flexShrink: 0 }}
              >
                <User size={28} color="white" />
              </div>
              <div className="flex flex-col gap-1">
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "#F8FAFC" }}>
                  Add Profile Photo
                </span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>
                  Tap to upload from gallery or take a photo
                </span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* CTA */}
        <GradientButton onClick={() => navigate("/permissions")} fullWidth>
          Continue →
        </GradientButton>
      </div>
    </div>
  );
}
