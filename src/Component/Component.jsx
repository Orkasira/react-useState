import { useState } from "react";

function Component() {
  const [Users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [filter, setFilter] = useState("");

  const [count, setCount] = useState(0);

  const addUser = () => {
    if (!name || !age) return;

    const newUser = {
      id: Date.now(),
      name,
      age,
    };

    setUsers((prev) => [...prev, newUser]);
    setName("");
    setAge("");
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const filteredUsers = Users.filter((u) =>
    u.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <div>
        <h1>Users Manager</h1>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button onClick={addUser}>Add User</button>

        <hr />

        <input
          placeholder="Filter by name"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        <ul>
          {filteredUsers.map((u) => (
            <li key={u.id}>
              {u.name} - {u.age} years old
              <button onClick={() => deleteUser(u.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <p onClick={() => setCount(count + 1)}>Count: {count}</p>
    </>
  );
}

export default Component;
