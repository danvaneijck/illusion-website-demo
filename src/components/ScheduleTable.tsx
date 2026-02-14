interface ScheduleRow {
  day: string;
  time: string;
  class: string;
  level: string;
}

const schedule: ScheduleRow[] = [
  { day: "Tuesday", time: "5:30 PM – 7:00 PM", class: "Beginner Foundations", level: "Beginner" },
  { day: "Thursday", time: "5:30 PM – 7:00 PM", class: "All Levels Session", level: "All Levels" },
  { day: "Saturday", time: "10:00 AM – 12:00 PM", class: "Open Training", level: "All Levels" },
  { day: "Saturday", time: "1:00 PM – 2:30 PM", class: "Advanced Lab", level: "Advanced" },
];

export default function ScheduleTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-surface-light">
            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-accent">Day</th>
            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-accent">Time</th>
            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-accent">Class</th>
            <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-accent">Level</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((row, i) => (
            <tr
              key={i}
              className="border-b border-border bg-surface last:border-b-0 transition-colors hover:bg-surface-light"
            >
              <td className="px-6 py-4 text-sm font-medium text-foreground">{row.day}</td>
              <td className="px-6 py-4 text-sm text-muted">{row.time}</td>
              <td className="px-6 py-4 text-sm text-foreground">{row.class}</td>
              <td className="px-6 py-4">
                <span className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-accent">
                  {row.level}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
