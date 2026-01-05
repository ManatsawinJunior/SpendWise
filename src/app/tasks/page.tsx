import TaskCard from "../component/TaskCard";
import AddTask from "../component/AddTask";

async function getTasks() {
  const res = await fetch("http://localhost:5157/api/task/", {
    cache: "no-store", // retrieve latest data from server
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return res.json();
}

export default async function TasksPage() {
  // Implement a list of tasks
  const tasks = await getTasks();

  return (
    <div className="p-10">
      <div>
        <AddTask />
      </div>

      <h1 className="text-3xl font-bold mb-6">My Tasks List</h1>
      {tasks.map((task: any) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          isDone={task.isCompleted}
        />
      ))}
    </div>
  );
}
