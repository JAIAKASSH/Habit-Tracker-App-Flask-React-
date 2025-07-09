import { useEffect, useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitSelector from "./components/HabitSelector";
import HabitCalendar from "./components/CalendarHeatmap";
import { getHabits } from "./api";
import { markHabitDone } from "./api";


export default function App() {
  const [habits, setHabits] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const loadHabits = async () => {
    const res = await getHabits();
    setHabits(res.data);
    if (res.data.length > 0 && !selectedId) {
      setSelectedId(res.data[0].id);
    }
  };

  useEffect(() => {
    loadHabits();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-6">
      <h1 className="text-2xl font-bold text-center mb-4">🔥 Habit Tracker</h1>
      <HabitForm onAdd={loadHabits} />
      <HabitSelector
        habits={habits}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
      />
      <div className="text-center mb-4">
  <button
    onClick={async () => {
      if (selectedId) {
        await markHabitDone(selectedId);
        alert("Marked as done ✅");
        window.location.reload(); // Or trigger heatmap refresh
      }
    }}
    className="bg-green-600 text-white px-4 py-2 rounded"
  >
    Mark Today as Done
  </button>
</div>

      <HabitCalendar habitId={selectedId} />
    </div>
  );
  
}
