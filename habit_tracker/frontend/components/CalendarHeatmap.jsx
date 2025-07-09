import React, { useEffect, useState } from "react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { subDays } from "date-fns";
import { getHabitLogs } from "../api";

export default function HabitCalendar({ habitId }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!habitId) return;
    getHabitLogs(habitId).then((res) => {
      const logs = res.data.map((log) => ({
        date: log.date,
        count: log.status === "done" ? 1 : 0,
      }));
      setData(logs);
    });
  }, [habitId]);

  return (
    <div className="p-4">
      <CalendarHeatmap
        startDate={subDays(new Date(), 180)}
        endDate={new Date()}
        values={data}
        classForValue={(value) => {
          if (!value || value.count === 0) return "color-empty";
          return "color-filled";
        }}
        showWeekdayLabels
      />
    </div>
  );
}
