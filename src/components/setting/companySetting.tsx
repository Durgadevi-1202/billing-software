import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { UserOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { Card } from "antd";
import { useNavigate } from "react-router-dom";

const CompanySettings: React.FC = () => {
  const navigate = useNavigate();
  const [isGSTRegistered, setIsGSTRegistered] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    businessType: "",
    industryType: "",
    regType: "",
    billingAddress: "",
    city: "",
    state: "",
    pincode: "",
    gstin: "",
    pan: "",
    website: "",
    address: "",
    country: "",
    addrState: "",
    addrCity: "",
    postalCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const existingList = JSON.parse(localStorage.getItem("companyList") || "[]");
    const updatedList = [...existingList, formData];
    localStorage.setItem("companyList", JSON.stringify(updatedList));

    setFormData({
      companyName: "",
      email: "",
      phone: "",
      businessType: "",
      industryType: "",
      regType: "",
      billingAddress: "",
      city: "",
      state: "",
      pincode: "",
      gstin: "",
      pan: "",
      website: "",
      address: "",
      country: "",
      addrState: "",
      addrCity: "",
      postalCode: "",
    });
    setIsGSTRegistered(null);

    navigate("/companyList"); // ✅ Redirect to list page after saving
  };

  return (
    <div
      className="card shadow-sm"
      style={{
        borderRadius: "12px",
        maxWidth: "95%",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #eee",
      }}
    >
      <Card
        title={
          <h5 style={{ color: "black", fontWeight: 500, margin: 0 }}>
            <UserOutlined className="me-2" />
            Company Settings
          </h5>
        }
        bordered={false}
        style={{
          background: "transparent",
          boxShadow: "none",
        }}
      >
        <div className="card-body p-3">
          <form onSubmit={handleSubmit}>
            {/* Company Info */}
            <div className="mb-4 pb-2 border-bottom">
              <h6 className="fs-6 fw-bold mb-3" style={{ color: "#FF6600" }}>
                <UserOutlined className="me-2" /> Company Information
              </h6>

              <div className="row g-4">
                <div className="col-md-4">
                  <label className="form-label">Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    className="form-control"
                    value={formData.companyName}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Business Type</label>
                  <select
                    name="businessType"
                    className="form-select"
                    value={formData.businessType}
                    onChange={handleChange}
                  >
                    <option>Select</option>
                    <option>Retailer</option>
								<option>Wholesaler</option>
								<option>Manufacturer</option>
								<option>Distributor</option>
								<option>Services</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label">Industry Type</label>
                  <select
                    name="industryType"
                    className="form-select"
                    value={formData.industryType}
                    onChange={handleChange}
                  >
                    <option>Select</option>
                    <option>Accounting and Financial Services</option>
								<option>Agriculture</option>
								<option>Automobile</option>
								<option>Battery</option>
								<option>Broadband/ cable/ internet</option>
								<option>Building Material and Construction</option>
								<option>Cleaning and Pest Control</option>
								<option>Consulting</option>
								<option>Dairy (Milk)</option>
								<option>Doctor / Clinic / Hospital</option>
                <option>DigitalMarketing</option>
								<option>Education-Schooling/Coaching</option>
								<option>Electrical works</option>	
								<option>Electronics</option>
								<option>Engineering</option>
								<option>Event planning and management</option>
								<option>FMCG</option>	
								<option>Fitness - Gym and Spa</option>
								<option>Footwear</option>
								<option>Fruits and Vegetables</option>
								<option>Furniture</option>
								<option>Garment/Clothing</option>
								<option>General Store</option>
								<option>Gift Shop</option>
								<option>Hardware</option>
								<option>Home services</option>
								<option>Hotels and Hospitality</option>
								<option>Information Technology</option>
								<option>Interiors</option>
								<option>Jewellery</option>
								<option>Liquor</option>
								<option>Machinery</option>
								<option>Meat</option>	
								<option>Medical Devices</option>
								<option>Medicine(Pharma)</option>
								<option>Oil And Gas</option>
								<option>Opticals</option>	
								<option>Other services</option>
								<option>Others</option>
								<option>Packaging</option>
								<option>Paints</option>
								<option>Photography</option>
								<option>Plywood</option>
								<option>Printing</option>
								<option>Real estate - Rentals and Lease</option>
								<option>Restaurants/ Cafe/ Catering</option>
								<option>Safety Equipments</option>
								<option>Salon</option>
								<option>Scrap</option>
								<option>Service Centres</option>
								<option>Sports Equipments</option>
								<option>Stationery</option>
								<option>Tailoring/ Boutique</option>	
								<option>Textiles</option>
								<option>Tiles/Sanitary Ware</option>
								<option>Tours and Travel</option>
								<option>Transport and Logistics</option>	
								<option>Utensils</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label">Registration Type</label>
                  <select
                    name="regType"
                    className="form-select"
                    value={formData.regType}
                    onChange={handleChange}
                  >
                    <option>Select</option>
                    <option>Private Limited Company</option>
									<option>Public Limited Company</option>
								<option>Partnership</option>
									<option>Limited Liability Partnership</option>
								<option>Solo Proprietorship</option>
									<option>Business Not Registered </option>
                  </select>
                </div>

                <div className="col-md-12">
                  <label className="form-label">Billing Address</label>
                  <input
                    type="text"
                    name="billingAddress"
                    className="form-control"
                    value={formData.billingAddress}
                    onChange={handleChange}
                  />
                </div>

                {/* GST / PAN Section */}
                <div className="col-md-4">
                  <label className="form-label">GST Registered?</label>
                  <div className="d-flex align-items-center mt-1">
                    <div className="form-check me-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gstRegistered"
                        checked={isGSTRegistered === "Yes"}
                        onChange={() => setIsGSTRegistered("Yes")}
                      />
                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gstRegistered"
                        checked={isGSTRegistered === "No"}
                        onChange={() => setIsGSTRegistered("No")}
                      />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>

                {isGSTRegistered === "Yes" && (
                  <div className="col-md-4">
                    <label className="form-label">GSTIN</label>
                    <input
                      type="text"
                      name="gstin"
                      className="form-control"
                      value={formData.gstin}
                      onChange={handleChange}
                    />
                  </div>
                )}

                {isGSTRegistered === "No" && (
                  <div className="col-md-4">
                    <label className="form-label">PAN</label>
                    <input
                      type="text"
                      name="pan"
                      className="form-control"
                      value={formData.pan}
                      onChange={handleChange}
                    />
                  </div>
                )}

                <div className="col-md-12">
                  <label className="form-label">Website</label>
                  <input
                    type="text"
                    name="website"
                    className="form-control"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Address Info */}
            <div className="mb-4 pb-2 border-bottom">
              <h6 className="fs-6 fw-bold mb-3" style={{ color: "#FF6600" }}>
                <EnvironmentOutlined className="me-2" /> Address Information
              </h6>

              <div className="row g-4">
                <div className="col-md-12">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    name="address"
                    className="form-control"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Country</label>
                  <select
                    name="country"
                    className="form-select"
                    value={formData.country}
                    onChange={handleChange}
                  >
                    <option>Select</option>
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">State</label>
                  <select
                    name="addrState"
                    className="form-select"
                    value={formData.addrState}
                    onChange={handleChange}
                  >
                    <option>Select</option>
                    <option>Tamil Nadu</option>
                    <option>Karnataka</option>
                    <option>Kerala</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    name="addrCity"
                    className="form-control"
                    value={formData.addrCity}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    className="form-control"
                    value={formData.postalCode}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* ✅ Buttons Section */}
            <div className="text-end mt-3">
              <button
                type="submit"
                className="btn me-2"
                style={{
                  backgroundColor: "#FF6600",
                  color: "white",
                  fontWeight: "500",
                }}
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
                onClick={() => navigate(-1)} // ✅ Go back
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default CompanySettings;
