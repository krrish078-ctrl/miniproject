import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Check, X, Clock, Volume2 } from "lucide-react";

export function NotificationScreen() {
  const navigate = useNavigate();
  const [swiping, setSwiping] = useState(false);
  const [taken, setTaken] = useState(false);

  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const handleTake = () => {
    setTaken(true);
    setTimeout(() => navigate("/home"), 2000);
  };

  return (
    <div
      className="flex flex-col items-center justify-between relative overflow-hidden"
      style={{
        width: "393px",
        minHeight: "852px",
        background: "linear-gradient(180deg, #0A0E27 0%, #141B3A 40%, #0A0E27 100%)",
      }}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full blur-3xl opacity-40"
          style={{ width: "350px", height: "350px", background: "radial-gradient(circle, #7C3AED, transparent)", top: "10%", left: "50%", transform: "translateX(-50%)" }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-20"
          style={{ width: "200px", height: "200px", background: "radial-gradient(circle, #EC4899, transparent)", bottom: "20%", right: "-30px" }}
        />
      </div>

      {/* Close button */}
      <div className="self-end m-6 z-10">
        <button
          onClick={() => navigate("/home")}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)" }}
        >
          <X size={18} color="#94A3B8" />
        </button>
      </div>

      {/* Time */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center z-10"
        style={{ marginTop: "-20px" }}
      >
        <span
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: "64px",
            color: "#F8FAFC",
            lineHeight: 1,
            letterSpacing: "-2px",
          }}
        >
          {timeStr}
        </span>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: "#94A3B8", marginTop: "8px" }}>
          {dateStr}
        </span>
      </motion.div>

      {/* Center pill animation */}
      <motion.div
        className="flex flex-col items-center gap-6 z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        {taken ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex flex-col items-center gap-4"
          >
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #10B981, #059669)",
                boxShadow: "0 0 60px rgba(16, 185, 129, 0.6)",
              }}
            >
              <Check size={64} color="white" strokeWidth={3} />
            </div>
            <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "22px", color: "#10B981" }}>
              Dose Logged! 🎉
            </div>
          </motion.div>
        ) : (
          <>
            {/* Animated pill */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 8, -8, 0],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div
                className="flex items-center justify-center rounded-3xl"
                style={{
                  width: "120px",
                  height: "120px",
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  boxShadow: "0 0 60px rgba(124, 58, 237, 0.7), 0 20px 40px rgba(124, 58, 237, 0.4)",
                }}
              >
                <span style={{ fontSize: "64px" }}>💊</span>
              </div>
              {/* Pulse rings */}
              {[1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-3xl"
                  animate={{ scale: [1, 1.3 + i * 0.2], opacity: [0.5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3, ease: "easeOut" }}
                  style={{ border: "2px solid rgba(124, 58, 237, 0.5)" }}
                />
              ))}
            </motion.div>

            {/* Medicine info card */}
            <div
              className="flex flex-col items-center gap-1 px-6 py-4 rounded-3xl"
              style={{
                background: "rgba(30, 39, 73, 0.7)",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(124, 58, 237, 0.3)",
                boxShadow: "0 8px 32px rgba(124, 58, 237, 0.2)",
                minWidth: "260px",
                textAlign: "center",
              }}
            >
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "20px", color: "#F8FAFC" }}>
                Lisinopril 10mg
              </span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#94A3B8" }}>
                1 tablet • Take with water
              </span>
              <div className="flex items-center gap-2 mt-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(124, 58, 237, 0.2)" }}>
                <Clock size={13} color="#A78BFA" />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#A78BFA" }}>Scheduled for 2:00 PM</span>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* Action buttons */}
      {!taken && (
        <motion.div
          className="flex flex-col items-center gap-4 z-10 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {/* Swipe hint */}
          <div className="flex items-center gap-2 mb-2">
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#64748B" }}>↑ Swipe up to mark taken</span>
            </motion.div>
          </div>

          <div className="flex gap-4">
            {/* Snooze */}
            <button
              onClick={() => navigate("/home")}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(100, 116, 139, 0.2)",
                  border: "2px solid rgba(100, 116, 139, 0.4)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Volume2 size={24} color="#94A3B8" />
              </div>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#94A3B8" }}>
                Snooze 10m
              </span>
            </button>

            {/* Take */}
            <button
              onClick={handleTake}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  boxShadow: "0 0 30px rgba(124, 58, 237, 0.6)",
                  border: "3px solid rgba(255,255,255,0.2)",
                }}
              >
                <Check size={36} color="white" strokeWidth={3} />
              </div>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 700, color: "#F8FAFC" }}>
                Mark Taken
              </span>
            </button>

            {/* Skip */}
            <button
              onClick={() => navigate("/home")}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(239, 68, 68, 0.15)",
                  border: "2px solid rgba(239, 68, 68, 0.4)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <X size={24} color="#EF4444" />
              </div>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 600, color: "#EF4444" }}>
                Skip
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
