import { useState, type JSX } from "react";

interface CellData {
  task: string;
  color: string;
  text?: string;
}

interface ScheduleRow {
  [day: string]: CellData;
}

interface Schedule {
  [time: string]: ScheduleRow;
}

interface LegendItem {
  label: string;
  color: string;
}

interface SummaryItem {
  label: string;
  hrs: string;
  color: string;
}

const schedule: Schedule = {
  "4:00–6:00 AM": {
    Mon: { task: "Deep Work — Coursework", color: "#3B82F6" },
    Tue: { task: "Deep Work — FYP", color: "#8B5CF6" },
    Wed: { task: "Deep Work — Coursework", color: "#3B82F6" },
    Thu: { task: "Deep Work — FYP", color: "#8B5CF6" },
    Fri: { task: "Deep Work — FYP", color: "#8B5CF6" },
    Sat: { task: "Deep Work — FYP", color: "#8B5CF6" },
    Sun: { task: "Week Planning & Review", color: "#6B7280" },
  },
  "6:00–7:00 AM": {
    Mon: { task: "Workout", color: "#10B981" },
    Tue: { task: "Workout", color: "#10B981" },
    Wed: { task: "Workout", color: "#10B981" },
    Thu: { task: "Workout", color: "#10B981" },
    Fri: { task: "Workout", color: "#10B981" },
    Sat: { task: "Workout", color: "#10B981" },
    Sun: { task: "Workout", color: "#10B981" },
  },
  "7:00–8:00 AM": {
    Mon: { task: "Breakfast & Commute", color: "#9CA3AF" },
    Tue: { task: "Breakfast & Commute", color: "#9CA3AF" },
    Wed: { task: "Breakfast & Commute", color: "#9CA3AF" },
    Thu: { task: "Breakfast & Prep", color: "#9CA3AF" },
    Fri: { task: "Breakfast & Prep", color: "#9CA3AF" },
    Sat: { task: "Breakfast & Prep", color: "#9CA3AF" },
    Sun: { task: "Breakfast & Prep", color: "#9CA3AF" },
  },
  "8:00–9:00 AM": {
    Mon: { task: "Free / Prep", color: "#F3F4F6", text: "#374151" },
    Tue: { task: "Free / Prep", color: "#F3F4F6", text: "#374151" },
    Wed: { task: "CLASS — ACMP 446", color: "#EF4444" },
    Thu: { task: "FYP Sprint", color: "#8B5CF6" },
    Fri: { task: "FYP Sprint", color: "#8B5CF6" },
    Sat: { task: "FYP Sprint", color: "#8B5CF6" },
    Sun: { task: "Overflow Work", color: "#F59E0B" },
  },
  "9:00–10:00 AM": {
    Mon: { task: "CLASS — COMP 437", color: "#EF4444" },
    Tue: { task: "CLASS — COMP 437", color: "#EF4444" },
    Wed: { task: "CLASS — ACMP 446", color: "#EF4444" },
    Thu: { task: "FYP Sprint", color: "#8B5CF6" },
    Fri: { task: "FYP Sprint", color: "#8B5CF6" },
    Sat: { task: "FYP Sprint", color: "#8B5CF6" },
    Sun: { task: "Overflow Work", color: "#F59E0B" },
  },
  "10:00–11:00 AM": {
    Mon: { task: "CLASS — COMP 437", color: "#EF4444" },
    Tue: { task: "CLASS — COMP 437", color: "#EF4444" },
    Wed: { task: "Part-time Job", color: "#F97316" },
    Thu: { task: "FYP Sprint", color: "#8B5CF6" },
    Fri: { task: "Part-time Job", color: "#F97316" },
    Sat: { task: "FYP Sprint", color: "#8B5CF6" },
    Sun: { task: "Overflow Work", color: "#F59E0B" },
  },
  "11:00 AM–12:00 PM": {
    Mon: { task: "Part-time Job", color: "#F97316" },
    Tue: { task: "Part-time Job", color: "#F97316" },
    Wed: { task: "CLASS — ACMP 436", color: "#EF4444" },
    Thu: { task: "FYP Sprint", color: "#8B5CF6" },
    Fri: { task: "Part-time Job", color: "#F97316" },
    Sat: { task: "Coursework / DSA", color: "#3B82F6" },
    Sun: { task: "Overflow Work", color: "#F59E0B" },
  },
  "12:00–1:00 PM": {
    Mon: { task: "CLASS — COMP 496", color: "#EF4444" },
    Tue: { task: "Part-time Job", color: "#F97316" },
    Wed: { task: "CLASS — ACMP 436", color: "#EF4444" },
    Thu: { task: "Break / Lunch", color: "#9CA3AF" },
    Fri: { task: "Break / Lunch", color: "#9CA3AF" },
    Sat: { task: "Coursework / DSA", color: "#3B82F6" },
    Sun: { task: "REST", color: "#D1FAE5", text: "#065F46" },
  },
  "1:00–2:00 PM": {
    Mon: { task: "CLASS — COMP 496", color: "#EF4444" },
    Tue: { task: "Break / Lunch", color: "#9CA3AF" },
    Wed: { task: "Break / Lunch", color: "#9CA3AF" },
    Thu: { task: "DSA Course", color: "#06B6D4" },
    Fri: { task: "DSA / K8s Prep", color: "#06B6D4" },
    Sat: { task: "Part-time Job", color: "#F97316" },
    Sun: { task: "REST", color: "#D1FAE5", text: "#065F46" },
  },
  "2:00–3:00 PM": {
    Mon: { task: "CLASS — COMP 494", color: "#EF4444" },
    Tue: { task: "CLASS — COMP 495", color: "#EF4444" },
    Wed: { task: "CLASS — COMP 473", color: "#EF4444" },
    Thu: { task: "DSA Course", color: "#06B6D4" },
    Fri: { task: "DSA / K8s Prep", color: "#06B6D4" },
    Sat: { task: "Part-time Job", color: "#F97316" },
    Sun: { task: "REST", color: "#D1FAE5", text: "#065F46" },
  },
  "3:00–4:00 PM": {
    Mon: { task: "CLASS — COMP 494", color: "#EF4444" },
    Tue: { task: "CLASS — COMP 495", color: "#EF4444" },
    Wed: { task: "CLASS — COMP 473", color: "#EF4444" },
    Thu: { task: "Coursework", color: "#3B82F6" },
    Fri: { task: "Coursework / Overflow", color: "#3B82F6" },
    Sat: { task: "Part-time Job", color: "#F97316" },
    Sun: { task: "REST", color: "#D1FAE5", text: "#065F46" },
  },
  "4:00–5:00 PM": {
    Mon: { task: "Part-time Job", color: "#F97316" },
    Tue: { task: "Part-time Job", color: "#F97316" },
    Wed: { task: "Part-time Job", color: "#F97316" },
    Thu: { task: "Coursework", color: "#3B82F6" },
    Fri: { task: "Coursework / Overflow", color: "#3B82F6" },
    Sat: { task: "Free / Personal", color: "#D1FAE5", text: "#065F46" },
    Sun: { task: "REST", color: "#D1FAE5", text: "#065F46" },
  },
  "5:00–6:00 PM": {
    Mon: { task: "Part-time Job", color: "#F97316" },
    Tue: { task: "Part-time Job", color: "#F97316" },
    Wed: { task: "Part-time Job", color: "#F97316" },
    Thu: { task: "Part-time Job", color: "#F97316" },
    Fri: { task: "Part-time Job", color: "#F97316" },
    Sat: { task: "Free / Personal", color: "#D1FAE5", text: "#065F46" },
    Sun: { task: "REST", color: "#D1FAE5", text: "#065F46" },
  },
  "6:00–7:00 PM": {
    Mon: { task: "DSA Course", color: "#06B6D4" },
    Tue: { task: "DSA Course", color: "#06B6D4" },
    Wed: { task: "DSA / K8s Prep", color: "#06B6D4" },
    Thu: { task: "Part-time Job", color: "#F97316" },
    Fri: { task: "Part-time Job", color: "#F97316" },
    Sat: { task: "Free / Personal", color: "#D1FAE5", text: "#065F46" },
    Sun: { task: "Free / Personal", color: "#D1FAE5", text: "#065F46" },
  },
  "7:00–8:00 PM": {
    Mon: { task: "Commute / Transition", color: "#9CA3AF" },
    Tue: { task: "Commute / Transition", color: "#9CA3AF" },
    Wed: { task: "Commute / Transition", color: "#9CA3AF" },
    Thu: { task: "Transition", color: "#9CA3AF" },
    Fri: { task: "Transition", color: "#9CA3AF" },
    Sat: { task: "Transition", color: "#9CA3AF" },
    Sun: { task: "Transition", color: "#9CA3AF" },
  },
  "8:00–10:00 PM": {
    Mon: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
    Tue: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
    Wed: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
    Thu: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
    Fri: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
    Sat: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
    Sun: { task: "Cook, Eat, Read, Wind Down", color: "#1E1B4B", text: "#C7D2FE" },
  },
};

const days: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const legend: LegendItem[] = [
  { label: "Class", color: "#EF4444" },
  { label: "FYP", color: "#8B5CF6" },
  { label: "Coursework", color: "#3B82F6" },
  { label: "Part-time Job", color: "#F97316" },
  { label: "DSA / K8s", color: "#06B6D4" },
  { label: "Workout", color: "#10B981" },
  { label: "Wind Down", color: "#1E1B4B" },
  { label: "Rest / Free", color: "#D1FAE5" },
  { label: "Overflow", color: "#F59E0B" },
];

export default function WeeklySchedule(): JSX.Element {
  const [hover, setHover] = useState<string | null>(null);
  const times: string[] = Object.keys(schedule);

  const summaryItems: SummaryItem[] = [
    { label: "FYP", hrs: "~8–10", color: "#8B5CF6" },
    { label: "Coursework", hrs: "~8–10", color: "#3B82F6" },
    { label: "Part-time Job", hrs: "~12–15", color: "#F97316" },
    { label: "DSA / K8s", hrs: "~6–7", color: "#06B6D4" },
    { label: "Classes", hrs: "~16 (fixed)", color: "#EF4444" },
    { label: "Workout", hrs: "7", color: "#10B981" },
  ];

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", padding: "16px", background: "#F9FAFB", minHeight: "100vh", width: "100%" }}>
      <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "4px", color: "#111827" }}>Weekly Time Block Schedule — March 2026</h2>
      <p style={{ fontSize: "12px", color: "#6B7280", marginBottom: "12px" }}>Wake 4AM · Sleep 10PM · 18hr days</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
        {legend.map((l: LegendItem) => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px" }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color, border: l.color === "#D1FAE5" ? "1px solid #6EE7B7" : "none" }} />
            <span style={{ color: "#374151" }}>{l.label}</span>
          </div>
        ))}
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "11px", minWidth: "700px" }}>
          <thead>
            <tr>
              <th style={{ padding: "6px 8px", textAlign: "left", background: "#1F2937", color: "#F9FAFB", borderRadius: "6px 0 0 0", fontWeight: 600, width: "120px" }}>Time</th>
              {days.map((d: string, i: number) => (
                <th key={d} style={{ padding: "6px 8px", textAlign: "center", background: "#1F2937", color: "#F9FAFB", fontWeight: 600, borderRadius: i === days.length - 1 ? "0 6px 0 0" : 0 }}>{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((time: string, ri: number) => (
              <tr key={time}>
                <td style={{ padding: "5px 8px", fontWeight: 600, color: "#374151", background: ri % 2 === 0 ? "#F3F4F6" : "#fff", whiteSpace: "nowrap", borderBottom: "1px solid #E5E7EB" }}>{time}</td>
                {days.map((d: string) => {
                  const cell: CellData = schedule[time]?.[d] || { task: "—", color: "#fff" };
                  const isHovered: boolean = hover === `${time}-${d}`;
                  return (
                    <td
                      key={d}
                      onMouseEnter={() => setHover(`${time}-${d}`)}
                      onMouseLeave={() => setHover(null)}
                      style={{
                        padding: "5px 6px",
                        textAlign: "center",
                        background: cell.color || "#fff",
                        color: cell.text || "#fff",
                        fontWeight: 500,
                        borderBottom: "1px solid rgba(255,255,255,0.2)",
                        borderRight: "1px solid rgba(255,255,255,0.15)",
                        cursor: "default",
                        transform: isHovered ? "scale(1.02)" : "scale(1)",
                        transition: "transform 0.15s ease",
                        fontSize: "10.5px",
                        lineHeight: "1.3",
                      }}
                    >
                      {cell.task || "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "16px", padding: "12px", background: "#fff", borderRadius: "8px", border: "1px solid #E5E7EB" }}>
        <h3 style={{ fontSize: "13px", fontWeight: 700, marginBottom: "8px", color: "#111827" }}>Weekly Hour Summary</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px", fontSize: "12px" }}>
          {summaryItems.map((s: SummaryItem) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 10px", background: "#F9FAFB", borderRadius: "6px", borderLeft: `3px solid ${s.color}` }}>
              <div>
                <div style={{ fontWeight: 600, color: "#111827" }}>{s.label}</div>
                <div style={{ color: "#6B7280" }}>{s.hrs} hrs/wk</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}