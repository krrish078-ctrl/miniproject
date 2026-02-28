import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function SplashScreen() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate("/welcome"), 300);
          return 100;
        }
        return prev + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div
      className="flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        width: "393px",
        minHeight: "852px",
        background: "linear-gradient(180deg, #0A0E27 0%, #141B3A 50%, #0A0E27 100%)",
      }}
    >
      {/* Background orbs */}
      <div
        className="absolute rounded-full blur-3xl opacity-30"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, #7C3AED, transparent)",
          top: "10%",
          left: "-10%",
        }}
      />
      <div
        className="absolute rounded-full blur-3xl opacity-20"
        style={{
          width: "250px",
          height: "250px",
          background: "radial-gradient(circle, #EC4899, transparent)",
          bottom: "15%",
          right: "-5%",
        }}
      />

      <motion.div
        className="flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* 3D Pill Icon */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotateZ: [0, 5, -5, 0],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <div
            className="flex items-center justify-center rounded-3xl"
            style={{
              width: "100px",
              height: "100px",
              background: "linear-gradient(135deg, #7C3AED, #EC4899)",
              boxShadow: "0 0 60px rgba(124, 58, 237, 0.6), 0 20px 40px rgba(124, 58, 237, 0.3)",
            }}
          >
            {/* Pill SVG */}
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <rect x="8" y="20" width="40" height="16" rx="8" fill="rgba(255,255,255,0.2)" />
              <rect x="8" y="20" width="20" height="16" rx="0" fill="rgba(255,255,255,0.35)" />
              <rect x="8" y="20" width="20" height="16" rx="8 0 0 8" fill="rgba(255,255,255,0.35)" />
              <rect x="28" y="20" width="20" height="16" rx="0 8 8 0" fill="rgba(255,255,255,0.15)" />
              <line x1="28" y1="20" x2="28" y2="36" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            </svg>
          </div>
          {/* Glow ring */}
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: "transparent",
              boxShadow: "0 0 0 2px rgba(124, 58, 237, 0.4), 0 0 0 6px rgba(124, 58, 237, 0.15)",
            }}
          />
        </motion.div>

        {/* App Name */}
        <div className="flex flex-col items-center gap-2">
          <h1
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: "36px",
              background: "linear-gradient(135deg, #F8FAFC, #A78BFA)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.5px",
            }}
          >
            MediCare+
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              color: "#94A3B8",
              letterSpacing: "0.5px",
            }}
          >
            Your Personal Health Companion
          </p>
        </div>

        {/* Loading bar */}
        <div className="flex flex-col items-center gap-3">
          <div
            className="relative rounded-full overflow-hidden"
            style={{ width: "200px", height: "6px", background: "rgba(124, 58, 237, 0.2)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                boxShadow: "0 0 10px rgba(124, 58, 237, 0.8)",
                width: `${progress}%`,
              }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#64748B" }}>
            Loading your health data...
          </span>
        </div>
      </motion.div>

      {/* Version */}
      <div
        className="absolute bottom-8"
        style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#475569" }}
      >
        v2.4.1 • Made with ❤️ for your health
      </div>
    </div>
  );
}
