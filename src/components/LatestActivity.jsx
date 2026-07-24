import "../styles/activity.css";

function LatestActivity() {
  const activities = [
    {
      time: "10:30 AM",
      activity: "Rahul Sharma booked Deluxe Room",
      type: "booking",
    },
    {
      time: "11:15 AM",
      activity: "Priya Singh checked into Suite",
      type: "checkin",
    },
    {
      time: "12:05 PM",
      activity: "Room 204 marked for Cleaning",
      type: "cleaning",
    },
    {
      time: "01:40 PM",
      activity: "New customer registered",
      type: "customer",
    },
  ];

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3>Latest Activity</h3>
        <span>Today</span>
      </div>

      {activities.map((item, index) => (
        <div className="activity-item" key={index}>
          <div className={`activity-dot ${item.type}`}></div>

          <div className="activity-content">
            <p>{item.activity}</p>
            <small>{item.time}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LatestActivity;