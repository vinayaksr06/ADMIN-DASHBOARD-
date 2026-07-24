import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import Table from "../components/Table";
import Modal from "../components/Modal";

function Bookings() {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [bookings, setBookings] = useState([
    {
      id: "BK001",
      customer: "Rahul Sharma",
      room: "101",
      checkIn: "2026-07-23",
      checkOut: "2026-07-25",
      status: "Confirmed",
    },
    {
      id: "BK002",
      customer: "Priya Singh",
      room: "205",
      checkIn: "2026-07-24",
      checkOut: "2026-07-27",
      status: "Pending",
    },
  ]);

  const [form, setForm] = useState({
    customer: "",
    room: "",
    checkIn: "",
    checkOut: "",
    status: "Pending",
  });

  const columns = [
    "Booking ID",
    "Customer",
    "Room",
    "Check In",
    "Check Out",
    "Status",
    "Action",
  ];

  const handleSave = () => {
    if (
      !form.customer ||
      !form.room ||
      !form.checkIn ||
      !form.checkOut
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (isEditing) {
      const updatedBookings = [...bookings];

      updatedBookings[editIndex] = {
        ...updatedBookings[editIndex],
        customer: form.customer,
        room: form.room,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        status: form.status,
      };

      setBookings(updatedBookings);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      const newBooking = {
        id: `BK${String(bookings.length + 1).padStart(3, "0")}`,
        customer: form.customer,
        room: form.room,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        status: form.status,
      };

      setBookings([...bookings, newBooking]);
    }

    setForm({
      customer: "",
      room: "",
      checkIn: "",
      checkOut: "",
      status: "Pending",
    });

    setOpen(false);
  };

  const handleEdit = (booking, index) => {
    setForm({
      customer: booking.customer,
      room: booking.room,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      status: booking.status,
    });

    setEditIndex(index);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = (index) => {
    setBookings(bookings.filter((_, i) => i !== index));
  };

  return (
    <Layout>
              <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>Booking Management</h1>

        <Button
          text="+ New Booking"
          onClick={() => {
            setIsEditing(false);
            setForm({
              customer: "",
              room: "",
              checkIn: "",
              checkOut: "",
              status: "Pending",
            });
            setOpen(true);
          }}
        />
      </div>

      <Table
        columns={columns}
        data={bookings.map((booking, index) => [
          booking.id,
          booking.customer,
          booking.room,
          booking.checkIn,
          booking.checkOut,
          booking.status,

          <div
            key={index}
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => handleEdit(booking, index)}
              style={{
                background: "#d4af37",
                color: "#111",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(index)}
              style={{
                background: "#c0392b",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>,
        ])}
      />

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
      >
        <h2
          style={{
            color: "#d4af37",
            marginBottom: "20px",
          }}
        >
          {isEditing ? "Edit Booking" : "Add Booking"}
        </h2>

        <label>Customer Name</label>
        <input
          type="text"
          value={form.customer}
          onChange={(e) =>
            setForm({
              ...form,
              customer: e.target.value,
            })
          }
          placeholder="Customer Name"
        />

        <label>Room Number</label>
        <input
          type="text"
          value={form.room}
          onChange={(e) =>
            setForm({
              ...form,
              room: e.target.value,
            })
          }
          placeholder="Room Number"
        />

        <label>Check In</label>
        <input
          type="date"
          value={form.checkIn}
          onChange={(e) =>
            setForm({
              ...form,
              checkIn: e.target.value,
            })
          }
        />

        <label>Check Out</label>
        <input
          type="date"
          value={form.checkOut}
          onChange={(e) =>
            setForm({
              ...form,
              checkOut: e.target.value,
            })
          }
        />

        <label>Status</label>
        <select
          value={form.status}
          onChange={(e) =>
            setForm({
              ...form,
              status: e.target.value,
            })
          }
        >
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Cancelled</option>
        </select>

        <div style={{ marginTop: "20px" }}>
          <Button
            text={isEditing ? "Update Booking" : "Save Booking"}
            onClick={handleSave}
          />
        </div>
      </Modal>
    </Layout>
  );
}

export default Bookings;