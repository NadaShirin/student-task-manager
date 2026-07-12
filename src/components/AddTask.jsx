function AddTask({ task, setTask, addTask }) {
  return (
    <div className="input-section">
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTask();
        }}
      />

      <button onClick={addTask}>
        Add
      </button>
    </div>
  );
}

export default AddTask;