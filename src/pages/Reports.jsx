import Layout from "../components/Layout";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 61000 },
  { month: "Apr", revenue: 58000 },
  { month: "May", revenue: 72000 },
  { month: "Jun", revenue: 85000 },
];

function Reports() {
  return (
    <Layout>
      <h1 style={{ marginBottom: "20px" }}>
        Reports & Analytics
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div className="card">
          <h3>Total Revenue</h3>
          <h2>₹3,73,000</h2>
        </div>

        <div className="card">
          <h3>Total Bookings</h3>
          <h2>245</h2>
        </div>

        <div className="card">
          <h3>Customers</h3>
          <h2>178</h2>
        </div>

        <div className="card">
          <h3>Occupancy</h3>
          <h2>82%</h2>
        </div>
      </div>
            <div
        style={{
          background: "#1c1c1c",
          padding: "20px",
          borderRadius: "10px",
          height: "400px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          Monthly Revenue
        </h2>

        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={data}>
            <CartesianGrid stroke="#333" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#d4af37"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}

export default Reports;