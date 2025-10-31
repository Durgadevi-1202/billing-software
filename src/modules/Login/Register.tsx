import { Button, Checkbox, Form, Input, message, Select } from "antd";
import countries from "world-countries";
import logo from "../../assets/login/logo-1.png";
import type { RegisterForm } from "../../models/register.models";
import { PasswordFeilds } from "./components/Passwords";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate()

  const onFinish = async (values: RegisterForm) => {
    console.log("Register Form Values:", values);

    message.success("Registration successful!", 2);

    setTimeout(() => {
      navigate("/signin");
    }, 1000);

    // try{
    //   const res = await createAccount(values);
    //   console.log("Form Submitted Successfully", res);
    //   message.success("Account Created Successfully");
    //   form.resetFields();
    // }catch(err: unknown){
    //   if (err && typeof err === "object" && "message" in err) {
    //   message.error((err as { message: string }).message);
    // } else {
    //   message.error("Failed to register. Please try again.");
    // }
    // }
  };


  const onFinishFailed = (errorInfo: unknown) => {
    console.log("Failed:", errorInfo);
    message.error("Please fill all required fields correctly.");
  };



  return (
    <div className="register-wrapper">
      <div className="register-form-container">
        <div className="form-overlay">
          <img src={logo} alt="lyzooo logo" className="form-logo" />
          <h2 className="form-title">Register</h2>
          <h4 className="form-content">Create New Account</h4>
          <Form
            form={form}
            name="register"
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            className="form"
          >
            <Form.Item
              label="Company Name"
              name="companyname"
              rules={[
                { required: true, message: "Please Enter your company name" },
              ]}
            >
              <Input
                placeholder="Company Name"
                suffix={
                  <i
                    className="fa-solid fa-building"
                    style={{ color: "#000000ff", fontSize: 16 }}
                  />
                }
              />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please Enter email address!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input
                placeholder="example@gmail.com"
                suffix={
                  <i
                    className="fa-regular fa-envelope"
                    style={{ color: "#000000ff", fontSize: 16 }}
                  />
                }
              />
            </Form.Item>

            <Form.Item
              label="Phone"
              name="phone"
              rules={[
                { required: true, message: "Please Enter phone number!" },
                {
                  pattern: /^[0-9]{10}$/,
                  message: "Please enter a valid 10-digit phone number",
                },
              ]}
            >
              <Input
                placeholder="Phone"
                suffix={
                  <i
                    className="fa-solid fa-phone"
                    style={{ color: "#000000ff", fontSize: 16 }}
                  />
                }
              />
            </Form.Item>

            <Form.Item
              label="Country"
              name="country"
              rules={[
                { required: true, message: "Please select your country!" },
              ]}
            >
              <Select
                showSearch
                placeholder={
                  <span>
                    <i
                      className="fa-solid fa-globe"
                      style={{ color: "#000000ff", marginRight: 8 }}
                    />
                    Select a country
                  </span>
                }
                optionFilterProp="label"
                filterOption={(input, option) =>
                  (option?.label as string)
                    ?.toLowerCase()
                    .includes(input.toLowerCase())
                }
                options={countries.map((country) => ({
                  label: country.name.common,
                  value: country.name.common,
                }))}
              />
            </Form.Item>

            <PasswordFeilds />

            <Form.Item
              name="agreement"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error("You must accept the terms and conditions!")
                        ),
                },
              ]}
            >
              <Checkbox>
                I agree to the{" "}
                <span style={{ color: "orange" }}>Terms & Privacy</span>
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Signup
              </Button>
            </Form.Item>
          </Form>

          <p style={{ textAlign: "start", marginLeft: "5rem" }}>
            Already have an account?{" "}
            <Link to="/signin" className="signin">
              Sign In Instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
