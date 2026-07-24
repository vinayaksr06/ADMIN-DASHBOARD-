import "../styles/card.css";

function DashboardCard({ title, value, icon }) {
  return (
    <div className="card">
      <div className="card-icon">
        {icon}
      </div>

      <div className="card-content">
        <h4>{title}</h4>
        <h2>{value}</h2>
        <p>Updated Today</p>
      </div>
    </div>
  );
}

export default DashboardCard;