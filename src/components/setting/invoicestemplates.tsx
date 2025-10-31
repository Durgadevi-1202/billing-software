import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Dynamically import all image formats (.webp, .jpg, .png)
const allImages = import.meta.glob("../../assets/invoices/*.{webp,jpg,png}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

interface InvoiceTemplate {
  id: number;
  title: string;
  image: string;
  category: "invoice" | "purchase" | "receipt";
}

const InvoiceTemplates: React.FC = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"invoice" | "purchase" | "receipt">("invoice");
  const [selectedTemplate, setSelectedTemplate] = useState<InvoiceTemplate | null>(null);
  const [savedTemplate, setSavedTemplate] = useState<InvoiceTemplate | null>(null);

  // ✅ Create categorized templates based on image file name
  const templates: InvoiceTemplate[] = Object.entries(allImages).map(([path, img], index) => {
    let category: "invoice" | "purchase" | "receipt" = "invoice";
    if (path.toLowerCase().includes("purchase")) category = "purchase";
    else if (path.toLowerCase().includes("receipt")) category = "receipt";

    return {
      id: index + 1,
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} Template ${index + 1}`,
      image: img,
      category,
    };
  });

  const filteredTemplates = templates.filter((t) => t.category === activeTab);

  const handleSaveTemplate = () => {
    if (selectedTemplate) {
      setSavedTemplate(selectedTemplate);
      alert(`✅ "${selectedTemplate.title}" saved successfully.`);
    } else {
      alert("⚠️ Please choose a template before saving.");
    }
  };

  const handleCancel = () => {
    navigate(-1); // ⬅ Go back to previous page
  };

  return (
    <div className="card flex-fill mb-0">
      <form>
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Invoice Templates</h4>
          <div>
            <button
              type="button"
              className="btn btn-warning btn-sm me-2"
               style={{ backgroundColor: "#fa8c16", color: "white" }}
              onClick={handleSaveTemplate}
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-sm"
              style={{ backgroundColor: "#092C4C", color: "white" }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>

        <div className="card-body pb-0">
          {/* ===== Tabs ===== */}
          <ul className="nav nav-pills mb-3">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "invoice" ? "active" : ""}`}
                type="button"
                onClick={() => setActiveTab("invoice")}
              >
                Invoices
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "purchase" ? "active" : ""}`}
                type="button"
                onClick={() => setActiveTab("purchase")}
              >
                Purchases
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "receipt" ? "active" : ""}`}
                type="button"
                onClick={() => setActiveTab("receipt")}
              >
                Receipts
              </button>
            </li>
          </ul>

          {/* ===== Template Cards ===== */}
          <div className="row gx-3">
            {filteredTemplates.map((template) => (
              <div key={template.id} className="col-md-4 mb-3">
                <div
                  className={`card h-100 shadow-sm border ${
                    selectedTemplate?.id === template.id ? "border-primary" : "border-light"
                  }`}
                  onClick={() => setSelectedTemplate(template)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="card-body text-center">
                    <img
                      src={template.image}
                      alt={template.title}
                      className="img-fluid rounded mb-2"
                      style={{
                        border: selectedTemplate?.id === template.id ? "2px solid #fa8c16" : "none",
                      }}
                    />
                    <p
                      className={`fw-semibold mb-0 ${
                        selectedTemplate?.id === template.id ? "text-primary" : ""
                      }`}
                    >
                      {template.title}
                    </p>
                    {selectedTemplate?.id === template.id && (
                      <small className="text-success">✔ Selected</small>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ===== Saved Alert ===== */}
          {savedTemplate && (
            <div className="alert alert-success mt-4 mb-0">
              <strong>Saved:</strong> {savedTemplate.title} has been set as your default template.
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default InvoiceTemplates;
