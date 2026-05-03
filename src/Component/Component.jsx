import { useState } from "react";

function Component() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [filter, setFilter] = useState("");
  const [count, setCount] = useState(0);

  const addUser = () => {
    if (!name || !age) return;

    setUsers((prev) => [...prev, { id: Date.now(), name, age: Number(age) }]);

    setName("");
    setAge("");
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <h1>Users Manager</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addUser()}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addUser()}
      />

      <button onClick={addUser}>Add</button>

      <hr />

      <input
        placeholder="Filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <ul>
        {filteredUsers.map((u) => (
          <li key={u.id}>
            {u.name} - {u.age}
            <button onClick={() => deleteUser(u.id)}>X</button>
          </li>
        ))}
      </ul>

      <p onClick={() => setCount(count + 1)}>Count: {count}</p>
    </>
  );
}

export default Component;
