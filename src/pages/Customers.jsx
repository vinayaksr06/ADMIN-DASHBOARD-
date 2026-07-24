import { useState } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import Table from "../components/Table";
import Modal from "../components/Modal";

function Customers() {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [customers, setCustomers] = useState([
    {
      id: "C001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      address: "Mumbai",
      status: "Active",
    },
    {
      id: "C002",
      name: "Priya Singh",
      email: "priya@gmail.com",
      phone: "9988776655",
      address: "Pune",
      status: "Active",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    status: "Active",
  });

  const columns = [
    "Customer ID",
    "Name",
    "Email",
    "Phone",
    "Status",
    "Action",
  ];

  const handleSave = () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all required fields.");
      return;
    }

    if (isEditing) {
      const updated = [...customers];

      updated[editIndex] = {
        ...updated[editIndex],
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        status: form.status,
      };

      setCustomers(updated);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setCustomers([
        ...customers,
        {
          id: `C${String(customers.length + 1).padStart(3, "0")}`,
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          status: form.status,
        },
      ]);
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      status: "Active",
    });

    setOpen(false);
  };

  const handleEdit = (customer, index) => {
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      status: customer.status,
    });

    setEditIndex(index);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = (index) => {
    setCustomers(customers.filter((_, i) => i !== index));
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
        <h1>Customer Management</h1>

        <Button
          text="+ Add Customer"
          onClick={() => {
            setIsEditing(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              address: "",
              status: "Active",
            });
            setOpen(true);
          }}
        />
      </div>

      <Table
        columns={columns}
        data={customers.map((customer, index) => [
          customer.id,
          customer.name,
          customer.email,
          customer.phone,
          customer.status,

          <div key={index} style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => handleEdit(customer, index)}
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
          {isEditing ? "Edit Customer" : "Add Customer"}
        </h2>

        <label>Full Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <label>Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <label>Phone</label>
        <input
          type="text"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <label>Address</label>
        <input
          type="text"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <label>Status</label>

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <div style={{ marginTop: "20px" }}>
          <Button
            text={isEditing ? "Update Customer" : "Save Customer"}
            onClick={handleSave}
          />
        </div>
      </Modal>
    </Layout>
  );
}

export default Customers;