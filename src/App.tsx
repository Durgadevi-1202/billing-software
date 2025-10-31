import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "antd/dist/reset.css";
import { Forgotpassword } from "./modules/Login/Forgotpassword";
import { Register } from "./modules/Login/Register";
import { Signin } from "./modules/Login/Signin";
import { Dashboard } from "./modules/Dashboards/Dashboard";
import { SidebarLayout } from "./common/Sidebar";

import SecuritySetting from "./components/setting/securitySetting";
import NotificationSetting from "./components/setting/notificationSetting";
import CompanySetting from "./components/setting/companySetting";
import GeneralSetting from "./components/setting/generalSetting";
import ProfileList from "./components/setting/profileList";
import CompanyList from "./components/setting/companyList";
import Localization from "./components/setting/localization";
import Prefixes from "./components/setting/prefixes";
import Preference from "./components/setting/preferences";
import InvoiceSettings from "./components/setting/invoiceSetting";
import InvoiceTemplates from "./components/setting/invoicestemplates";
import PrinterSetting from "./components/setting/printersetting";
import SignatureSetting from "./components/setting/signature";
import EmailSettings from "./components/setting/emailSetting";
import OTPSettings from "./components/setting/otpSetting";
import PaymentGateway from "./components/setting/paymentGateway";
import BankAccountSetting from "./components/setting/bankaccounts";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Routes */}
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/forgetpassword" element={<Forgotpassword />} />

        {/* Sidebar Routes */}
        <Route element={<SidebarLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/generalsetting" element={<GeneralSetting />} />
          <Route path="/securitysetting" element={<SecuritySetting />} />
          <Route path="/notificationsetting" element={<NotificationSetting />} />
          <Route path="/companysetting" element={<CompanySetting />} />
          <Route path="/profilelist" element={<ProfileList />} /> 
          <Route path="/companylist" element={<CompanyList/>} />
          <Route path="/localization" element={<Localization/>} />
          <Route path="/prefixes" element={<Prefixes/>} />
          <Route path="/preference" element={<Preference/>} />
          <Route path="/invoicesettings" element={<InvoiceSettings/>} />
          <Route path="/invoicetemplates" element={<InvoiceTemplates/>} />
          <Route path="/printersetting" element={<PrinterSetting/>} />
          <Route path="/signaturesetting" element={<SignatureSetting />} />
          <Route path="/emailsetting" element={<EmailSettings/>} />
          <Route path="/OTPSetting" element={<OTPSettings/>} />
           <Route path="/paymentGateway" element={<PaymentGateway/>} />
          
            <Route path="/bankaccountsetting" element={< BankAccountSetting/>} />








        </Route>
      </Routes>
    </Router>
  );
}

export default App;
