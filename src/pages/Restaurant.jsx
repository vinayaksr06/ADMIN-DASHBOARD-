import { useState } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import Table from "../components/Table";
import Modal from "../components/Modal";

function Restaurant() {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [menuItems, setMenuItems] = useState([
    {
      id: "M001",
      name: "Paneer Butter Masala",
      category: "Main Course",
      price: "350",
      status: "Available",
    },
    {
      id: "M002",
      name: "Veg Biryani",
      category: "Rice",
      price: "280",
      status: "Available",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    status: "Available",
  });

  const columns = [
    "Menu ID",
    "Item Name",
    "Category",
    "Price",
    "Status",
    "Action",
  ];

  const handleSave = () => {
    if (!form.name || !form.category || !form.price) {
      alert("Please fill all fields.");
      return;
    }

    if (isEditing) {
      const updated = [...menuItems];

      updated[editIndex] = {
        ...updated[editIndex],
        name: form.name,
        category: form.category,
        price: form.price,
        status: form.status,
      };

      setMenuItems(updated);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setMenuItems([
        ...menuItems,
        {
          id: `M${String(menuItems.length + 1).padStart(3, "0")}`,
          name: form.name,
          category: form.category,
          price: form.price,
          status: form.status,
        },
      ]);
    }

    setForm({
      name: "",
      category: "",
      price: "",
      status: "Available",
    });

    setOpen(false);
  };

  const handleEdit = (item, index) => {
    setForm(item);
    setEditIndex(index);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = (index) => {
    setMenuItems(menuItems.filter((_, i) => i !== index));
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
        <h1>Restaurant Menu Management</h1>

        <Button
          text="+ Add Menu Item"
          onClick={() => {
            setIsEditing(false);
            setForm({
              name: "",
              category: "",
              price: "",
              status: "Available",
            });
            setOpen(true);
          }}
        />
      </div>

      <Table
        columns={columns}
        data={menuItems.map((item, index) => [
          item.id,
          item.name,
          item.category,
          `₹${item.price}`,
          item.status,

          <div key={index} style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => handleEdit(item, index)}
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

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>
          {isEditing ? "Edit Menu Item" : "Add Menu Item"}
        </h2>

        <label>Item Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label>Category</label>
        <input
          type="text"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <label>Price</label>
        <input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <label>Status</label>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Available</option>
          <option>Unavailable</option>
        </select>

        <div style={{ marginTop: "20px" }}>
          <Button
            text={isEditing ? "Update Item" : "Save Item"}
            onClick={handleSave}
          />
        </div>
      </Modal>
    </Layout>
  );
}

export default Restaurant;