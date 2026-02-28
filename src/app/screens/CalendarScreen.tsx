import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { BottomNav } from "../components/BottomNav";
import { TopBar } from "../components/TopBar";
import { Plus, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";

const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const events: Record<number, { type: "med" | "appt" | "done"; label: string }[]> = {
  5: [{ type: "med", label: "Metformin" }],
  8: [{ type: "appt", label: "Dr. Johnson" }],
  12: [{ type: "done", label: "All meds" }],
  15: [{ type: "med", label: "Vitamin D" }, { type: "appt", label: "Cardiology" }],
  19: [{ type: "done", label: "All meds" }],
  22: [{ type: "appt", label: "Eye checkup" }],
  25: [{ type: "med", label: "Lisinopril" }],
  28: [{ type: "med", label: "Metformin" }, { type: "done", label: "Streak" }],
};

const typeColors = {
  med: "#7C3AED",
  appt: "#EC4899",
  done: "#10B981",
};

const todayEvents = [
  {
    id: 1,
    title: "Metformin 500mg",
    type: "medicine",
    time: "8:00 AM",
    status: "Taken",
    icon: "💊",
    color: "#10B981",
  },
  {
    id: 2,
    title: "Lisinopril 10mg",
    type: "medicine",
    time: "2:00 PM",
    status: "Pending",
    icon: "💙",
    color: "#7C3AED",
  },
  {
    id: 3,
    title: "Dr. Cardiology",
    type: "appointment",
    time: "3:30 PM",
    location: "City Medical Center",
    status: "Upcoming",
    icon: "🏥",
    color: "#EC4899",
  },
];

export function CalendarScreen() {
  const navigate = useNavigate();
  const today = new Date();
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", { month: "long", year: "numeric" });

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

  return (
    <div
      className="flex flex-col overflow-y-auto"
      style={{ width: "393px", minHeight: "852px", background: "#0A0E27" }}
    >
      <TopBar
        title="Calendar"
        rightAction={
          <button
            onClick={() => navigate("/calendar/add-appointment")}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 4px 12px rgba(124, 58, 237, 0.4)" }}
          >
            <Plus size={18} color="white" />
          </button>
        }
      />

      <div className="flex flex-col gap-4 px-5 pt-4 pb-28">
        {/* Calendar card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            {/* Month nav */}
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(124, 58, 237, 0.15)" }}>
                <ChevronLeft size={16} color="#A78BFA" />
              </button>
              <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "16px", color: "#F8FAFC" }}>
                {monthName}
              </span>
              <button onClick={nextMonth} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(124, 58, 237, 0.15)" }}>
                <ChevronRight size={16} color="#A78BFA" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {daysOfWeek.map((d) => (
                <div key={d} className="flex items-center justify-center">
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#64748B" }}>{d}</span>
                </div>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-y-1">
              {calendarDays.map((day, i) => {
                if (!day) return <div key={`empty-${i}`} />;
                const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                const isSelected = day === selectedDay;
                const dayEvents = events[day] || [];

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className="flex flex-col items-center py-1 rounded-xl"
                    style={{
                      background: isSelected
                        ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                        : isToday
                        ? "rgba(124, 58, 237, 0.2)"
                        : "transparent",
                      transition: "all 0.2s",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: "14px",
                        fontWeight: isToday || isSelected ? 700 : 400,
                        color: isSelected ? "white" : isToday ? "#A78BFA" : "#F8FAFC",
                      }}
                    >
                      {day}
                    </span>
                    {/* Event dots */}
                    {dayEvents.length > 0 && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dayEvents.slice(0, 3).map((ev, j) => (
                          <div
                            key={j}
                            className="rounded-full"
                            style={{ width: "5px", height: "5px", background: typeColors[ev.type] }}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-4 pt-3" style={{ borderTop: "1px solid rgba(124, 58, 237, 0.15)" }}>
              {[
                { color: "#7C3AED", label: "Medicine" },
                { color: "#EC4899", label: "Appointment" },
                { color: "#10B981", label: "Completed" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="rounded-full" style={{ width: "8px", height: "8px", background: color }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#64748B" }}>{label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Selected day events */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "15px", color: "#F8FAFC", marginBottom: "12px" }}>
            Feb {selectedDay} • Events
          </div>
          <div className="flex flex-col gap-3">
            {todayEvents.map((event, i) => (
              <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <GlassCard padding="14px" glow={event.type === "appointment" ? "pink" : "purple"}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: `${event.color}20`, border: `1px solid ${event.color}40` }}
                    >
                      {event.icon}
                    </div>
                    <div className="flex-1">
                      <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "14px", color: "#F8FAFC" }}>{event.title}</div>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Clock size={11} color="#64748B" />
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{event.time}</span>
                        </div>
                        {"location" in event && (
                          <div className="flex items-center gap-1">
                            <MapPin size={11} color="#64748B" />
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#94A3B8" }}>{event.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full"
                      style={{
                        background: event.status === "Taken" ? "rgba(16, 185, 129, 0.15)" : event.status === "Pending" ? "rgba(124, 58, 237, 0.15)" : "rgba(236, 72, 153, 0.15)",
                        border: `1px solid ${event.color}40`,
                      }}
                    >
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "11px", fontWeight: 600, color: event.color }}>{event.status}</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {/* Add event button */}
            <button
              onClick={() => navigate("/calendar/add-appointment")}
              className="flex items-center justify-center gap-2 py-4 rounded-3xl"
              style={{ background: "rgba(124, 58, 237, 0.1)", border: "1px dashed rgba(124, 58, 237, 0.4)", cursor: "pointer" }}
            >
              <Plus size={18} color="#A78BFA" />
              <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "#A78BFA" }}>Add Appointment</span>
            </button>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
