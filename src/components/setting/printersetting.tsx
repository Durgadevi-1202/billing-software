import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

declare global {
  interface Window {
    bootstrap: any;
  }
}

interface Printer {
  name: string;
  connectionType: string;
  ipAddress: string;
  port: string | number;
}

const PrinterSetting: React.FC = () => {
  const [printerType, setPrinterType] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [printers, setPrinters] = useState<Printer[]>([
    { name: "HP Normal", connectionType: "Network", ipAddress: "192.168.1.10", port: 9100 },
  ]);

  const [newPrinter, setNewPrinter] = useState<Printer>({
    name: "",
    connectionType: "",
    ipAddress: "",
    port: "",
  });

  const handlePrinterType = (type: string) => {
    setPrinterType(type);
    setSelectedSize("");
  };

  const handleSizeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSize(event.target.value);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = event.target;
    setNewPrinter((prev) => ({ ...prev, [id]: value }));
  };

  const handleAddPrinter = () => {
    if (!newPrinter.name || !newPrinter.connectionType || !newPrinter.ipAddress || !newPrinter.port) {
      alert("⚠️ Please fill in all required fields!");
      return;
    }

    setPrinters([...printers, newPrinter]);
    setNewPrinter({ name: "", connectionType: "", ipAddress: "", port: "" });

    const modalEl = document.getElementById("add-printer");
    if (modalEl) {
      const modal = window.bootstrap.Modal.getInstance(modalEl);
      modal?.hide();
    }
  };

  return (
    <div className="card flex-fill mb-0">
      {/* Header */}
      <div className="card-header d-flex align-items-center justify-content-between flex-wrap">
        <h4 className="mb-0">Printer Settings</h4>
        <button
          type="button"
          className="btn text-white fw-semibold"
          style={{ backgroundColor: "#FF6600" }}
          data-bs-toggle="modal"
          data-bs-target="#add-printer"
        >
          <i className="bi bi-plus-circle me-1"></i>Add New Printer
        </button>
      </div>

      {/* Body */}
      <div className="card-body row">
        {/* Left Section */}
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          {/* Printer Type Buttons */}
          <div className="mb-3 d-flex flex-wrap gap-2">
            <button
              className={`btn border-0 text-white fw-semibold ${
                printerType === "thermal" ? "active-printer" : ""
              }`}
              style={{
                backgroundColor: "#FF6600",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "black")}
              onMouseOut={(e) => (e.currentTarget.style.color = "white")}
              onClick={() => handlePrinterType("thermal")}
            >
              Thermal Printer
            </button>

            <button
              className={`btn border-0 text-white fw-semibold ${
                printerType === "normal" ? "active-printer" : ""
              }`}
              style={{
                backgroundColor: "#FF6600",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "black")}
              onMouseOut={(e) => (e.currentTarget.style.color = "white")}
              onClick={() => handlePrinterType("normal")}
            >
              Normal Printer
            </button>
          </div>

          {/* Size Dropdown for Thermal Printer */}
          {printerType === "thermal" && (
            <div className="mb-3">
              <label htmlFor="size" className="form-label fw-semibold">
                Select Printer Size
              </label>
              <select
                id="size"
                className="form-select"
                value={selectedSize}
                onChange={handleSizeChange}
              >
                <option value="">-- Select Size --</option>
                <option value="2inch">2 Inch</option>
                <option value="3inch">3 Inch</option>
              </select>
            </div>
          )}

          {/* Printer Table */}
          {printerType && (
            <div className="table-responsive">
              <table className="table table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Printer Name</th>
                    <th>Connection Type</th>
                    <th>IP Address</th>
                    <th>Port</th>
                  </tr>
                </thead>
                <tbody>
                  {printers.map((printer, index) => (
                    <tr key={index}>
                      <td>{printer.name}</td>
                      <td>{printer.connectionType}</td>
                      <td>{printer.ipAddress}</td>
                      <td>{printer.port}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Section - Invoice Preview */}
        <div className="col-12 col-md-6">
          <h5 className="mb-3 text-center text-md-start">Invoice Preview</h5>
          <div
            id="invoicePreview"
            className="border rounded p-3 bg-white d-flex justify-content-center align-items-center"
            style={{ minHeight: "400px", maxHeight: "500px", overflowY: "auto" }}
          >
            {!printerType && (
              <p className="text-muted text-center">
                Please select a printer type to view the preview
              </p>
            )}

            {printerType === "normal" && (
              <div style={{ width: "400px", fontSize: "13px" }}>
                <h5 className="text-center mb-2">TAX INVOICE</h5>
                <p>
                  <strong>Company:</strong> A2A RETAIL STORE<br />
                  <strong>Phone No:</strong> 8056079468<br />
                  <strong>Invoice No:</strong> RT/24/272<br />
                  <strong>Bill To:</strong> Cash Sale
                </p>
                <hr />
                <table className="table table-sm mb-0">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Rate</th>
                      <th>MRP</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Cleanic Bleach</td>
                      <td>₹168.64</td>
                      <td>₹199</td>
                      <td>₹189.05</td>
                    </tr>
                    <tr>
                      <td>AP Honey 500g</td>
                      <td>₹211.86</td>
                      <td>₹265</td>
                      <td>₹500</td>
                    </tr>
                  </tbody>
                </table>
                <hr />
                <p className="text-center small mb-0">
                  Thank you for shopping with us!
                </p>
              </div>
            )}

            {/* Thermal Printer Preview */}
            {printerType === "thermal" && (
              <>
                {!selectedSize && (
                  <p className="text-muted text-center">
                    Please select a printer size to view the preview
                  </p>
                )}

                {selectedSize === "2inch" && (
                  <div style={{ width: "250px", fontSize: "12px" }}>
                    <h6 className="text-center mb-2">TAX INVOICE (2 inch)</h6>
                    <p>
                      <strong>Phone:</strong> 8056079468<br />
                      <strong>Invoice:</strong> RT/24/272<br />
                      <strong>Bill To:</strong> Cash Sale
                    </p>
                    <hr />
                    <table className="table table-sm mb-0">
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>MRP</th>
                          <th>Amt</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Cleanic Bleach</td>
                          <td>₹199</td>
                          <td>₹189.05</td>
                        </tr>
                        <tr>
                          <td>AP Honey 500g</td>
                          <td>₹265</td>
                          <td>₹500</td>
                        </tr>
                      </tbody>
                    </table>
                    <hr />
                    <p className="text-center small mb-0">
                      Thank you for your purchase!
                    </p>
                  </div>
                )}

                {selectedSize === "3inch" && (
                  <div style={{ width: "350px", fontSize: "13px" }}>
                    <h6 className="text-center mb-2">TAX INVOICE (3 inch)</h6>
                    <p>
                      <strong>Phone:</strong> 8056079468<br />
                      <strong>Invoice:</strong> RT/24/272<br />
                      <strong>Bill To:</strong> Cash Sale
                    </p>
                    <hr />
                    <table className="table table-sm mb-0">
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>Rate</th>
                          <th>MRP</th>
                          <th>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Cleanic Bleach</td>
                          <td>₹168.64</td>
                          <td>₹199</td>
                          <td>₹189.05</td>
                        </tr>
                        <tr>
                          <td>AP Honey 500g</td>
                          <td>₹211.86</td>
                          <td>₹265</td>
                          <td>₹500</td>
                        </tr>
                      </tbody>
                    </table>
                    <hr />
                    <p className="text-center small mb-0">
                      Thank you for your purchase!
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Modal - Add New Printer */}
      <div
        className="modal fade"
        id="add-printer"
        tabIndex={-1}
        aria-labelledby="addPrinterLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addPrinterLabel">
                Add New Printer
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Printer Name *
                </label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Enter printer name"
                  value={newPrinter.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="connectionType" className="form-label">
                  Connection Type *
                </label>
                <select
                  id="connectionType"
                  className="form-select"
                  value={newPrinter.connectionType}
                  onChange={handleInputChange}
                >
                  <option value="">Select</option>
                  <option value="USB">USB</option>
                  <option value="Network">Network</option>
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="ipAddress" className="form-label">
                  IP Address *
                </label>
                <input
                  type="text"
                  id="ipAddress"
                  className="form-control"
                  placeholder="192.168.1.10"
                  value={newPrinter.ipAddress}
                  onChange={handleInputChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="port" className="form-label">
                  Port *
                </label>
                <input
                  type="number"
                  id="port"
                  className="form-control"
                  placeholder="9100"
                  value={newPrinter.port}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                style={{ backgroundColor: "#092C4C" }}
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                className="btn text-white fw-semibold"
                style={{ backgroundColor: "#FF6600" }}
                onClick={handleAddPrinter}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrinterSetting;
