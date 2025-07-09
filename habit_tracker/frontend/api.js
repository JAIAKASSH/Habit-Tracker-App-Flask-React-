import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // your Flask backend
});

export const getHabits = () => API.get("/habits");
export const addHabit = (data) => API.post("/habits", data);
export const logHabit = (data) => API.post("/logs", data);
export const getHabitLogs = (habitId) => API.get(`/logs/${habitId}`);

export const markHabitDone = (habit_id) =>
  API.post("/logs", {
    habit_id,
    date: new Date().toISOString().slice(0, 10), // 'YYYY-MM-DD'
    status: "done",
  });
