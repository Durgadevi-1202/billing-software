import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col, message } from "antd";
import { UserOutlined, GiftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const GeneralSetting: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  // ✅ Handle Referral Apply
  const handleReferralApply = () => {
    const referralCode = form.getFieldValue("referralCode");
    if (referralCode) {
      message.success(`Referral Code Applied: ${referralCode}`);
    } else {
      message.warning("Please enter a referral code first!");
    }
  };

  // ✅ Plan selection
  const handlePlanAction = (plan: string) => {
    setSelectedPlan(plan);
    message.success(`${plan} plan activated!`);
  };

  // ✅ Save form
  const onFinish = (values: any) => {
    if (!selectedPlan) {
      message.warning("Please select a subscription plan before saving!");
      return;
    }

    const newProfile = { ...values, plan: selectedPlan };
    const existingData = JSON.parse(localStorage.getItem("profileList") || "[]");
    existingData.push(newProfile);
    localStorage.setItem("profileList", JSON.stringify(existingData));

    message.success("Profile saved successfully!");
    navigate("/profilelist"); // ✅ Go to front page after saving
  };

  // ✅ Cancel → Go back
  const handleCancel = () => {
    navigate(-1); // Goes back to the previous page
  };

  const plans = [
    {
      name: "Trial",
      price: "Free",
      duration: "3 Days",
      features: ["Basic dashboard access", "Limited reports", "Email support"],
    },
    {
      name: "Premium",
      price: "₹499 / month",
      duration: "12 Months",
      features: [
        "Full dashboard access",
        "Priority email support",
        "Downloadable reports",
      ],
    },
    {
      name: "Business",
      price: "₹999 / month",
      duration: "12 Months",
      features: [
        "All premium features",
        "Dedicated account manager",
        "Custom integrations",
      ],
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        backgroundColor: "transparent",
        padding: "20px",
      }}
    >
      <Card
        title="Profile"
        style={{
          width: "100%",
          borderRadius: 10,
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          backgroundColor: "#fff",
        }}
        headStyle={{
          backgroundColor: "#fff",
          borderBottom: "1px solid #eee",
          fontWeight: 600,
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ width: "100%" }}
        >
          <h4 style={{ marginBottom: 16, color: "#fa8c16", fontWeight: 600 }}>
            <UserOutlined /> Basic Information
          </h4>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Please enter your name" }]}
              >
                <Input placeholder="Enter Name" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: "Please enter your phone" }]}
              >
                <Input placeholder="Enter Phone Number" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Invalid email" },
                ]}
              >
                <Input placeholder="Enter Email" size="large" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <Form.Item
                label="Address"
                name="address"
                rules={[{ required: true, message: "Please enter your address" }]}
              >
                <Input placeholder="Enter Address" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Form.Item label="Country" name="country">
                <Input placeholder="Enter Country" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Form.Item label="State" name="state">
                <Input placeholder="Enter State" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Form.Item label="City" name="city">
                <Input placeholder="Enter City" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={6}>
              <Form.Item label="Postal Code" name="postalCode">
                <Input placeholder="Enter Postal Code" size="large" />
              </Form.Item>
            </Col>
          </Row>

          <h4 style={{ margin: "24px 0 16px", color: "#fa8c16", fontWeight: 600 }}>
            <GiftOutlined /> Subscription & Referral
          </h4>

          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <Form.Item name="referralCode" label="Referral Code">
                <Input
                  placeholder="Enter Code"
                  size="large"
                  addonAfter={
                    <Button
                      type="primary"
                      style={{
                        backgroundColor: "#fa8c16",
                        borderColor: "#fa8c16",
                      }}
                      onClick={handleReferralApply}
                    >
                      Apply
                    </Button>
                  }
                />
              </Form.Item>
            </Col>

            {plans.map((plan) => (
              <Col xs={24} md={8} key={plan.name}>
                <Card
                  hoverable
                  onMouseEnter={() => setHoveredPlan(plan.name)}
                  onMouseLeave={() => setHoveredPlan(null)}
                  onClick={() => handlePlanAction(plan.name)}
                  style={{
                    borderRadius: 20,
                    border:
                      selectedPlan === plan.name || hoveredPlan === plan.name
                        ? "2px solid #fa8c16"
                        : "1px solid #ddd",
                    transition: "0.3s",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <div>
                    <h3 style={{ fontWeight: 600 }}>{plan.name}</h3>
                    <span
                      style={{
                        color: "#fa8c16",
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                    >
                      {plan.duration}
                    </span>
                  </div>

                  <h1 style={{ marginTop: 10, fontSize: 28, color: "#000" }}>
                    {plan.price}
                  </h1>

                  <h4 style={{ marginTop: 20, fontWeight: 600 }}>
                    What's included:
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, marginTop: 10 }}>
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: 8,
                          color: "#444",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-block",
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            backgroundColor: "#fa8c16",
                            color: "#fff",
                            fontSize: 12,
                            lineHeight: "18px",
                            textAlign: "center",
                            marginRight: 10,
                          }}
                        >
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    type="primary"
                    size="large"
                    block
                    style={{
                      backgroundColor: "#fa8c16",
                      borderColor: "#fa8c16",
                      borderRadius: 8,
                      marginTop: 20,
                    }}
                    onClick={() => handlePlanAction(plan.name)}
                  >
                    Get Started
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>

          {/* ✅ Buttons at bottom */}
          <Form.Item>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "24px",
              }}
            >
                <Button
                type="primary"
                htmlType="submit"
                style={{
                  backgroundColor: "#fa8c16", // ✅ Orange save button
                  borderColor: "#fa8c16",
                  borderRadius: 6,
                }}
              >
                Save 
              </Button>
              <Button
                onClick={handleCancel}
                style={{
                 
                  backgroundColor: "#092C4C",
                  color: "white",
                  fontWeight: "500",
                
                }}
              >
                Cancel
              </Button>

            
            </div>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default GeneralSetting;
