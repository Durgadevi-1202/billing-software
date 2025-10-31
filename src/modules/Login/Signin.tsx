import { Button, Checkbox, Form, Input, message } from "antd"
import logo from "../../assets/login/logo-1.png"
import type { SigninForm } from "../../models/register.models";
import { Link, useNavigate } from "react-router-dom";

export const Signin = () => {

const [form] = Form.useForm();
const navigate = useNavigate();

const onSignin = async (values: SigninForm)=>{
 console.log("Signin Form Values:", values);
 message.success("Signin Successfully");

 setTimeout(()=>{
  navigate("/dashboard");
 })
}

  const onSigninFailed = (errorInfo: unknown) => {
    console.log("Failed:", errorInfo);
    message.error("Please fill all required fields correctly.");
  };



  return (
        <div className="register-wrapper">
      <div className="register-form-container">
        <div className="form-overlay">
          <img src={logo} alt="lyzooo logo" className="form-logo" />
          <h2 className="form-title">Sign In</h2>
          <h4 className="form-content">Access the Lyzoo panel using your email and passcode.</h4>
          <Form
            form={form}
            name="register"
            layout="vertical"
            onFinish={onSignin}
            onFinishFailed={onSigninFailed}
            className="form"
          >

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

            {/* <PasswordFeilds /> */}
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter your password!" }]}
            >
              <Input.Password
                placeholder="Password"
                suffix={
                  <i
                    className="fa-solid fa-lock"
                    style={{ color: "#000000ff", fontSize: 16 }}
                  />
                }
              />
            </Form.Item>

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
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Checkbox>Remember me</Checkbox>
                <Link to="/forgetpassword" className="forgotpassword" style={{ color: "red" }}>
                  Forgot password?
                </Link>
              </div>
            </Form.Item>


            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Signup
              </Button>
            </Form.Item>
          </Form>

          <p style={{ textAlign: "start", marginLeft: "5rem" }}>
            New on Our Platform?{" "}
            <Link to="/register" className="signin">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )

}

