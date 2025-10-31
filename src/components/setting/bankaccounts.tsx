import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { PencilSquare, Trash } from "react-bootstrap-icons"; // ✅ Bootstrap icons

interface BankAccount {
  id: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
  branch: string;
  ifsc: string;
  status: boolean;
  isDefault: boolean;
  active: boolean;
}

const BankAccountSetting: React.FC = () => {
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState<BankAccount[]>([
    {
      id: 1,
      bankName: "Karur Vysya Bank",
      accountNumber: "**** **** 1982",
      accountName: "John Smith",
      branch: "Salem Main",
      ifsc: "KVBL0001234",
      status: true,
      isDefault: true,
      active: true,
    },
    {
      id: 2,
      bankName: "Swiss Bank",
      accountNumber: "**** **** 1796",
      accountName: "Andrew",
      branch: "Zurich",
      ifsc: "SWIS000789",
      status: true,
      isDefault: false,
      active: false,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(null);

  const [formData, setFormData] = useState({
    bankName: "",
    accountNumber: "",
    accountName: "",
    branch: "",
    ifsc: "",
    status: true,
    isDefault: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleAdd = () => {
    if (
      !formData.bankName ||
      !formData.accountNumber ||
      !formData.accountName ||
      !formData.branch ||
      !formData.ifsc
    )
      return alert("Please fill all required fields.");

    const newAccount: BankAccount = {
      id: Date.now(),
      ...formData,
      active: false,
    };
    setAccounts([...accounts, newAccount]);
    resetForm();
    setShowAddModal(false);
  };

  const handleEdit = (acc: BankAccount) => {
    setSelectedAccount(acc);
    setFormData({
      bankName: acc.bankName,
      accountNumber: acc.accountNumber,
      accountName: acc.accountName,
      branch: acc.branch,
      ifsc: acc.ifsc,
      status: acc.status,
      isDefault: acc.isDefault,
    });
    setShowEditModal(true);
  };

  const handleUpdate = () => {
    if (!selectedAccount) return;
    setAccounts(
      accounts.map((acc) =>
        acc.id === selectedAccount.id ? { ...acc, ...formData } : acc
      )
    );
    setShowEditModal(false);
    setSelectedAccount(null);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this account?")) {
      setAccounts(accounts.filter((acc) => acc.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      bankName: "",
      accountNumber: "",
      accountName: "",
      branch: "",
      ifsc: "",
      status: true,
      isDefault: false,
    });
  };

  return (
    <div className="card flex-fill mb-0 w-75 mx-auto">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h4>Bank Accounts</h4>
        <button
          className="btn"
          style={{ backgroundColor: "#FF6600", color: "#fff" }}
          onClick={() => setShowAddModal(true)}
        >
          <i className="bi bi-plus-circle me-1"></i>Add New Account
        </button>
      </div>

      <div className="card-body pb-0">
        <div className="row">
          {accounts.map((acc) => (
            <div key={acc.id} className="col-md-6 col-lg-4 mb-3">
              <div
                className={`card shadow-sm border-2 ${
                  acc.active ? "border-primary" : ""
                }`}
              >
                <div className="card-body">
                  <div className="mb-3">
                    <h5 className="mb-1">{acc.bankName}</h5>
                    <p className="text-muted mb-1">{acc.accountNumber}</p>
                    <p className="small mb-0">
                      Branch: <strong>{acc.branch}</strong>
                    </p>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <small className="text-muted d-block">Account Name</small>
                      <h6 className="mb-0">{acc.accountName}</h6>
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-outline-primary btn-sm"
                        title="Edit"
                        onClick={() => handleEdit(acc)}
                      >
                        <PencilSquare />
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        title="Delete"
                        onClick={() => handleDelete(acc.id)}
                      >
                        <Trash />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ADD MODAL */}
      {showAddModal && (
        <div className="modal show d-block" tabIndex={-1}>
          <div className="modal-dialog modal-md">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Bank Account</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowAddModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {["bankName", "accountNumber", "accountName", "branch", "ifsc"].map(
                  (field) => (
                    <div className="form-group mb-3" key={field}>
                      <label className="fw-semibold">
                        {field.replace(/([A-Z])/g, " $1")} *
                      </label>
                      <input
                        type="text"
                        name={field}
                        className="form-control"
                        value={(formData as any)[field]}
                        onChange={handleChange}
                      />
                    </div>
                  )
                )}
                <div className="d-flex justify-content-between mt-3">
                  <div>
                    <label className="form-check-label me-2">Status</label>
                    <input
                      type="checkbox"
                      name="status"
                      checked={formData.status}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="form-check-label me-2">Make Default</label>
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={formData.isDefault}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn"
                  style={{ backgroundColor: "#092C4C", color: "#fff" }}
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn"
                  style={{ backgroundColor: "#FF6600", color: "#fff" }}
                  onClick={handleAdd}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {showEditModal && (
        <div className="modal show d-block" tabIndex={-1}>
          <div className="modal-dialog modal-md">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Bank Account</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {["bankName", "accountNumber", "accountName", "branch", "ifsc"].map(
                  (field) => (
                    <div className="form-group mb-3" key={field}>
                      <label className="fw-semibold">
                        {field.replace(/([A-Z])/g, " $1")} *
                      </label>
                      <input
                        type="text"
                        name={field}
                        className="form-control"
                        value={(formData as any)[field]}
                        onChange={handleChange}
                      />
                    </div>
                  )
                )}
                <div className="d-flex justify-content-between mt-3">
                  <div>
                    <label className="form-check-label me-2">Status</label>
                    <input
                      type="checkbox"
                      name="status"
                      checked={formData.status}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="form-check-label me-2">Make Default</label>
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={formData.isDefault}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn"
                  style={{ backgroundColor: "#092C4C", color: "#fff" }}
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn"
                  style={{ backgroundColor: "#FF6600", color: "#fff" }}
                  onClick={handleUpdate}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BankAccountSetting;
