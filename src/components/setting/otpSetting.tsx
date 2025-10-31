import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const OTPSettings: React.FC = () => {
  const navigate = useNavigate();

  const [otpType, setOtpType] = useState<string>("SMS");
  const [otpDigit, setOtpDigit] = useState<string>("4");
  const [otpExpire, setOtpExpire] = useState<string>("5 Mins");
  const [showPopup, setShowPopup] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPopup(true); // ✅ Show popup after save
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="card flex-fill mb-0 shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="card-header">
          <h4 className="mb-0 fw-bold">OTP</h4>
        </div>

        <div className="card-body">
          <div className="localization-info">
            {/* OTP Type */}
            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6 className="mb-1">OTP Type</h6>
                  <p className="text-muted small mb-0">
                    You can configure the type
                  </p>
                </div>
              </div>
              <div className="col-sm-4">
                <select
                  className="form-select"
                  value={otpType}
                  onChange={(e) => setOtpType(e.target.value)}
                >
                  <option value="SMS">SMS</option>
                  <option value="Email">Email</option>
                </select>
              </div>
            </div>

            {/* OTP Digit Limit */}
            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6 className="mb-1">OTP Digit Limit</h6>
                  <p className="text-muted small mb-0">
                    Select size of the format
                  </p>
                </div>
              </div>
              <div className="col-sm-4">
                <select
                  className="form-select"
                  value={otpDigit}
                  onChange={(e) => setOtpDigit(e.target.value)}
                >
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>
            </div>

            {/* OTP Expire Time */}
            <div className="row align-items-center mb-3">
              <div className="col-sm-4">
                <div className="setting-info">
                  <h6 className="mb-1">OTP Expire Time</h6>
                  <p className="text-muted small mb-0">
                    Select expire time of OTP
                  </p>
                </div>
              </div>
              <div className="col-sm-4">
                <select
                  className="form-select"
                  value={otpExpire}
                  onChange={(e) => setOtpExpire(e.target.value)}
                >
                  <option value="5 Mins">5 Mins</option>
                  <option value="10 Mins">10 Mins</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex align-items-center justify-content-end mt-4">
            <button
              type="submit"
              className="btn text-white me-2"
              style={{
                backgroundColor: "#FF6600",
                fontWeight: 500,
              }}
            >
              Save Changes
            </button>
            <button
              type="button"
              className="btn text-white"
              style={{
                backgroundColor: "#092C4C",
                fontWeight: 500,
              }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>

      {/* ✅ Popup Modal */}
      {showPopup && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.4)" }}
          tabIndex={-1}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">OTP Settings Saved</h5>
                <button type="button" className="btn-close" onClick={closePopup}></button>
              </div>
              <div className="modal-body">
                <p><strong>OTP Type:</strong> {otpType}</p>
                <p><strong>Digit Limit:</strong> {otpDigit}</p>
                <p><strong>Expire Time:</strong> {otpExpire}</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn text-white"
                  style={{ backgroundColor: "#FF6600" }}
                  onClick={closePopup}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OTPSettings;
