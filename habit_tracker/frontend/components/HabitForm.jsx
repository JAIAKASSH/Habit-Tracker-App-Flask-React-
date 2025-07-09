import { useState } from "react";
import { addHabit } from "../api";

export default function HabitForm({ onAdd }) {
  const [habit, setHabit] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!habit.trim()) return;
    await addHabit({ name: habit });
    setHabit("");
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <input
        type="text"
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
        placeholder="Enter new habit"
        className="p-2 border rounded mr-2"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Habit
      </button>
    </form>
  );
}
