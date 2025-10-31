import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

interface PaymentOption {
  id: number;
  name: string;
  description: string;
  img: string;
  connected: boolean;
}

const paymentOptions: PaymentOption[] = [
  {
    id: 1,
    name: "PayPal",
    description: "PayPal is the faster, safer way to send and receive money.",
    img: "assets/img/icons/payment-icon-01.svg",
    connected: true,
  },
  {
    id: 2,
    name: "Stripe",
    description:
      "APIs to accept cards, manage subscriptions, send money.",
    img: "assets/img/icons/payment-icon-02.svg",
    connected: false,
  },
  {
    id: 3,
    name: "Braintree",
    description:
      "Braintree offers more fraud protection and security features.",
    img: "assets/img/icons/payment-icon-03.svg",
    connected: false,
  },
  {
    id: 4,
    name: "Razorpay",
    description: "Razorpay is India’s all-in-one payment solution.",
    img: "assets/img/icons/payment-icon-04.svg",
    connected: false,
  },
  {
    id: 5,
    name: "Authorize.Net",
    description: "Works stably and reliably and features are valuable.",
    img: "assets/img/icons/payment-icon-05.svg",
    connected: true,
  },
  {
    id: 6,
    name: "Western Union",
    description:
      "Allows sending international money transfers quickly.",
    img: "assets/img/icons/payment-icon-06.svg",
    connected: false,
  },
  {
    id: 7,
    name: "Skrill",
    description:
      "Provide payment solution to individuals to make payments.",
    img: "assets/img/icons/payment-icon-07.svg",
    connected: true,
  },
  {
    id: 8,
    name: "Google Pay",
    description:
      "Replaces physical cards and cash with private and secure options.",
    img: "assets/img/icons/payment-icon-08.svg",
    connected: false,
  },
  {
    id: 9,
    name: "Wise",
    description:
      "Fast, Low-Cost Solution for your International Business.",
    img: "assets/img/icons/payment-icon-09.svg",
    connected: false,
  },
  {
    id: 10,
    name: "Venmo",
    description:
      "Online payment platform that enables you to send & receive money.",
    img: "assets/img/icons/payment-icon-10.svg",
    connected: false,
  },
  {
    id: 11,
    name: "Paytm",
    description: "Paytm stands for Pay through mobile.",
    img: "assets/img/icons/payment-icon-11.svg",
    connected: true,
  },
  {
    id: 12,
    name: "Midtrans",
    description:
      "Midtrans provides the maximum number of payment methods.",
    img: "assets/img/icons/payment-icon-12.svg",
    connected: false,
  },
  {
    id: 13,
    name: "PyTorchPay",
    description:
      "A secure network through which your customers transfer funds.",
    img: "assets/img/icons/payment-icon-13.svg",
    connected: false,
  },
  {
    id: 14,
    name: "Direct Bank Transfer",
    description:
      "Direct transfer of funds from one bank account into another.",
    img: "assets/img/icons/payment-icon-14.svg",
    connected: true,
  },
  {
    id: 15,
    name: "Cash on Delivery",
    description:
      "Indicating that goods must be paid for at the time of delivery.",
    img: "assets/img/icons/payment-icon-15.svg",
    connected: false,
  },
];

const PaymentCard: React.FC<{
  option: PaymentOption;
  onToggle: (id: number) => void;
}> = ({ option, onToggle }) => {
  return (
    <div className="col-xxl-4 col-xl-6 col-lg-12 col-md-6 d-flex mb-4">
      <div className="card flex-fill shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-column align-items-start">
            <div className="d-flex align-items-center justify-content-between w-100 mb-2">
              <img src={option.img} alt={option.name} width={40} height={40} />
              <span
                className={`badge ${
                  option.connected
                    ? "bg-outline-success text-success border-success"
                    : "border text-dark"
                }`}
              >
                {option.connected ? "Connected" : "Not connected"}
              </span>
            </div>
            <p className="mb-3 small text-muted">{option.description}</p>
          </div>

          <div className="d-flex align-items-center justify-content-between border-top pt-3">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => alert(`${option.name} integration clicked`)}
            >
              <i className="ti ti-tool me-2"></i>
              {option.connected ? "View Integration" : "Connect"}
            </button>

            <div className="form-check form-switch ms-2">
              <input
                type="checkbox"
                className="form-check-input"
                id={`toggle-${option.id}`}
                checked={option.connected}
                onChange={() => onToggle(option.id)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PaymentGateway: React.FC = () => {
  const [payments, setPayments] = useState<PaymentOption[]>(paymentOptions);

  const handleToggle = (id: number) => {
    setPayments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, connected: !item.connected } : item
      )
    );
  };

  return (
    <div className="card flex-fill mb-0">
      <div className="card-header">
        <h4 className="fw-bold mb-0">Payment Gateway</h4>
      </div>

      <div className="card-body pb-0">
        <div className="row">
          {payments.map((option) => (
            <PaymentCard
              key={option.id}
              option={option}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;
