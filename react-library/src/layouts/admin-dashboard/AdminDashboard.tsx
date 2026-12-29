import { useEffect, useState } from "react";
import { extraService, type Stats } from "../../services/extraService";

export const AdminDashboard = () => {
  const [stats, setStats] = useState<Stats>();
  const [error, setError] = useState("");

  useEffect(() => {
    extraService.stats().then(setStats).catch(() => setError("Admin access required or server error"));
  }, []);

  if (error) return <p className="container mt-4 text-danger">{error}</p>;
  if (!stats) return <p className="container mt-4">Loading...</p>;

  return (
    <div className="container mt-4">
      <h3>Admin Dashboard</h3>
      <p>Currently issued: <b>{stats.activeLoans}</b> | Total issued: <b>{stats.totalIssued}</b></p>
      <h5>Most popular books</h5>
      <table className="table">
        <thead><tr><th>Book</th><th>Times issued</th></tr></thead>
        <tbody>
          {stats.popular.map((p, i) => (
            <tr key={i}><td>{p.title}</td><td>{p.count}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
