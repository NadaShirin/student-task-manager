function Filter({ filter, setFilter }) {
  return (
    <select
      className="filter"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option>All</option>
      <option>Completed</option>
      <option>Pending</option>
    </select>
  );
}

export default Filter;