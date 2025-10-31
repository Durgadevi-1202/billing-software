import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

interface Signature {
  id: number;
  name: string;
  image: string;
}

const SignatureSetting: React.FC = () => {
  const [signatures, setSignatures] = useState<Signature[]>([
    { id: 1, name: "Allen", image: "assets/img/invoice/signature.svg" },
    { id: 2, name: "Raymond", image: "assets/img/invoice/signature.svg" },
    { id: 3, name: "Ralph", image: "assets/img/invoice/signature.svg" },
  ]);

  const [modalType, setModalType] = useState<"add" | "edit" | "view" | null>(null);
  const [currentSignature, setCurrentSignature] = useState<Signature | null>(null);
  const [signatureName, setSignatureName] = useState("");
  const [imagePreview, setImagePreview] = useState<string>("");

  // ✅ Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // ✅ Add or Edit Signature
  const handleSave = () => {
    if (!signatureName.trim()) return;

    if (modalType === "add") {
      const newSig: Signature = {
        id: Date.now(),
        name: signatureName,
        image: imagePreview || "assets/img/invoice/signature.svg",
      };
      setSignatures([...signatures, newSig]);
    } else if (modalType === "edit" && currentSignature) {
      setSignatures(
        signatures.map((sig) =>
          sig.id === currentSignature.id
            ? { ...sig, name: signatureName, image: imagePreview || sig.image }
            : sig
        )
      );
    }
    resetForm();
  };

  // ✅ Delete Signature
  const handleDelete = (id: number) => {
    setSignatures(signatures.filter((sig) => sig.id !== id));
  };

  // ✅ Reset modal form
  const resetForm = () => {
    setModalType(null);
    setSignatureName("");
    setImagePreview("");
    setCurrentSignature(null);
  };

  return (
    <div className="card flex-fill mb-0 w-75 mx-auto mt-4 shadow-sm">
      {/* ===== Header ===== */}
      <div className="card-header d-flex align-items-center justify-content-between">
        <h4 className="fw-bold mb-0">Signatures</h4>
        <button
          className="btn text-white"
          style={{ backgroundColor: "#f59e0b" }}
          onClick={() => {
            setModalType("add");
            setImagePreview("");
            setSignatureName("");
          }}
          data-bs-toggle="modal"
          data-bs-target="#signatureModal"
        >
          <i className="bi bi-plus-circle me-1"></i> Add Signature
        </button>
      </div>

      {/* ===== Body ===== */}
      <div className="card-body">
        <div className="table-responsive">
          <table className="table border align-middle">
            <thead className="table-light">
              <tr>
                <th>Signature Name</th>
                <th>Signature</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {signatures.map((sig) => (
                <tr key={sig.id}>
                  <td>
                    <h6 className="mb-0">{sig.name}</h6>
                  </td>
                  <td>
                    <img src={sig.image} alt="Signature" width="90" />
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-link text-dark p-2"
                      title="View"
                      data-bs-toggle="modal"
                      data-bs-target="#viewModal"
                      onClick={() => {
                        setModalType("view");
                        setCurrentSignature(sig);
                      }}
                    >
                      <i className="bi bi-eye fs-5"></i>
                    </button>
                    <button
                      className="btn btn-link text-dark p-2"
                      title="Edit"
                      data-bs-toggle="modal"
                      data-bs-target="#signatureModal"
                      onClick={() => {
                        setModalType("edit");
                        setCurrentSignature(sig);
                        setSignatureName(sig.name);
                        setImagePreview(sig.image);
                      }}
                    >
                      <i className="bi bi-pencil fs-5"></i>
                    </button>
                    <button
                      className="btn btn-link text-dark p-2"
                      title="Delete"
                      onClick={() => handleDelete(sig.id)}
                    >
                      <i className="bi bi-trash fs-5"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== Add/Edit Modal ===== */}
      <div className="modal fade" id="signatureModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {modalType === "edit" ? "Edit Signature" : "Add Signature"}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                onClick={resetForm}
              ></button>
            </div>

            <div className="modal-body">
              <div className="text-center mb-3">
                {/* Image box */}
                <div
                  className="border rounded d-flex align-items-center justify-content-center mb-2"
                  style={{
                    width: "150px",
                    height: "120px",
                    margin: "0 auto",
                    background: "#f8f9fa",
                  }}
                  onClick={() =>
                    document.getElementById("imageUpload")?.click()
                  }
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="img-fluid"
                      style={{ maxHeight: "100%" }}
                    />
                  ) : (
                    <span className="text-muted">Add Image</span>
                  )}
                </div>

                {/* Upload button */}
                <input
                  id="imageUpload"
                  type="file"
                  accept="image/png, image/jpeg"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
                <button
                  className="btn text-white mt-1"
                  style={{ backgroundColor: "#f59e0b" }}
                  onClick={() =>
                    document.getElementById("imageUpload")?.click()
                  }
                >
                  Upload Image
                </button>
                <div className="small text-muted mt-2">
                  Image format should be PNG or JPG
                </div>
              </div>

              {/* Signature name input */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Signature Name *
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={signatureName}
                  onChange={(e) => setSignatureName(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer">
                <button
                className="btn text-white"
                style={{ backgroundColor: "#FF6600" }}
                data-bs-dismiss="modal"
                onClick={handleSave}
              >
                {modalType === "edit" ? "Update" : "Add Signature"}
              </button>
              <button
                className="btn text-white"
                style={{ backgroundColor: "#092C4C" }}
                data-bs-dismiss="modal"
                onClick={resetForm}
              >
                Cancel
              </button>
            
            </div>
          </div>
        </div>
      </div>

      {/* ===== View Modal ===== */}
      <div className="modal fade" id="viewModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">View Signature</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body text-center">
              {currentSignature && (
                <>
                  <h6 className="mb-3">{currentSignature.name}</h6>
                  <img
                    src={currentSignature.image}
                    alt="Signature"
                    className="img-fluid border rounded"
                    style={{ width: "320px", maxHeight: "160px" }}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignatureSetting;
