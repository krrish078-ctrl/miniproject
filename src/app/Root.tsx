import { Outlet } from "react-router";

export default function Root() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#05071A",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "0",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Mobile frame */}
      <div
        style={{
          width: "393px",
          minHeight: "100vh",
          background: "#0A0E27",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 0 80px rgba(124, 58, 237, 0.15), 0 0 0 1px rgba(124, 58, 237, 0.1)",
        }}
      >
        <Outlet />
      </div>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; background: transparent; }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator { filter: invert(0.6) sepia(1) saturate(5) hue-rotate(230deg); }
        select option { background: #141B3A !important; color: #F8FAFC; }
        .divide-y > * + * { border-top-width: 1px; border-top-style: solid; }
      `}</style>
    </div>
  );
}
