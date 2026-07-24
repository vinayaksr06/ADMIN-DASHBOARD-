import { useState } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import Table from "../components/Table";
import Modal from "../components/Modal";

function Rooms() {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [rooms, setRooms] = useState([
    {
      roomNo: "101",
      type: "Deluxe",
      price: "4500",
      status: "Available",
    },
    {
      roomNo: "102",
      type: "Suite",
      price: "7200",
      status: "Occupied",
    },
    {
      roomNo: "103",
      type: "Standard",
      price: "3200",
      status: "Maintenance",
    },
    {
      roomNo: "104",
      type: "Deluxe",
      price: "4500",
      status: "Available",
    },
  ]);

  const [form, setForm] = useState({
    roomNo: "",
    type: "Deluxe",
    price: "",
    status: "Available",
  });

  const columns = [
    "Room No",
    "Type",
    "Price",
    "Status",
    "Action",
  ];

  const handleSave = () => {
    if (!form.roomNo || !form.price) {
      alert("Please fill all fields.");
      return;
    }

    if (isEditing) {
      const updatedRooms = [...rooms];

      updatedRooms[editIndex] = {
        roomNo: form.roomNo,
        type: form.type,
        price: form.price,
        status: form.status,
      };

      setRooms(updatedRooms);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setRooms([
        ...rooms,
        {
          roomNo: form.roomNo,
          type: form.type,
          price: form.price,
          status: form.status,
        },
      ]);
    }

    setForm({
      roomNo: "",
      type: "Deluxe",
      price: "",
      status: "Available",
    });

    setOpen(false);
  };

  const handleEdit = (room, index) => {
    setForm(room);
    setEditIndex(index);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = (index) => {
    setRooms(rooms.filter((_, i) => i !== index));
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
        <h1>Room Management</h1>

        <Button
          text="+ Add Room"
          onClick={() => {
            setIsEditing(false);
            setForm({
              roomNo: "",
              type: "Deluxe",
              price: "",
              status: "Available",
            });
            setOpen(true);
          }}
        />
      </div>

      <Table
        columns={columns}
        data={rooms.map((room, index) => [
          room.roomNo,
          room.type,
          `₹${room.price}`,
          room.status,

          <div
            key={index}
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => handleEdit(room, index)}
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
          {isEditing ? "Edit Room" : "Add Room"}
        </h2>

        <label>Room Number</label>

        <input
          type="text"
          value={form.roomNo}
          onChange={(e) =>
            setForm({
              ...form,
              roomNo: e.target.value,
            })
          }
        />

        <label>Room Type</label>

        <select
          value={form.type}
          onChange={(e) =>
            setForm({
              ...form,
              type: e.target.value,
            })
          }
        >
          <option>Deluxe</option>
          <option>Suite</option>
          <option>Standard</option>
        </select>

        <label>Price</label>

        <input
          type="number"
          value={form.price}
          onChange={(e) =>
            setForm({
              ...form,
              price: e.target.value,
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
          <option>Available</option>
          <option>Occupied</option>
          <option>Maintenance</option>
        </select>

        <div style={{ marginTop: "20px" }}>
          <Button
            text={isEditing ? "Update Room" : "Save Room"}
            onClick={handleSave}
          />
        </div>
      </Modal>
    </Layout>
  );
}

export default Rooms;