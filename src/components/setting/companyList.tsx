import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaEye, FaSearch } from "react-icons/fa";

const CompanyList: React.FC = () => {
  const [companyList, setCompanyList] = useState<any[]>([]);
  const [filteredList, setFilteredList] = useState<any[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<any | null>(null);
  const [editCompany, setEditCompany] = useState<any | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [searchTerm, setSearchTerm] = useState<string>("");
  const navigate = useNavigate();

  // ✅ Load companies from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("companyList") || "[]");
    setCompanyList(data);
    setFilteredList(data);
  }, []);

  // ✅ Filter companies by search
  useEffect(() => {
    const filtered = companyList.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setFilteredList(filtered);
  }, [searchTerm, companyList]);

  // ✅ Delete company
  const handleDelete = (index: number) => {
    const updatedList = companyList.filter((_, i) => i !== index);
    setCompanyList(updatedList);
    setFilteredList(updatedList);
    localStorage.setItem("companyList", JSON.stringify(updatedList));
  };

  // ✅ View company
  const handleView = (company: any) => {
    setSelectedCompany(company);
  };

  // ✅ Edit company
  const handleEdit = (company: any) => {
    setEditCompany(company);
    setFormData(company);
  };

  // ✅ Handle form input
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Update company
  const handleUpdate = () => {
    const updatedList = companyList.map((item) =>
      item.email === editCompany.email ? { ...item, ...formData } : item
    );
    setCompanyList(updatedList);
    setFilteredList(updatedList);
    localStorage.setItem("companyList", JSON.stringify(updatedList));
    setEditCompany(null);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow border-0">
        <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center flex-wrap">
          <h5 className="fw-bold text-dark mb-0">Company List</h5>
          <button
            className="btn btn-primary fw-semibold"
            onClick={() => navigate("/companysetting")}
          >
            + Add Company
          </button>
        </div>

        <div className="card-body">
          {/* 🔍 Search Bar */}
          <div className="input-group mb-4">
            <span className="input-group-text bg-white">
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search company name, email, phone or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* 🧾 Table */}
          {companyList.length === 0 ? (
            <div className="text-center py-4">
              <p className="mb-3 text-muted">No companies saved yet.</p>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/companysetting")}
              >
                Add Company
              </button>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-light text-center">
                  <tr>
                    <th>Company Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>GST Number</th>
                    <th>City</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredList.length > 0 ? (
                    filteredList.map((item, index) => (
                      <tr key={index}>
                        <td>{item.companyName}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.gstin || "-"}</td>
                        <td>{item.addrCity}</td>
                        <td className="text-center">
                          <span
                            className="action-btn view-btn me-2"
                            title="View"
                            onClick={() => handleView(item)}
                          >
                            <FaEye />
                          </span>
                          <span
                            className="action-btn edit-btn me-2"
                            title="Edit"
                            onClick={() => handleEdit(item)}
                          >
                            <FaEdit />
                          </span>
                          <span
                            className="action-btn delete-btn"
                            title="Delete"
                            onClick={() => handleDelete(index)}
                          >
                            <FaTrash />
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-3">
                        No matching records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 👁️ View Modal */}
      {selectedCompany && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-light">
                <h5 className="modal-title fw-bold">
                  Company Details - {selectedCompany.companyName}
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedCompany(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-3 gy-3">
                  <div className="col-md-6">
                    <strong>Email:</strong> {selectedCompany.email}
                  </div>
                  <div className="col-md-6">
                    <strong>Phone:</strong> {selectedCompany.phone}
                  </div>
                  <div className="col-md-6">
                    <strong>GST Number:</strong> {selectedCompany.gstin || "-"}
                  </div>
                  <div className="col-md-6">
                    <strong>City:</strong> {selectedCompany.addrCity}
                  </div>
                  <div className="col-md-6">
                    <strong>State:</strong> {selectedCompany.addrState || "-"}
                  </div>
                  <div className="col-md-6">
                    <strong>Website:</strong> {selectedCompany.website || "-"}
                  </div>
                  <div className="col-md-6">
                    <strong>Business Type:</strong>{" "}
                    {selectedCompany.businessType || "-"}
                  </div>
                  <div className="col-md-6">
                    <strong>Industry Type:</strong>{" "}
                    {selectedCompany.industryType || "-"}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedCompany(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ✏️ Edit Modal */}
      {editCompany && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-light">
                <h5 className="modal-title fw-bold">
                  Edit Company - {editCompany.companyName}
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setEditCompany(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row gy-3">
                  <div className="col-md-6">
                    <label className="form-label">Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ""}
                      className="form-control"
                      disabled
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">GST Number</label>
                    <input
                      type="text"
                      name="gstin"
                      value={formData.gstin || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="addrCity"
                      value={formData.addrCity || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      name="addrState"
                      value={formData.addrState || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Website</label>
                    <input
                      type="text"
                      name="website"
                      value={formData.website || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Business Type</label>
                    <input
                      type="text"
                      name="businessType"
                      value={formData.businessType || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Industry Type</label>
                    <input
                      type="text"
                      name="industryType"
                      value={formData.industryType || ""}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditCompany(null)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleUpdate}>
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🎨 Button Styles */}
      <style>
        {`
        .action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .view-btn, .edit-btn, .delete-btn {
          background: #fff;
          border: 1px solid #ddd;
          color: #000;
        }
        .edit-btn:hover { background: #d46b08; color: #fff; }
        .delete-btn:hover { background: #fff1f0; color: #d00000; }
        .view-btn:hover { background: #f5f5f5; }

        .btn-primary, .btn-success {
          background-color: #FF6600 !important;
          border-color: #FF6600 !important;
          color: #fff !important;
        }
        .btn-primary:hover {
          background-color: #e65c00 !important;
          border-color: #e65c00 !important;
        }
        `}
      </style>
    </div>
  );
};

export default CompanyList;
