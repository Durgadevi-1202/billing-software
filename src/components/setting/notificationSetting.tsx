import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const NotificationSetting: React.FC = () => {
  // master toggles
  const [pushEnabled, setPushEnabled] = useState(true);
  const [desktopEnabled, setDesktopEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);

  // table notification toggles
  const [notifications, setNotifications] = useState(Array(24).fill(true));

  const toggleNotification = (index: number) => {
    const updated = [...notifications];
    updated[index] = !updated[index];
    setNotifications(updated);
  };

  // ✅ Inline CSS for toggle switches
  const toggleStyles = `
    .check {
      position: absolute;
      opacity: 0;
      cursor: pointer;
    }
    .checktoggle {
      position: relative;
      display: inline-block;
      width: 50px;
      height: 24px;
      background-color: #ddd;
      border-radius: 30px;
      transition: 0.3s;
    }
    .checktoggle::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      transition: 0.3s;
    }
    .check:checked + .checktoggle {
      background-color: #fa8c16;
    }
    .check:checked + .checktoggle::after {
      transform: translateX(26px);
    }
    .status-toggle {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;

  return (
    <>
      {/* 🔹 Inject inline toggle styles */}
      <style>{toggleStyles}</style>

      <div
        className="card shadow-sm"
        style={{
          width: "95%", // increase full width of card
          margin: "20px auto",
          borderRadius: "10px",
          border: "1px solid #eee",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div
          className="card-header bg-light"
          style={{ borderBottom: "1px solid #ddd", padding: "15px 25px" }}
        >
          <h4 className="fs-5 fw-bold mb-0">Notification Settings</h4>
        </div>

        <div
          className="card-body"
          style={{
            padding: "25px 30px",
            overflowX: "auto", // avoid scrollbars
          }}
        >
          {/* 🔘 Top Toggles */}
          <div style={{ maxWidth: "800px" }}>
            {[
              { label: "Mobile Push Notifications", state: pushEnabled, setter: setPushEnabled },
              { label: "Desktop Notifications", state: desktopEnabled, setter: setDesktopEnabled },
              { label: "Email Notifications", state: emailEnabled, setter: setEmailEnabled },
              { label: "SMS Notifications", state: smsEnabled, setter: setSmsEnabled },
            ].map((item, i) => (
              <div
                key={i}
                className="d-flex align-items-center justify-content-between mb-3"
                style={{ width: "100%" }}
              >
                <h6 className="fw-medium mb-0">{item.label}</h6>
                <div className="status-toggle">
                  <input
                    type="checkbox"
                    id={`top-${i}`}
                    className="check"
                    checked={item.state}
                    onChange={() => item.setter(!item.state)}
                  />
                  <label htmlFor={`top-${i}`} className="checktoggle"></label>
                </div>
              </div>
            ))}
          </div>

          {/* 🔹 Notification Table */}
          <div className="table-responsive mt-4">
            <table
              className="table table-bordered align-middle"
              style={{ minWidth: "800px" }} // wider table layout
            >
              <thead className="table-light">
                <tr>
                  <th style={{ width: "40%" }}>General Notification</th>
                  <th style={{ width: "20%" }}>Push</th>
                  <th style={{ width: "20%" }}>SMS</th>
                  <th style={{ width: "20%" }}>Email</th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Payment",
                  "Transaction",
                  "Email Verification",
                  "OTP",
                  "Activity",
                  "Account",
                  "Subscription Expired",
                  "Renewal Reminder",
                ].map((item, rowIndex) => {
                  const base = rowIndex * 3;
                  const rowClass =
                    item === "Subscription Expired"
                      ? "table-warning"
                      : item === "Renewal Reminder"
                      ? "table-info"
                      : "";

                  return (
                    <tr key={item} className={rowClass}>
                      <td className="fw-semibold">{item}</td>
                      {[0, 1, 2].map((col) => (
                        <td key={col} className="text-center">
                          <div className="status-toggle">
                            <input
                              type="checkbox"
                              id={`n${base + col}`}
                              className="check"
                              checked={notifications[base + col]}
                              onChange={() => toggleNotification(base + col)}
                            />
                            <label htmlFor={`n${base + col}`} className="checktoggle"></label>
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationSetting;
