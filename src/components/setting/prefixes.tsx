import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Define prefix keys
type PrefixKeys =
  | "product"
  | "supplier"
  | "purchase"
  | "purchaseReturn"
  | "sales"
  | "salesReturn"
  | "customer"
  | "expense"
  | "stockTransfer"
  | "stockAdjustment"
  | "salesOrder"
  | "posInvoice"
  | "estimation"
  | "transaction"
  | "employee"
  | "invoice"
  | "quotation"
  | "billing"
  | "payment"
  | "refund"
  | "subscription"
  | "renewal"
  | "notification";

type PrefixState = Record<PrefixKeys, string>;

const Prefixes: React.FC = () => {
  const navigate = useNavigate();

  // ✅ Default prefix values
  const [prefixes, setPrefixes] = useState<PrefixState>({
    product: "SKU -",
    supplier: "SUP -",
    purchase: "PU -",
    purchaseReturn: "PR -",
    sales: "SA -",
    salesReturn: "SR -",
    customer: "CT -",
    expense: "EX -",
    stockTransfer: "ST -",
    stockAdjustment: "SA -",
    salesOrder: "SO -",
    posInvoice: "PINV -",
    estimation: "EST -",
    transaction: "TRN -",
    employee: "EMP -",
    invoice: "INV -",
    quotation: "QT -",
    billing: "BIL -",
    payment: "PAY -",
    refund: "REF -",
    subscription: "SUB -",
    renewal: "REN -",
    notification: "NOT -",
  });

  const [enabledKeys, setEnabledKeys] = useState<PrefixKeys[]>([]);
  const [updatedPrefixes, setUpdatedPrefixes] = useState<PrefixState | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Handle checkbox toggle
  const handleCheckboxChange = (key: PrefixKeys) => {
    setEnabledKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  // ✅ Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, key: PrefixKeys) => {
    setPrefixes({ ...prefixes, [key]: e.target.value });
  };

  // ✅ Save selected prefixes
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (enabledKeys.length === 0) {
      alert("Please select at least one prefix to save!");
      return;
    }

    const updated = Object.keys(prefixes).reduce((acc, key) => {
      const typedKey = key as PrefixKeys;
      if (enabledKeys.includes(typedKey)) {
        acc[typedKey] = prefixes[typedKey];
      }
      return acc;
    }, {} as PrefixState);

    setUpdatedPrefixes(updated);
    setShowPopup(true);
  };

  // ✅ Cancel button
  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="card flex-fill mb-0 shadow-sm">
      <div className="card-header bg-light border-bottom">
        <h4 className="fs-18 fw-bold text-dark mb-0">Prefixes</h4>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            {Object.entries(prefixes).map(([key, value]) => {
              const typedKey = key as PrefixKeys;
              return (
                <div key={key} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                  <div className="mb-3">
                    <div className="d-flex align-items-center justify-content-between">
                      <label className="form-label text-capitalize mb-1">
                        {key.replace(/([A-Z])/g, " $1")}
                      </label>
                      <input
                        type="checkbox"
                        checked={enabledKeys.includes(typedKey)}
                        onChange={() => handleCheckboxChange(typedKey)}
                      />
                    </div>
                    <input
                      type="text"
                      className="form-control"
                      value={enabledKeys.includes(typedKey) ? value : ""}
                      onChange={(e) => handleChange(e, typedKey)}
                      disabled={!enabledKeys.includes(typedKey)}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* ✅ Buttons */}
          <div className="text-end settings-bottom-btn mt-3">
            <button
              type="submit"
              className="btn me-2"

              style={{ minWidth: "120px",
                
                  backgroundColor: "#FF6600",
                  color: "white",
                  fontWeight: "500",
                opacity: enabledKeys.length === 0 ? 0.6 : 1 }}
              disabled={enabledKeys.length === 0}
            >
              Save 
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{
                backgroundColor: "#092C4C",
                color: "white",
                fontWeight: "500",
              }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Popup Modal */}
      {showPopup && updatedPrefixes && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
          }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header bg-white text-black">
                <h5 className="modal-title">Updated Prefixes</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowPopup(false)}
                ></button>
              </div>
              <div className="modal-body">
                <table className="table table-bordered">
                  <thead className="table-light">
                    <tr>
                      <th>Field</th>
                      <th>New Prefix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(updatedPrefixes).map(([key, value]) => (
                      <tr key={key}>
                        <td className="text-capitalize">{key.replace(/([A-Z])/g, " $1")}</td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="modal-footer">
                <button
                  className="btn me-2"
                  style={{
                  backgroundColor: "#FF6600",
                  color: "white",
                  fontWeight: "500",
                }}
                  onClick={() => setShowPopup(false)}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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

export default Prefixes;
