import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { GradientButton } from "../components/GradientButton";
import { ChevronRight } from "lucide-react";

const slides = [
  {
    emoji: "💊",
    title: "Never Miss a Dose",
    subtitle: "Smart reminders that adapt to your schedule and habits",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
    bg: "rgba(124, 58, 237, 0.1)",
  },
  {
    emoji: "📅",
    title: "Track Every Appointment",
    subtitle: "Seamlessly manage doctor visits and health check-ups in one place",
    gradient: "linear-gradient(135deg, #EC4899 0%, #7C3AED 100%)",
    bg: "rgba(236, 72, 153, 0.1)",
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    title: "Care for Your Family",
    subtitle: "Manage health profiles for your entire family with ease",
    gradient: "linear-gradient(135deg, #10B981 0%, #7C3AED 100%)",
    bg: "rgba(16, 185, 129, 0.1)",
  },
];

export function WelcomeScreen() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      navigate("/setup");
    }
  };

  const slide = slides[current];

  return (
    <div
      className="flex flex-col"
      style={{
        width: "393px",
        minHeight: "852px",
        background: "#0A0E27",
        overflow: "hidden",
      }}
    >
      {/* Skip button */}
      <div className="flex justify-end p-6">
        <button
          onClick={() => navigate("/setup")}
          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 500, color: "#64748B" }}
        >
          Skip
        </button>
      </div>

      {/* Illustration area */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 gap-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center gap-8"
          >
            {/* Illustration circle */}
            <div
              className="relative flex items-center justify-center rounded-full"
              style={{
                width: "220px",
                height: "220px",
                background: slide.bg,
                border: `2px solid ${slide.bg}`,
              }}
            >
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: "160px",
                  height: "160px",
                  background: slide.gradient,
                  boxShadow: `0 20px 60px rgba(124, 58, 237, 0.4)`,
                }}
              >
                <span style={{ fontSize: "72px" }}>{slide.emoji}</span>
              </div>
              {/* Decorative rings */}
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: `${160 + i * 30}px`,
                    height: `${160 + i * 30}px`,
                    border: `1px solid rgba(124, 58, 237, ${0.2 - i * 0.05})`,
                  }}
                />
              ))}
            </div>

            {/* Text */}
            <div className="text-center flex flex-col gap-3">
              <h1
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: "28px",
                  color: "#F8FAFC",
                  lineHeight: 1.3,
                }}
              >
                {slide.title}
              </h1>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "16px",
                  color: "#94A3B8",
                  lineHeight: 1.6,
                }}
              >
                {slide.subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom section */}
      <div className="flex flex-col items-center gap-8 px-8 pb-12">
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}>
              <motion.div
                animate={{
                  width: i === current ? 24 : 8,
                  background: i === current
                    ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                    : "rgba(124, 58, 237, 0.3)",
                }}
                transition={{ duration: 0.3 }}
                style={{ height: "8px", borderRadius: "4px" }}
              />
            </button>
          ))}
        </div>

        {/* Next button */}
        <GradientButton onClick={next} fullWidth>
          {current < slides.length - 1 ? (
            <>
              Next <ChevronRight size={18} />
            </>
          ) : (
            "Get Started 🚀"
          )}
        </GradientButton>
      </div>
    </div>
  );
}
