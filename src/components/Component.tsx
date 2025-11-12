// @ts-nocheck

/**
 * Task 3: Improve Component (Component.tsx)
 * 
 * REQUIREMENTS:
 * 1. Identify antipatterns and explain best practices for how you would improve this component and why.
 */

import React, { useState, useEffect } from "react";

function UserList(props) {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("error", err);
        setLoading(false);
      });
  }, [count]);

  function reload() {
    setCount(count + 1);
  }

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ border: "1px solid gray", padding: 10 }}>
      <h3 style={{ color: "blue" }}>User List ({users.length})</h3>

      <input
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          console.log("Filter changed");
        }}
        placeholder="Type to filter..."
      />

      <button onClick={reload}>Reload</button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {filteredUsers.map((user, index) => {
            return (
              <li key={index}>
                <p>
                  <b>{user.name}</b>
                </p>
                <p>{user.email}</p>
                <button
                  onClick={() => {
                    alert("Clicked " + user.name);
                  }}
                >
                  Click
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <div>
        <p>Total Users: {users.length}</p>
      </div>
    </div>
  );
}

export default UserList;
