import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const EmailSettings: React.FC = () => {
  const [phpMailerEnabled, setPhpMailerEnabled] = useState(true);
  const [smtpEnabled, setSmtpEnabled] = useState(true);
  const [sendGridEnabled, setSendGridEnabled] = useState(true);

  const [phpForm, setPhpForm] = useState({
    email: "",
    password: "",
    name: "",
  });

  const [smtpForm, setSmtpForm] = useState({
    email: "",
    password: "",
    host: "",
    port: "",
  });

  const [testMail, setTestMail] = useState("");

  return (
    <div className="card flex-fill mb-0">
      {/* ===== Header ===== */}
      <div className="card-header d-flex align-items-center justify-content-between">
        <h4 className="fw-bold mb-0">Email Settings</h4>
        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#testMailModal"
        >
          <i className="bi bi-envelope-paper me-2"></i>Send Test Email
        </button>
      </div>

      {/* ===== Body ===== */}
      <div className="card-body pb-0">
        <div className="row">
          {/* ===== PHP Mailer ===== */}
          <div className="col-xxl-4 col-xl-6 col-lg-12 col-md-6 d-flex">
            <div className="card w-100">
              <div className="card-body">
                <div className="flex-column align-items-start">
                  <div className="d-flex align-items-center justify-content-between w-100 mb-3">
                    <h5>PHP Mailer</h5>
                    <span className="badge bg-outline-success text-success border border-success">
                      Connected
                    </span>
                  </div>
                  <p className="mb-3">
                    Used to send emails safely and easily via PHP code from a web server.
                  </p>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <button
                      className="btn btn-outline-secondary"
                      data-bs-toggle="modal"
                      data-bs-target="#phpMailModal"
                    >
                      <i className="bi bi-gear me-2"></i>View Integration
                    </button>
                  </div>
                  <div className="form-check form-switch ms-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="phpMailerToggle"
                      checked={phpMailerEnabled}
                      onChange={() => setPhpMailerEnabled(!phpMailerEnabled)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== SMTP ===== */}
          <div className="col-xxl-4 col-xl-6 col-lg-12 col-md-6 d-flex">
            <div className="card w-100">
              <div className="card-body">
                <div className="flex-column align-items-start">
                  <div className="d-flex align-items-center justify-content-between w-100 mb-3">
                    <h5>SMTP</h5>
                    <span className="badge bg-outline-success text-success border border-success">
                      Connected
                    </span>
                  </div>
                  <p className="mb-3">
                    SMTP is used to send, relay or forward messages from a mail client.
                  </p>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <button
                      className="btn btn-outline-secondary"
                      data-bs-toggle="modal"
                      data-bs-target="#smtpModal"
                    >
                      <i className="bi bi-gear me-2"></i>View Integration
                    </button>
                  </div>
                  <div className="form-check form-switch ms-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="smtpToggle"
                      checked={smtpEnabled}
                      onChange={() => setSmtpEnabled(!smtpEnabled)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== SendGrid ===== */}
          <div className="col-xxl-4 col-xl-6 col-lg-12 col-md-6 d-flex">
            <div className="card w-100">
              <div className="card-body">
                <div className="flex-column align-items-start">
                  <div className="d-flex align-items-center justify-content-between w-100 mb-3">
                    <h5>SendGrid</h5>
                    <span className="badge bg-outline-success text-success border border-success">
                      Connected
                    </span>
                  </div>
                  <p className="mb-3">
                    Cloud-based email marketing tool that assists marketers and developers.
                  </p>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <button
                      className="btn btn-outline-secondary"
                      data-bs-toggle="modal"
                      data-bs-target="#testMailModal"
                    >
                      <i className="bi bi-gear me-2"></i>Connect
                    </button>
                  </div>
                  <div className="form-check form-switch ms-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="sendGridToggle"
                      checked={sendGridEnabled}
                      onChange={() => setSendGridEnabled(!sendGridEnabled)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== PHP Mailer Modal ===== */}
      <div className="modal fade" id="phpMailModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">PHP Mailer</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">From Email Address *</label>
                <input
                  type="email"
                  className="form-control"
                  value={phpForm.email}
                  onChange={(e) => setPhpForm({ ...phpForm, email: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email Password *</label>
                <input
                  type="password"
                  className="form-control"
                  value={phpForm.password}
                  onChange={(e) => setPhpForm({ ...phpForm, password: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">From Email Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={phpForm.name}
                  onChange={(e) => setPhpForm({ ...phpForm, name: e.target.value })}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button className="btn btn-warning text-white" data-bs-dismiss="modal">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== SMTP Modal ===== */}
      <div className="modal fade" id="smtpModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">SMTP</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">From Email Address *</label>
                <input
                  type="email"
                  className="form-control"
                  value={smtpForm.email}
                  onChange={(e) => setSmtpForm({ ...smtpForm, email: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email Password *</label>
                <input
                  type="password"
                  className="form-control"
                  value={smtpForm.password}
                  onChange={(e) => setSmtpForm({ ...smtpForm, password: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email Host *</label>
                <input
                  type="text"
                  className="form-control"
                  value={smtpForm.host}
                  onChange={(e) => setSmtpForm({ ...smtpForm, host: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Port *</label>
                <input
                  type="text"
                  className="form-control"
                  value={smtpForm.port}
                  onChange={(e) => setSmtpForm({ ...smtpForm, port: e.target.value })}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button className="btn btn-warning text-white" data-bs-dismiss="modal">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Test Mail Modal ===== */}
      <div className="modal fade" id="testMailModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Test Mail</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Enter Email Address *</label>
                <input
                  type="email"
                  className="form-control"
                  value={testMail}
                  onChange={(e) => setTestMail(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button className="btn btn-warning text-white" data-bs-dismiss="modal">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailSettings;
