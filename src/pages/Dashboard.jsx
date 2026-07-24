import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";
import RevenueChart from "../components/RevenueChart";
import RecentBookings from "../components/RecentBookings";
import RoomStatus from "../components/RoomStatus";
import LatestActivity from "../components/LatestActivity";

import {
  FaBed,
  FaClipboardList,
  FaUsers,
  FaRupeeSign,
} from "react-icons/fa";

import "../styles/dashboard.css";

function Dashboard() {
  return (
    <Layout>
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's the latest overview of Nayak Beach Hotel.
          </p>
        </div>
      </div>

      <div className="cards">
        <DashboardCard
          title="Total Rooms"
          value="120"
          icon={<FaBed />}
        />

        <DashboardCard
          title="Bookings"
          value="86"
          icon={<FaClipboardList />}
        />

        <DashboardCard
          title="Customers"
          value="540"
          icon={<FaUsers />}
        />

        <DashboardCard
          title="Revenue"
          value="₹8.4L"
          icon={<FaRupeeSign />}
        />
      </div>

      <div className="dashboard-chart">
        <RevenueChart />
      </div>

      <div className="dashboard-bookings">
        <RecentBookings />
      </div>

      <div className="bottom-grid">
        <RoomStatus />
        <LatestActivity />
      </div>
    </Layout>
  );
}

export default Dashboard;