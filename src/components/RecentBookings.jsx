import "../styles/table.css";

function RecentBookings() {
  const bookings = [
    {
      id: 1,
      customer: "Rahul Sharma",
      room: "Deluxe",
      status: "Confirmed",
      amount: "₹4,500",
    },
    {
      id: 2,
      customer: "Priya Singh",
      room: "Suite",
      status: "Pending",
      amount: "₹7,200",
    },
    {
      id: 3,
      customer: "Amit Kumar",
      room: "Standard",
      status: "Checked In",
      amount: "₹3,200",
    },
  ];

  return (
    <div className="table-card">
      <div className="table-header">
        <div>
          <h3>Recent Bookings</h3>
          <p>Latest hotel reservations</p>
        </div>

        <button className="view-btn">
          View All
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Room</th>
            <th>Status</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((item) => (
            <tr key={item.id}>
              <td>{item.customer}</td>
              <td>{item.room}</td>

              <td>
                <span
                  className={`status ${item.status
                    .replace(/\s/g, "")
                    .toLowerCase()}`}
                >
                  {item.status}
                </span>
              </td>

              <td>{item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentBookings;