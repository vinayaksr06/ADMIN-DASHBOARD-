import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const data = [
  { month: "Jan", revenue: 120000 },
  { month: "Feb", revenue: 180000 },
  { month: "Mar", revenue: 160000 },
  { month: "Apr", revenue: 240000 },
  { month: "May", revenue: 220000 },
  { month: "Jun", revenue: 310000 },
];

function RevenueChart() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Revenue Overview</h3>
          <p>Monthly hotel revenue performance</p>
        </div>

        <span className="chart-badge">
          +18.6%
        </span>
      </div>

      <ResponsiveContainer width="100%" height={330}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#2c2c2c" strokeDasharray="3 3" />

          <XAxis
            dataKey="month"
            stroke="#d4af37"
          />

          <YAxis stroke="#d4af37" />

          <Tooltip
            contentStyle={{
              background: "#1b1b1b",
              border: "1px solid #d4af37",
              borderRadius: "12px",
              color: "#fff",
            }}
          />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="none"
            fill="url(#goldGradient)"
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#d4af37"
            strokeWidth={4}
            dot={{
              fill: "#d4af37",
              stroke: "#111",
              strokeWidth: 2,
              r: 5,
            }}
            activeDot={{
              r: 8,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;