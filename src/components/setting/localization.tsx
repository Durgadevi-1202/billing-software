import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const Localization: React.FC = () => {
  const navigate = useNavigate();

  const [language, setLanguage] = useState("English");
  const [timezone, setTimezone] = useState("(UTC+05:30) India Standard Time");
  const [month, setMonth] = useState("January");
  const [timeFormat, setTimeFormat] = useState("12 Hours");
  const [financialYear, setFinancialYear] = useState("");
  const [startingMonth, setStartingMonth] = useState("");
  const [currency, setCurrency] = useState("India (INR)");
  const [currencySymbol, setCurrencySymbol] = useState("₹");
  const [currencyPosition, setCurrencyPosition] = useState("₹100");
  const [allowedFiles, setAllowedFiles] = useState<FileList | null>(null);
  const [maxFileSize, setMaxFileSize] = useState("5000");
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState<"success" | "error">("success");
  const [showPopup, setShowPopup] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAllowedFiles(e.target.files);
  };

  const validateForm = () => {
    if (!financialYear.trim() || !startingMonth.trim()) {
      setPopupMessage("Please fill all required fields.");
      setPopupType("error");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2500);
      return false;
    }
    return true;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setPopupMessage("Details saved successfully!");
      setPopupType("success");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2500);
    }, 1500);
  };

  return (
    <div
      className="card flex-fill mb-0 shadow-sm"
      style={{
        background: "#fff",
        border: "1px solid #e5e5e5",
        borderRadius: "10px",
      }}
    >
      <div className="card-header bg-light border-bottom">
        <h4 className="fs-18 fw-bold mb-0 text-dark">Localization Settings</h4>
      </div>

      <div className="card-body p-4">
        <form onSubmit={handleSave}>
          {/* --- Basic Information --- */}
          <div className="mb-4 border-bottom pb-3">
            <h6 className="fs-16 fw-bold mb-3 text-secondary">
              <i className="ti ti-list me-2 text-primary"></i> Basic Information
            </h6>

            {/* Language */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Language</label>
                <p className="text-muted small mb-0">Select website language</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>Hindi</option>
                  <option>Tamil</option>
                </select>
              </div>
            </div>

            {/* Timezone */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Timezone</label>
                <p className="text-muted small mb-0">Select your timezone</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                >
                  <option>(UTC+05:30) India Standard Time</option>
                  <option>(UTC+00:00) Greenwich Mean Time</option>
                </select>
              </div>
            </div>

            {/* Month */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Month</label>
                <p className="text-muted small mb-0">Select month to display</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                >
                  {[
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                  ].map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Time Format */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Time Format</label>
                <p className="text-muted small mb-0">Select display format</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={timeFormat}
                  onChange={(e) => setTimeFormat(e.target.value)}
                >
                  <option>12 Hours</option>
                  <option>24 Hours</option>
                </select>
              </div>
            </div>

            {/* Financial Year */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1 ">
                  Financial Year *
                </label>
                <p className="text-muted small mb-0">
                  Enter financial year manually (e.g., 2025-2026)
                </p>
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 2025-2026"
                  value={financialYear}
                  onChange={(e) => setFinancialYear(e.target.value)}
                />
              </div>
            </div>

            {/* Starting Month */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1 ">
                  Starting Month *
                </label>
                <p className="text-muted small mb-0">
                  Enter the starting month manually
                </p>
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. April"
                  value={startingMonth}
                  onChange={(e) => setStartingMonth(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* --- Currency Settings --- */}
          <div className="mb-4 border-bottom pb-3">
            <h6 className="fs-16 fw-bold mb-3 text-secondary">
              <i className="ti ti-credit-card me-2 text-primary"></i> Currency
              Settings
            </h6>

            {/* Currency */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Currency</label>
                <p className="text-muted small mb-0">Select website currency</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option>India (INR)</option>
                  <option>USA (USD)</option>
                  <option>Europe (EUR)</option>
                </select>
              </div>
            </div>

            {/* Currency Symbol */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Currency Symbol</label>
                <p className="text-muted small mb-0">Select symbol</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                >
                  <option>₹</option>
                  <option>$</option>
                  <option>€</option>
                  <option>£</option>
                </select>
              </div>
            </div>

            {/* Currency Position */}
            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Currency Position</label>
                <p className="text-muted small mb-0">Choose display style</p>
              </div>
              <div className="col-md-6">
                <select
                  className="form-select"
                  value={currencyPosition}
                  onChange={(e) => setCurrencyPosition(e.target.value)}
                >
                  <option>₹100</option>
                  <option>100₹</option>
                </select>
              </div>
            </div>
          </div>

          {/* --- File Settings --- */}
          <div>
            <h6 className="fs-16 fw-bold mb-3 text-secondary">
              <i className="ti ti-file me-2 text-primary"></i> File Settings
            </h6>

            <div className="row align-items-center mb-3">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Allowed Files</label>
                <p className="text-muted small mb-0">
                  Upload only image or PDF files
                </p>
              </div>
              <div className="col-md-6">
                <input
                  type="file"
                  className="form-control"
                  accept="image/*,application/pdf"
                  multiple
                  onChange={handleFileChange}
                />
                {allowedFiles && allowedFiles.length > 0 && (
                  <div className="mt-2">
                    <small className="text-muted d-block">
                      {allowedFiles.length} file(s) selected:
                    </small>
                    <ul className="small text-muted mb-0">
                      {Array.from(allowedFiles).map((file, index) => (
                        <li key={index}>{file.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="row align-items-center">
              <div className="col-md-6">
                <label className="fw-medium mb-1">Max File Size</label>
                <p className="text-muted small mb-0">File size limit (in MB)</p>
              </div>
              <div className="col-md-6 d-flex align-items-center">
                <input
                  type="number"
                  className="form-control w-50"
                  value={maxFileSize}
                  onChange={(e) => setMaxFileSize(e.target.value)}
                />
                <span className="ms-2 text-muted">MB</span>
              </div>
            </div>
          </div>

          {/* ✅ Sticky Footer Buttons */}
          <div
            className="border-top d-flex justify-content-end gap-3 p-3 mt-4 rounded-bottom"
          >
            <button
              type="submit"
              className="btn btn-primary px-4"
              style={{
                backgroundColor: "#FF6600",
                color: "white",
                fontWeight: "500",
              }}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              className="btn btn-secondary px-4"
              style={{
                backgroundColor: "#092C4C",
                color: "white",
                fontWeight: "500",
              }}
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Popup Messages */}
      {showPopup && (
        <div
          className="position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 2000 }}
        >
          <div
            className={`toast show align-items-center text-bg-${
              popupType === "success" ? "success" : "danger"
            } border-0`}
          >
            <div className="d-flex">
              <div className="toast-body">{popupMessage}</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() => setShowPopup(false)}
              ></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Localization;
