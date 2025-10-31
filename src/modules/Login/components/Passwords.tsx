import { Form, Input } from "antd";
import "../Login.css"

export const PasswordFeilds = () => {
  return (
    <>
      {/*Password Feild*/}
      <Form.Item
        label="Password"
        name="password"
        rules={[
          { required: true, message: "Please enter your password!" },
          { min: 6, message: "Password must be at least 6 characters long" },
        ]}
        hasFeedback
      >
        <Input.Password placeholder="Enter your password"  suffix={<i className="fa-solid fa-lock" style={{ color: "#000000ff" }} />} />
      </Form.Item>

      {/* Confirm Password Field */}
      <Form.Item
        label="Confirm Password"
        name="confirmPassword"
        dependencies={["password"]}
        hasFeedback
        rules={[
          { required: true, message: "Please confirm your password!" },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("password") === value) {
                return Promise.resolve();
              }
              return Promise.reject(
                new Error("Passwords do not match!")
              );
            },
          }),
        ]}
      >
        <Input.Password placeholder="Confirm your password" suffix={<i className="fa-solid fa-lock" style={{ color: "#000000ff" }} />} />
      </Form.Item>
    </>
  );
};
