export default function HabitSelector({ habits, selectedId, setSelectedId }) {
  return (
    <div className="p-4">
      <select
        className="border p-2 w-full"
        value={selectedId}
        onChange={(e) => setSelectedId(Number(e.target.value))}
      >
        {habits.map((habit) => (
          <option key={habit.id} value={habit.id}>
            {habit.name}
          </option>
        ))}
      </select>
    </div>
  );
}
