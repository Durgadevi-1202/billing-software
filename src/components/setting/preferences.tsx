import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

interface PreferenceItem {
  id: string;
  label: string;
  checked: boolean;
}

const Preference: React.FC = () => {
  const navigate = useNavigate();

  const [preferences, setPreferences] = useState<PreferenceItem[]>([
    { id: "user1", label: "Maintenance Mode", checked: true },
    { id: "user2", label: "Coupon", checked: true },
    { id: "user3", label: "Offers", checked: true },
    { id: "user4", label: "MultiLanguage", checked: true },
    { id: "user5", label: "Multicurrency", checked: true },
    { id: "user6", label: "SMS", checked: true },
    { id: "user7", label: "Stores", checked: true },
    { id: "user8", label: "Warehouses", checked: true },
    { id: "user9", label: "Barcode", checked: true },
    { id: "user10", label: "QR Code", checked: true },
    { id: "user11", label: "HRMS", checked: true },
  ]);

  const handleToggle = (id: string) => {
    setPreferences((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleSave = () => {
    console.log("Saved Preferences:", preferences);
    alert("Preferences saved successfully!");
  };

  const handleCancel = () => {
    navigate(-1); // ✅ Go back to the previous page
  };

  return (
    <div
      className="card flex-fill mb-0"
      style={{
        background: "#fff",
        border: "1px solid #e0e0e0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        borderRadius: "10px",
      }}
    >
      <div className="card-header bg-white border-bottom">
        <h4 className="fs-18 fw-bold m-0">Preference</h4>
      </div>

      <div className="card-body">
        <div className="row">
          {preferences.map((item) => (
            <div
              key={item.id}
              className="col-xl-4 col-lg-6 col-md-4 col-sm-6 mb-3"
            >
              <div
                className="card h-100 shadow-sm"
                style={{
                  borderRadius: "10px",
                  border: "1px solid #eee",
                  backgroundColor: "#fff",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                }}
              >
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h5 className="fw-medium mb-0">{item.label}</h5>
                    <label
                      style={{
                        position: "relative",
                        display: "inline-block",
                        width: "48px",
                        height: "26px",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => handleToggle(item.id)}
                        style={{ display: "none" }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          cursor: "pointer",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          backgroundColor: item.checked ? "#4CAF50" : "#ccc",
                          transition: ".4s",
                          borderRadius: "26px",
                        }}
                      ></span>
                      <span
                        style={{
                          position: "absolute",
                          height: "20px",
                          width: "20px",
                          left: item.checked ? "26px" : "4px",
                          bottom: "3px",
                          backgroundColor: "white",
                          transition: ".4s",
                          borderRadius: "50%",
                        }}
                      ></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Buttons: Save Changes first, Cancel next */}
        <div className="text-end settings-bottom-btn mt-3">
          <button
            type="button"
            className="btn btn-orange me-2"
            onClick={handleSave}
          >
            Save 
          </button>
          <button type="button" className="btn btn-secondary" style={{
                  backgroundColor: "#092C4C",
                  color: "white",
                  fontWeight: "500",
                }} onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>

      {/* ✅ Orange Save button styling */}
      <style>{`
        .btn-orange {
          background-color: #ff7f00;
          border-color: #ff7f00;
          color: #fff;
        }
        .btn-orange:hover {
          background-color: #e66a00;
          border-color: #e66a00;
        }
      `}</style>
    </div>
  );
};

export default Preference;
