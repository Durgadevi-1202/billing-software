import React, { useEffect, useState } from "react";
import {
  Table,
  Card,
  Button,
  Popconfirm,
  message,
  Tag,
  Space,
  Modal,
  Form,
  Input,
} from "antd";
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
} from "@ant-design/icons";

interface Profile {
  name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  plan: string;
}

const ProfileList: React.FC = () => {
  const [data, setData] = useState<Profile[]>([]);
  const [filteredData, setFilteredData] = useState<Profile[]>([]);
  const [searchText, setSearchText] = useState("");
  const [viewModal, setViewModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("profileList") || "[]");
    setData(storedData);
    setFilteredData(storedData);
  }, []);

  // 🔍 Search filter
  const handleSearch = (value: string) => {
    setSearchText(value);
    const filtered = data.filter(
      (item) =>
        item.name.toLowerCase().includes(value.toLowerCase()) ||
        item.email.toLowerCase().includes(value.toLowerCase()) ||
        item.phone.toLowerCase().includes(value.toLowerCase()) ||
        item.city.toLowerCase().includes(value.toLowerCase()) ||
        item.country.toLowerCase().includes(value.toLowerCase()) ||
        item.plan.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  const handleView = (record: Profile) => {
    setSelectedProfile(record);
    setViewModal(true);
  };

  const handleEdit = (record: Profile) => {
    setSelectedProfile(record);
    form.setFieldsValue(record);
    setEditModal(true);
  };

  const handleDelete = (email: string) => {
    const updatedData = data.filter((item) => item.email !== email);
    setData(updatedData);
    setFilteredData(updatedData);
    localStorage.setItem("profileList", JSON.stringify(updatedData));
    message.success("Profile deleted successfully!");
  };

  const handleUpdate = (values: Profile) => {
    const updatedData = data.map((item) =>
      item.email === selectedProfile?.email ? { ...item, ...values } : item
    );
    setData(updatedData);
    setFilteredData(updatedData);
    localStorage.setItem("profileList", JSON.stringify(updatedData));
    message.success("Profile updated successfully!");
    setEditModal(false);
  };

  // 🧾 Table Columns
  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone", dataIndex: "phone" },
    { title: "City", dataIndex: "city" },
    { title: "Country", dataIndex: "country" },
    {
      title: "Plan",
      dataIndex: "plan",
      render: (plan: string) => (
        <Tag
          color={
            plan === "Trial" ? "orange" : plan === "Premium" ? "green" : "blue"
          }
          style={{ fontWeight: 500 }}
        >
          {plan}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: Profile) => ( // ✅ fixed unused variable
        <Space size="middle">
          <Button
            type="text"
            icon={<EyeOutlined style={{ fontSize: 18, color: "#000" }} />}
            onClick={() => handleView(record)}
          />
          <Button
            type="text"
            icon={<EditOutlined style={{ fontSize: 18, color: "#000" }} />}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="Delete this profile?"
            onConfirm={() => handleDelete(record.email)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="text"
              icon={<DeleteOutlined style={{ fontSize: 18, color: "#000" }} />}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#f8f9fa",
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <Card
        title={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <h3 style={{ margin: 0, color: "#fa8c16", fontWeight: 600 }}>
              Profile Details
            </h3>

            <Input
              placeholder="Search by name, email, phone..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
              style={{
                width: 250,
                borderRadius: 6,
                borderColor: "#fa8c16",
              }}
              allowClear
            />
          </div>
        }
        style={{
          width: "100%",
          borderRadius: 10,
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          backgroundColor: "#fff",
        }}
      >
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="email"
          pagination={{ pageSize: 5, showSizeChanger: false }}
        />
      </Card>

      {/* 🔹 View Modal */}
      <Modal
        title="Profile Details"
        open={viewModal}
        onCancel={() => setViewModal(false)}
        footer={null}
      >
        {selectedProfile && (
          <div style={{ lineHeight: "1.8" }}>
            <p>
              <strong>Name:</strong> {selectedProfile.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedProfile.email}
            </p>
            <p>
              <strong>Phone:</strong> {selectedProfile.phone}
            </p>
            <p>
              <strong>City:</strong> {selectedProfile.city}
            </p>
            <p>
              <strong>Country:</strong> {selectedProfile.country}
            </p>
            <p>
              <strong>Plan:</strong> {selectedProfile.plan}
            </p>
          </div>
        )}
      </Modal>

      {/* 🔹 Edit Modal */}
      <Modal
        title="Edit Profile"
        open={editModal}
        onCancel={() => setEditModal(false)}
        onOk={() => form.submit()}
        okText="Update"
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item label="Name" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true }]}>
            <Input disabled />
          </Form.Item>
          <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="City" name="city">
            <Input />
          </Form.Item>
          <Form.Item label="Country" name="country">
            <Input />
          </Form.Item>
          <Form.Item label="Plan" name="plan">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {/* ✨ Icon Styling */}
      <style>{`
        .ant-btn-text {
          padding: 0;
        }
        .ant-btn-text:hover {
          background: transparent !important;
        }
        .anticon {
          transition: color 0.2s;
        }
        .anticon:hover {
          color: #fa8c16;
        }
      `}</style>
    </div>
  );
};

export default ProfileList;
