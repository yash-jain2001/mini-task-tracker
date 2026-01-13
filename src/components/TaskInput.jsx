import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [taskText, setTaskText] = useState("");

  const handleAdd = () => {
    if (taskText.trim() === "") return;
    addTask(taskText);
    setTaskText("");
  };

  return (
    <div className="flex mb-4">
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter a task"
        className="flex-1 border p-2 rounded-l"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 rounded-r"
      >
        Add
      </button>
    </div>
  );
}

export default TaskInput;
