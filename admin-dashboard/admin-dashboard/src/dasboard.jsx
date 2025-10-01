import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Nialé Admin</h2>
        <ul>
          <li>Dashboard</li>
          <li>Orders</li>
          <li>Products</li>
          <li>Users</li>
          <li>Reviews</li>
        </ul>
      </aside>

      <main className="main-content">
        <header>
          <h1>Welcome, Admin</h1>
        </header>

        <section className="stats">
          <div className="card">Total Orders</div>
          <div className="card">Total Products</div>
          <div className="card">Total Users</div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
