import { useState } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";
import Modal from "../components/Modal";

function Gallery() {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [images, setImages] = useState([
    {
      id: 1,
      title: "Luxury Room",
      image: "https://picsum.photos/500/300?random=1",
    },
    {
      id: 2,
      title: "Swimming Pool",
      image: "https://picsum.photos/500/300?random=2",
    },
  ]);

  const [form, setForm] = useState({
    title: "",
    image: "",
  });

  const resetForm = () => {
    setForm({
      title: "",
      image: "",
    });
    setEditingId(null);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);

    setForm((prev) => ({
      ...prev,
      image: preview,
    }));
  };

  const handleSave = () => {
    if (!form.title || !form.image) {
      alert("Please enter title and choose image.");
      return;
    }

    if (editingId) {
      setImages((prev) =>
        prev.map((img) =>
          img.id === editingId
            ? {
                ...img,
                title: form.title,
                image: form.image,
              }
            : img
        )
      );
    } else {
      setImages((prev) => [
        ...prev,
        {
          id: Date.now(),
          title: form.title,
          image: form.image,
        },
      ]);
    }

    resetForm();
    setOpen(false);
  };

  const handleDelete = (id) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const handleEdit = (img) => {
    setEditingId(img.id);

    setForm({
      title: img.title,
      image: img.image,
    });

    setOpen(true);
  };

  return (
    <Layout>
              <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1>Gallery Management</h1>

        <Button
          text="+ Add Image"
          onClick={() => {
            resetForm();
            setOpen(true);
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
          gap: "20px",
        }}
      >
        {images.map((img) => (
          <div
            key={img.id}
            style={{
              background: "#1d1d1d",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid #333",
            }}
          >
            <img
              src={img.image}
              alt={img.title}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px" }}>
              <h3
                style={{
                  color: "#fff",
                  marginBottom: "15px",
                }}
              >
                {img.title}
              </h3>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => handleEdit(img)}
                  style={{
                    flex: 1,
                    background: "#d4af37",
                    color: "#111",
                    border: "none",
                    padding: "10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(img.id)}
                  style={{
                    flex: 1,
                    background: "#e74c3c",
                    color: "#fff",
                    border: "none",
                    padding: "10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={open}
        onClose={() => {
          resetForm();
          setOpen(false);
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          {editingId ? "Edit Image" : "Add Image"}
        </h2>

        <label>Image Title</label>

        <input
          type="text"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
          placeholder="Enter image title"
        />

        <label style={{ marginTop: "15px" }}>
          Upload Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
        />

        {form.image && (
          <img
            src={form.image}
            alt="Preview"
            style={{
              width: "100%",
              height: "220px",
              objectFit: "cover",
              marginTop: "20px",
              borderRadius: "10px",
            }}
          />
        )}

        <div style={{ marginTop: "20px" }}>
          <Button
            text={editingId ? "Update Image" : "Save Image"}
            onClick={handleSave}
          />
        </div>
      </Modal>
    </Layout>
  );
}

export default Gallery;