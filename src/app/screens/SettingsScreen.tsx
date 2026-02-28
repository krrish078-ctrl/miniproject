import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { TopBar } from "../components/TopBar";
import { Bell, Lock, Palette, Database, Download, ChevronRight, Moon, Sun, Smartphone } from "lucide-react";

interface ToggleProps {
  value: boolean;
  onChange: () => void;
}

function Toggle({ value, onChange }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      style={{
        width: "48px",
        height: "28px",
        borderRadius: "14px",
        background: value ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "rgba(100, 116, 139, 0.3)",
        position: "relative",
        border: "none",
        cursor: "pointer",
        transition: "background 0.25s",
        flexShrink: 0,
      }}
    >
      <motion.div
        animate={{ x: value ? 22 : 2 }}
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
  );
}

interface SettingRowProps {
  icon: React.ComponentType<{ size: number; color: string }>;
  label: string;
  sublabel?: string;
  iconColor?: string;
  hasToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: () => void;
  hasArrow?: boolean;
  value?: string;
}

function SettingRow({ icon: Icon, label, sublabel, iconColor = "#A78BFA", hasToggle, toggleValue, onToggle, hasArrow, value }: SettingRowProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${iconColor}20`, border: `1px solid ${iconColor}30` }}
      >
        <Icon size={17} color={iconColor} />
      </div>
      <div className="flex-1 min-w-0">
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#F8FAFC" }}>{label}</div>
        {sublabel && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B", marginTop: "1px" }}>{sublabel}</div>}
      </div>
      {hasToggle && <Toggle value={toggleValue ?? false} onChange={onToggle ?? (() => {})} />}
      {hasArrow && (
        <div className="flex items-center gap-1">
          {value && <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#64748B" }}>{value}</span>}
          <ChevronRight size={16} color="#64748B" />
        </div>
      )}
    </div>
  );
}

const colorAccents = [
  { color: "#7C3AED", label: "Purple" },
  { color: "#EC4899", label: "Pink" },
  { color: "#10B981", label: "Green" },
  { color: "#F59E0B", label: "Amber" },
  { color: "#3B82F6", label: "Blue" },
];

export function SettingsScreen() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState({ medicine: true, appointment: true, refill: true, insights: false });
  const [privacy, setPrivacy] = useState({ biometric: true, analytics: false, ads: false });
  const [theme, setTheme] = useState<"dark" | "light" | "auto">("dark");
  const [accent, setAccent] = useState("#7C3AED");

  const sectionHeader = (title: string, icon: React.ReactNode) => (
    <div className="flex items-center gap-2 mb-2 px-1">
      {icon}
      <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "13px", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.8px" }}>
        {title}
      </span>
    </div>
  );

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar title="Settings" showBack />

      <div className="flex flex-col gap-5 px-5 pt-4 pb-12">
        {/* Appearance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {sectionHeader("Appearance", <Palette size={14} color="#A78BFA" />)}
          <GlassCard padding="16px">
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8", marginBottom: "10px" }}>Theme</div>
            <div className="flex gap-2 mb-5">
              {[
                { id: "dark", label: "Dark", icon: Moon },
                { id: "light", label: "Light", icon: Sun },
                { id: "auto", label: "Auto", icon: Smartphone },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTheme(id as typeof theme)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl"
                  style={{
                    background: theme === id ? "linear-gradient(135deg, #7C3AED, #EC4899)" : "rgba(20, 27, 58, 0.6)",
                    border: theme === id ? "1px solid transparent" : "1px solid rgba(124, 58, 237, 0.2)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <Icon size={14} color={theme === id ? "white" : "#64748B"} />
                  <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: theme === id ? "white" : "#64748B" }}>{label}</span>
                </button>
              ))}
            </div>

            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8", marginBottom: "10px" }}>Accent Color</div>
            <div className="flex gap-3">
              {colorAccents.map(({ color, label }) => (
                <button
                  key={color}
                  onClick={() => setAccent(color)}
                  title={label}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: color,
                    boxShadow: accent === color ? `0 0 0 3px ${color}60, 0 0 12px ${color}60` : "none",
                    border: accent === color ? "2px solid white" : "2px solid transparent",
                    transition: "all 0.2s",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(124, 58, 237, 0.15)" }}>
              <SettingRow
                icon={Smartphone}
                label="Text Size"
                sublabel="Adjust for readability"
                hasArrow
                value="Medium"
              />
            </div>
          </GlassCard>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          {sectionHeader("Notifications", <Bell size={14} color="#EC4899" />)}
          <GlassCard padding="16px">
            <div className="divide-y" style={{ borderColor: "rgba(124, 58, 237, 0.1)" }}>
              {[
                { key: "medicine", label: "Medicine Reminders", sublabel: "Daily dose reminders", color: "#7C3AED" },
                { key: "appointment", label: "Appointments", sublabel: "Pre-appointment alerts", color: "#EC4899" },
                { key: "refill", label: "Refill Alerts", sublabel: "Low stock warnings", color: "#F59E0B" },
                { key: "insights", label: "Weekly Insights", sublabel: "Adherence summaries", color: "#10B981" },
              ].map(({ key, label, sublabel, color }) => (
                <SettingRow
                  key={key}
                  icon={Bell}
                  iconColor={color}
                  label={label}
                  sublabel={sublabel}
                  hasToggle
                  toggleValue={notifs[key as keyof typeof notifs]}
                  onToggle={() => setNotifs((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Privacy */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          {sectionHeader("Privacy & Security", <Lock size={14} color="#10B981" />)}
          <GlassCard padding="16px">
            <div className="divide-y" style={{ borderColor: "rgba(124, 58, 237, 0.1)" }}>
              {[
                { key: "biometric", label: "Biometric Lock", sublabel: "Face ID / Fingerprint", color: "#10B981" },
                { key: "analytics", label: "Usage Analytics", sublabel: "Help improve the app", color: "#94A3B8" },
                { key: "ads", label: "Personalized Ads", sublabel: "Relevant health content", color: "#94A3B8" },
              ].map(({ key, label, sublabel, color }) => (
                <SettingRow
                  key={key}
                  icon={Lock}
                  iconColor={color}
                  label={label}
                  sublabel={sublabel}
                  hasToggle
                  toggleValue={privacy[key as keyof typeof privacy]}
                  onToggle={() => setPrivacy((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Integrations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          {sectionHeader("Integrations", <Smartphone size={14} color="#F59E0B" />)}
          <GlassCard padding="16px">
            <div className="divide-y" style={{ borderColor: "rgba(124, 58, 237, 0.1)" }}>
              {[
                { label: "Apple Health", sublabel: "Sync vitals & activity", emoji: "🍎" },
                { label: "Google Fit", sublabel: "Step count & heart rate", emoji: "🏃" },
                { label: "Pharmacy Connect", sublabel: "Auto-fill prescriptions", emoji: "💊" },
              ].map(({ label, sublabel, emoji }) => (
                <div key={label} className="flex items-center gap-3 py-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                    style={{ background: "rgba(124, 58, 237, 0.15)", border: "1px solid rgba(124, 58, 237, 0.3)" }}
                  >
                    {emoji}
                  </div>
                  <div className="flex-1">
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#F8FAFC" }}>{label}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B" }}>{sublabel}</div>
                  </div>
                  <ChevronRight size={16} color="#64748B" />
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Data */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          {sectionHeader("Data", <Database size={14} color="#3B82F6" />)}
          <GlassCard padding="16px">
            <div className="divide-y" style={{ borderColor: "rgba(124, 58, 237, 0.1)" }}>
              {[
                { icon: Download, label: "Export Health Data", sublabel: "Download as PDF or CSV", color: "#3B82F6" },
                { icon: Database, label: "Backup & Restore", sublabel: "Cloud backup settings", color: "#7C3AED" },
              ].map(({ icon, label, sublabel, color }) => (
                <SettingRow key={label} icon={icon} iconColor={color} label={label} sublabel={sublabel} hasArrow />
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Danger zone */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard padding="16px" glow="red">
            <button className="w-full flex items-center justify-center gap-2 py-2">
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "#EF4444" }}>
                Delete Account
              </span>
            </button>
          </GlassCard>
        </motion.div>

        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#475569", textAlign: "center" }}>
          MediCare+ v2.4.1 • Terms • Privacy Policy
        </div>
      </div>
    </div>
  );
}
