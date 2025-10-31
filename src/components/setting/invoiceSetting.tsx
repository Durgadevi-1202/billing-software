import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Make sure you have Bootstrap Icons CSS in index.html:
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />

const InvoiceSettings: React.FC = () => {
  const navigate = useNavigate();

  // State variables for form fields
  const [prefix, setPrefix] = useState("INV -");
  const [dueDays, setDueDays] = useState("5");
  const [roundOff, setRoundOff] = useState(true);
  const [showDetails, setShowDetails] = useState(true);
  const [headerTerms, setHeaderTerms] = useState("");
  const [footerTerms, setFooterTerms] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const handleCancel = () => navigate(-1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!logoFile || !prefix || !dueDays || !headerTerms || !footerTerms) {
      alert("⚠️ Please fill all fields before saving!");
      return;
    }

    alert("✅ Changes saved successfully!");
  };

  const handleLogoUpload = () => {
    document.getElementById("logoUpload")?.click();
  };

  return (
    <div className="card flex-fill mb-0">
      <form onSubmit={handleSubmit}>
        <div className="card-header">
          <h4>Invoice Settings</h4>
        </div>

        <div className="card-body">
          {/* ===== Invoice Logo Upload ===== */}
          <ul className="logo-company list-unstyled">
            <li>
              <div className="row align-items-center">
                <div className="col-md-4">
                  <div className="logo-info mb-3">
                    <h6>Invoice Logo</h6>
                    <p>Upload your company logo to display on invoices</p>
                  </div>
                </div>

                <div className="col-md-6 text-center">
                  {/* Hidden File Input */}
                  <input
                    type="file"
                    id="logoUpload"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  />

                  {/* Orange Upload Button with Icon */}
                  <button
                    type="button"
                    className="btn text-white"
                    style={{
                      backgroundColor: "#FF7A00",
                      borderRadius: "8px",
                      padding: "10px 18px",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                    }}
                    onClick={handleLogoUpload}
                  >
                    <i className="bi bi-upload"></i> Upload Photo
                  </button>

                  {/* <div className="mt-2">
                    <small className="text-muted">
                      Recommended size: 450px × 450px. Max size 5MB.
                    </small>
                  </div> */}
                </div>

                {/* Image Preview */}
                <div className="col-md-2 text-center mt-3 mt-md-0">
                  {logoFile ? (
                    <img
                      src={URL.createObjectURL(logoFile)}
                      alt="Preview"
                      className="img-fluid rounded border"
                      style={{ maxWidth: "100px", height: "100px" }}
                    />
                  ) : (
                    <img
                      src="assets/img/logo-small.png"
                      alt="Logo"
                      className="img-fluid border rounded"
                      style={{ maxWidth: "100px", height: "100px" }}
                    />
                  )}
                </div>
              </div>
            </li>
          </ul>

          {/* ===== Other Fields ===== */}
          <div className="localization-info">
            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6>Invoice Prefix</h6>
                  <p>Add prefix to your invoice</p>
                </div>
              </div>
              <div className="col-sm-4">
                <input
                  type="text"
                  className="form-control"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                />
              </div>
            </div>

            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6>Invoice Due</h6>
                  <p>Select due date to display in Invoice</p>
                </div>
              </div>
              <div className="col-sm-4 d-flex align-items-center">
                <select
                  className="form-select"
                  value={dueDays}
                  onChange={(e) => setDueDays(e.target.value)}
                >
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                </select>
                <span className="ms-2">Days</span>
              </div>
            </div>

            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6>Invoice Round Off</h6>
                  <p>Value Roundoff in Invoice</p>
                </div>
              </div>
              <div className="col-sm-4 d-flex align-items-center">
                <div className="form-check form-switch me-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="roundOff"
                    checked={roundOff}
                    onChange={() => setRoundOff(!roundOff)}
                  />
                </div>
                <select className="form-select">
                  <option>Round Off Up</option>
                </select>
              </div>
            </div>

            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6>Show Company Details</h6>
                  <p>Show / Hide Company Details in Invoice</p>
                </div>
              </div>
              <div className="col-sm-4">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="showCompanyDetails"
                    checked={showDetails}
                    onChange={() => setShowDetails(!showDetails)}
                  />
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-sm-4">
                <h6>Invoice Header Terms</h6>
              </div>
              <div className="col-sm-8">
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Type your message"
                  value={headerTerms}
                  onChange={(e) => setHeaderTerms(e.target.value)}
                ></textarea>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-sm-4">
                <h6>Invoice Footer Terms</h6>
              </div>
              <div className="col-sm-8">
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Type your message"
                  value={footerTerms}
                  onChange={(e) => setFooterTerms(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>

          {/* ===== Buttons ===== */}
          <div className="d-flex align-items-center justify-content-end mt-4">
            <button
              type="submit"
              className="btn me-2"
              style={{
                backgroundColor: "#FF7A00",
                color: "#fff",
                border: "none",
              }}
            >
              Save 
            </button>
            <button
              type="button"
              className="btn"
              style={{
                backgroundColor: "#092C4C",
                color: "#fff",
                border: "none",
              }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default InvoiceSettings;
