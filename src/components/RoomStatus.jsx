import "../styles/roomstatus.css";

function RoomStatus() {
  const rooms = [
    {
      title: "Available",
      count: 80,
      className: "available",
    },
    {
      title: "Occupied",
      count: 32,
      className: "occupied",
    },
    {
      title: "Maintenance",
      count: 8,
      className: "maintenance",
    },
  ];

  return (
    <div className="room-status">
      <div className="room-header">
        <h3>Room Status</h3>
        <span>Today</span>
      </div>

      {rooms.map((room) => (
        <div className={`status-box ${room.className}`} key={room.title}>
          <div>
            <span>{room.title}</span>
            <small>Current Status</small>
          </div>

          <strong>{room.count}</strong>
        </div>
      ))}
    </div>
  );
}

export default RoomStatus;