import { useState } from "react";

interface Task {
  id: number;
  text: string;
  done: boolean;
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Review pull request", done: false },
    { id: 2, text: "Update documentation", done: true },
  ]);
  const [text, setText] = useState("");

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <section className="mx-auto max-w-md p-6">
        <h1 className="mb-4 text-2xl font-bold text-gray-900">My Tasks</h1>

        <div className="mb-4 flex gap-2">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a new task..." aria-label="New task" className="flex-1 rounded-lg border border-gray-300 px-3 py-2" />
            <button type="button" onClick={addTask} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">Add</button>
        </div>

        <ul className="space-y-2">
            {tasks.map((task) => (
            <li key={task.id} onClick={() => toggleTask(task.id)} className="flex items-center gap-3 rounded-lg cursor-pointer border border-gray-200 bg-white p-3">
                <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                aria-label={`Mark ${task.text} as done`}
                />
                <span className={task.done ? "line-through text-gray-400" : "text-gray-900"}>
                {task.text}
                </span>
            </li>
            ))}
        </ul>
    </section>
  );
}