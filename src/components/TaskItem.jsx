import React from "react";

function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="flex justify-between items-center border-b py-2">
      <div>
        <p className={task.completed ? "line-through text-gray-500" : ""}>
          {task.text}
        </p>
        <small className="text-sm">
          Status: {task.completed ? "Completed" : "Pending"}
        </small>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => toggleTask(task.id)}
          className="text-sm bg-green-500 text-white px-2 rounded"
        >
          Done
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-sm bg-red-500 text-white px-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
