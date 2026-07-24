import { useState } from "react";
import Layout from "../components/Layout";
import Button from "../components/Button";

function CMS() {
  const [cmsData, setCmsData] = useState({
    hotelName: "Nayak Beach Hotel",
    about:
      "Welcome to Nayak Beach Hotel. Experience luxury, comfort, and world-class hospitality.",
    address: "Goa, India",
    phone: "+91 9876543210",
    email: "info@nayakhotel.com",
    privacy:
      "Your personal information is secure and will never be shared with third parties.",
    terms:
      "Guests must follow hotel policies during their stay.",
  });

  const handleChange = (e) => {
    setCmsData({
      ...cmsData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("CMS Content Updated Successfully!");
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    borderRadius: "8px",
    border: "1px solid #444",
    background: "#1b1b1b",
    color: "#fff",
    fontSize: "15px",
    boxSizing: "border-box",
    outline: "none",
  };

  const labelStyle = {
    color: "#d4af37",
    fontWeight: "600",
    fontSize: "15px",
    marginBottom: "5px",
    display: "block",
  };

  return (
    <Layout>
      <h1
        style={{
          color: "#fff",
          marginBottom: "30px",
        }}
      >
        CMS Management
      </h1>

      <div
        style={{
          background: "#181818",
          padding: "30px",
          borderRadius: "12px",
          border: "1px solid #333",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
            gap: "20px",
          }}
        >
          <div>
            <label style={labelStyle}>Hotel Name</label>
            <input
              style={inputStyle}
              type="text"
              name="hotelName"
              value={cmsData.hotelName}
              onChange={handleChange}
            />
          </div>

          <div>
            <label style={labelStyle}>Address</label>
            <input
              style={inputStyle}
              type="text"
              name="address"
              value={cmsData.address}
              onChange={handleChange}
            />
          </div>

          <div>
            <label style={labelStyle}>Phone</label>
            <input
              style={inputStyle}
              type="text"
              name="phone"
              value={cmsData.phone}
              onChange={handleChange}
            />
          </div>

          <div>
            <label style={labelStyle}>Email</label>
            <input
              style={inputStyle}
              type="email"
              name="email"
              value={cmsData.email}
              onChange={handleChange}
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>About Us</label>
            <textarea
              style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
              name="about"
              value={cmsData.about}
              onChange={handleChange}
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>Privacy Policy</label>
            <textarea
              style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
              name="privacy"
              value={cmsData.privacy}
              onChange={handleChange}
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>Terms & Conditions</label>
            <textarea
              style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
              name="terms"
              value={cmsData.terms}
              onChange={handleChange}
            />
          </div>
        </div>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            text="Save Changes"
            onClick={handleSave}
          />
        </div>
      </div>
    </Layout>
  );
}

export default CMS;