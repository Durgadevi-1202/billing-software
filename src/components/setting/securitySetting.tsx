import React, { useState } from "react";
import {
  Card,
  Button,
  Switch,
  Modal,
  Input,
  Form,
  message,
  Table,
  Radio,
} from "antd";
import {
  EyeInvisibleOutlined,
  GoogleOutlined,
  PhoneOutlined,
  MailOutlined,
  BarChartOutlined,
  StopOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";

const SecuritySetting: React.FC = () => {
  const [isPasswordModalVisible, setPasswordModalVisible] = useState(false);
  const [isPhoneModalVisible, setPhoneModalVisible] = useState(false);
  const [isEmailModalVisible, setEmailModalVisible] = useState(false);
  const [isActivityModalVisible, setActivityModalVisible] = useState(false);
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);

  const devices = [
    {
      key: "1",
      device: "Chrome - Windows",
      date: "15 May 2025, 10:30 AM",
      location: "New York / USA",
      ip: "232.222.12.72",
    },
    {
      key: "2",
      device: "Safari - MacOS",
      date: "10 Apr 2025, 05:15 PM",
      location: "New York / USA",
      ip: "224.111.12.75",
    },
  ];

  const columns = [
    { title: "Device", dataIndex: "device" },
    { title: "Date", dataIndex: "date" },
    { title: "Location", dataIndex: "location" },
    { title: "IP Address", dataIndex: "ip" },
  ];

  const handleDeactivate = () => {
    Modal.confirm({
      title: "Deactivate Account?",
      icon: <ExclamationCircleOutlined />,
      content:
        "Are you sure you want to temporarily deactivate your account? You can reactivate anytime by logging in again.",
      okText: "Yes, Deactivate",
      cancelText: "Cancel",
      okButtonProps: { danger: true },
      onOk: () => {
        message.warning("Account deactivated");
      },
    });
  };

  const handleDelete = () => {
    setDeleteModalVisible(true);
  };

  return (
    <div style={{ width: "100%", padding: "30px 50px", background: "transparent" }}>
      <Card
        title={<h3 style={{ fontWeight: 600, color: "#fa8c16" }}>Security Settings</h3>}
        style={{
          width: "100%",
          borderRadius: 10,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          background: "#fff",
        }}
      >
        {/* Password */}
        <div style={styles.securityItem}>
          <div style={styles.left}>
            <EyeInvisibleOutlined style={styles.icon} />
            <div>
              <h5 style={styles.title}>Password</h5>
              <p style={styles.text}>Last Changed: 22 Dec 2024, 10:30 AM</p>
            </div>
          </div>
          <Button
            type="primary"
            onClick={() => setPasswordModalVisible(true)}
            style={styles.orangeButton}
          >
            Change Password
          </Button>
        </div>

        {/* Google Auth */}
        <div style={styles.securityItem}>
          <div style={styles.left}>
            <GoogleOutlined style={styles.icon} />
            <div>
              <h5 style={styles.title}>Google Authentication</h5>
              <p style={styles.text}>Connect to Google</p>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        {/* Phone Verification */}
       <div style={styles.securityItem}>
  <div style={styles.left}>
    <div style={styles.iconCircle}>
      <PhoneOutlined
        style={{
          color: "#fa8c16",
          fontSize: 20,
          transform: "rotate(80deg)", // ✅ Tilt the icon slightly
        }}
      />
    </div>
    <div>
      <h5 style={styles.title}>Phone Number Verification</h5>
      <p style={styles.text}>Verified Mobile: +91 699799974</p>
    </div>
  </div>
  <Button
    type="primary"
    onClick={() => setPhoneModalVisible(true)}
    style={styles.orangeButton}
  >
    Change
  </Button>
</div>


        {/* Email Verification */}
        <div style={styles.securityItem}>
          <div style={styles.left}>
            <MailOutlined style={styles.icon} />
            <div>
              <h5 style={styles.title}>Email Verification</h5>
              <p style={styles.text}>Verified Email: example@email.com</p>
            </div>
          </div>
          <Button
            type="primary"
            onClick={() => setEmailModalVisible(true)}
            style={styles.orangeButton}
          >
            Change
          </Button>
        </div>

        {/* Account Activity */}
        <div style={styles.securityItem}>
          <div style={styles.left}>
            <BarChartOutlined style={styles.icon} />
            <div>
              <h5 style={styles.title}>Account Activity</h5>
              <p style={styles.text}>View and manage your recent login sessions</p>
            </div>
          </div>
          <Button
            type="primary"
            style={styles.orangeButton}
            onClick={() => setActivityModalVisible(true)}
          >
            View
          </Button>
        </div>

        {/* Deactivate */}
        <div style={styles.securityItem}>
          <div style={styles.left}>
            <StopOutlined style={styles.icon} />
            <div>
              <h5 style={styles.title}>Deactivate Account</h5>
              <p style={styles.text}>Temporarily disable your account.</p>
            </div>
          </div>
          <Button type="primary" danger ghost onClick={handleDeactivate}>
            Deactivate
          </Button>
        </div>

        {/* Delete */}
        <div style={styles.securityItem}>
          <div style={styles.left}>
            <DeleteOutlined style={{ ...styles.icon, color: "#ff4d4f" }} />
            <div>
              <h5 style={styles.title}>Delete Account</h5>
              <p style={styles.text}>Permanently delete your account.</p>
            </div>
          </div>
          <Button type="primary" danger onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Card>

      {/* Password Modal */}
      <Modal
        title="Change Password"
        open={isPasswordModalVisible}
        onCancel={() => setPasswordModalVisible(false)}
        footer={null}
      >
        <Form layout="vertical">
          <Form.Item label="Current Password" required>
            <Input.Password placeholder="Enter current password" />
          </Form.Item>
          <Form.Item label="New Password" required>
            <Input.Password placeholder="Enter new password" />
          </Form.Item>
          <Form.Item label="Confirm Password" required>
            <Input.Password placeholder="Confirm new password" />
          </Form.Item>
          <div style={styles.modalButtons}>
            <Button onClick={() => setPasswordModalVisible(false)}>Cancel</Button>
            <Button type="primary">Save Changes</Button>
          </div>
        </Form>
      </Modal>

      {/* Phone Modal */}
      <Modal
        title="Change Phone Number"
        open={isPhoneModalVisible}
        onCancel={() => setPhoneModalVisible(false)}
        footer={null}
      >
        <Form layout="vertical">
          <Form.Item label="Current Phone Number">
            <Input value="+91 699799974" disabled />
          </Form.Item>
          <Form.Item label="New Phone Number" required>
            <Input placeholder="Enter new phone number" />
          </Form.Item>
          <Form.Item label="OTP Verification">
            <Input placeholder="Enter OTP sent to your phone" />
          </Form.Item>
          <div style={styles.modalButtons}>
            <Button onClick={() => setPhoneModalVisible(false)}>Cancel</Button>
            <Button type="primary" onClick={() => message.success("Phone updated successfully!")}>
              Save Changes
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Email Modal */}
      <Modal
        title="Change Email Address"
        open={isEmailModalVisible}
        onCancel={() => setEmailModalVisible(false)}
        footer={null}
      >
        <Form layout="vertical">
          <Form.Item label="Current Email">
            <Input value="example@email.com" disabled />
          </Form.Item>
          <Form.Item label="New Email Address" required>
            <Input placeholder="Enter new email" />
          </Form.Item>
          <Form.Item label="OTP Verification">
            <Input placeholder="Enter OTP sent to new email" />
          </Form.Item>
          <div style={styles.modalButtons}>
            <Button onClick={() => setEmailModalVisible(false)}>Cancel</Button>
            <Button type="primary" onClick={() => message.success("Email updated successfully!")}>
              Save Changes
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Activity Modal */}
      <Modal
        title="Account Activity"
        open={isActivityModalVisible}
        onCancel={() => setActivityModalVisible(false)}
        footer={null}
      >
        <Table dataSource={devices} columns={columns} pagination={false} />
      </Modal>

      {/* Delete Modal */}
      <Modal
        title="Delete Account"
        open={isDeleteModalVisible}
        onCancel={() => setDeleteModalVisible(false)}
        footer={null}
      >
        <p>Why are you deleting your account?</p>
        <Radio.Group style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Radio value="1">No longer using the service</Radio>
          <Radio value="2">Privacy concerns</Radio>
          <Radio value="3">Too many notifications/emails</Radio>
          <Radio value="4">Poor user experience</Radio>
          <Radio value="5">Other (Please specify)</Radio>
        </Radio.Group>
        <Input.TextArea placeholder="Please specify reason..." style={{ marginTop: 10 }} />
        <div style={styles.modalButtons}>
          <Button onClick={() => setDeleteModalVisible(false)}>Cancel</Button>
          <Button type="primary" danger onClick={() => message.error("Account deleted!")}>
            Delete Account
          </Button>
        </div>
      </Modal>
    </div>
  );
};

// ✅ Clean inline styling
const styles = {
  securityItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  icon: {
    fontSize: 22,
    color: "#fa8c16",
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#fff4e6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
  },
  text: {
    margin: 0,
    color: "#888",
    fontSize: 13,
  },
  orangeButton: {
    backgroundColor: "#fa8c16",
    borderColor: "#fa8c16",
    borderRadius: 6,
  },
  modalButtons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 10,
  },
};

export default SecuritySetting;
