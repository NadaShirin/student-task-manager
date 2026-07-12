function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <div className="task">
      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>

      <div className="buttons">
        <button
          className="complete"
          onClick={() => toggleComplete(task.id)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;