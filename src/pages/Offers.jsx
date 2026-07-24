import { useState } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import Table from "../components/Table";
import Modal from "../components/Modal";

function Offers() {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [offers, setOffers] = useState([
    {
      id: "OFF001",
      title: "Summer Offer",
      discount: "20%",
      code: "SUMMER20",
      status: "Active",
    },
    {
      id: "OFF002",
      title: "Weekend Offer",
      discount: "15%",
      code: "WEEK15",
      status: "Inactive",
    },
  ]);

  const [form, setForm] = useState({
    title: "",
    discount: "",
    code: "",
    status: "Active",
  });

  const columns = [
    "Offer ID",
    "Title",
    "Discount",
    "Coupon Code",
    "Status",
    "Action",
  ];

  const handleSave = () => {
    if (!form.title || !form.discount || !form.code) {
      alert("Please fill all fields.");
      return;
    }

    if (isEditing) {
      const updated = [...offers];

      updated[editIndex] = {
        ...updated[editIndex],
        title: form.title,
        discount: form.discount,
        code: form.code,
        status: form.status,
      };

      setOffers(updated);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setOffers([
        ...offers,
        {
          id: `OFF${String(offers.length + 1).padStart(3, "0")}`,
          title: form.title,
          discount: form.discount,
          code: form.code,
          status: form.status,
        },
      ]);
    }

    setForm({
      title: "",
      discount: "",
      code: "",
      status: "Active",
    });

    setOpen(false);
  };

  const handleEdit = (offer, index) => {
    setForm({
      title: offer.title,
      discount: offer.discount,
      code: offer.code,
      status: offer.status,
    });

    setEditIndex(index);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = (index) => {
    setOffers(offers.filter((_, i) => i !== index));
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
        <h1>Offers Management</h1>

        <Button
          text="+ Add Offer"
          onClick={() => {
            setIsEditing(false);
            setForm({
              title: "",
              discount: "",
              code: "",
              status: "Active",
            });
            setOpen(true);
          }}
        />
      </div>

      <Table
        columns={columns}
        data={offers.map((offer, index) => [
          offer.id,
          offer.title,
          offer.discount,
          offer.code,
          offer.status,

          <div
            key={index}
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => handleEdit(offer, index)}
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
          {isEditing ? "Edit Offer" : "Add Offer"}
        </h2>

        <label>Offer Title</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
          placeholder="Offer Title"
        />

        <label>Discount</label>
        <input
          type="text"
          value={form.discount}
          onChange={(e) =>
            setForm({
              ...form,
              discount: e.target.value,
            })
          }
          placeholder="20%"
        />

        <label>Coupon Code</label>
        <input
          type="text"
          value={form.code}
          onChange={(e) =>
            setForm({
              ...form,
              code: e.target.value,
            })
          }
          placeholder="SUMMER20"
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
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <div style={{ marginTop: "20px" }}>
          <Button
            text={isEditing ? "Update Offer" : "Save Offer"}
            onClick={handleSave}
          />
        </div>
      </Modal>
    </Layout>
  );
}

export default Offers;