import React from "react";

function Filters(props) {
  const { search, type, types, onSearchChange, onTypeChange } = props;
  return (
    <div className="filters">
      {/* INSTRUCTION: Add a text input for searching by name */}
      <input
        className="form-control"
        placeholder="Search by name"
        value={search}
        onChange={onSearchChange}
      ></input>

      {/* INSTRUCTION: Add a select field for filtering by type */}
        <select className="form-control" value={type} onChange={onTypeChange}>
        <option value="">All Types</option>
        {types.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filters;