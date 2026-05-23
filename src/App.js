import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users.");
      }

      const data = await response.json();

      setUsers(data.slice(0, 5));
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, rgb(36, 37, 42), rgb(60, 64, 72))",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "500px",
          background: "white",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#333",
          }}
        >
          👥 User Directory
        </h1>

        {loading && (
          <p
            style={{
              textAlign: "center",
              color: "#666",
            }}
          >
            Loading users...
          </p>
        )}

        {error && (
          <p
            style={{
              textAlign: "center",
              color: "red",
            }}
          >
            {error}
          </p>
        )}

        {!loading &&
          !error &&
          users.map((user) => (
            <div
              key={user.id}
              style={{
                background: "#f4f6f8",
                padding: "18px",
                borderRadius: "12px",
                marginBottom: "15px",
              }}
            >
              <h2
                style={{
                  margin: "0 0 10px 0",
                  color: "#222",
                }}
              >
                {user.name}
              </h2>

              <p style={{ margin: "5px 0", color: "#555" }}>
                📧 {user.email}
              </p>

              <p style={{ margin: "5px 0", color: "#555" }}>
                🏢 {user.company.name}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;