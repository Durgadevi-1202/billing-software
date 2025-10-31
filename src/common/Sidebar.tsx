import { useState, useEffect } from "react";
import {
  HomeOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { IoIosArrowDown } from "react-icons/io";
import { MdChevronRight } from "react-icons/md";
import { Link, Outlet } from "react-router-dom";
import "./Common.css";

export const SidebarLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);

  const toggleDropdown = (key: string) => {
    setOpenDropdown(prev => (prev === key ? null : key));
    setOpenSubDropdown(null); // close sub dropdowns when switching
  };

  const toggleSubDropdown = (key: string) => {
    setOpenSubDropdown(prev => (prev === key ? null : key));
  };

  const toggleSidebar = () => {
    if (window.innerWidth <= 768) setMobileOpen(!mobileOpen);
    else setCollapsed(!collapsed);
  };

  const handleMouseEnter = () => {
    if (collapsed && !mobileOpen) setHovered(true);
  };

  const handleMouseLeave = () => {
    if (collapsed && !mobileOpen) setHovered(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) setCollapsed(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={`layout ${collapsed ? "collapsed" : ""} ${
        hovered ? "hovered" : ""
      }`}
    >
      {/* Sidebar */}
      <aside
        className={`sidebar 
          ${collapsed ? "sidebar-collapsed" : ""} 
          ${hovered ? "sidebar-hovered" : ""} 
          ${mobileOpen ? "sidebar-mobile-open" : ""}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="sidebar-header">
          <div className="logo">{collapsed && !hovered ? "LP" : "Lyzoo Panel"}</div>
          <button className="toggle-btn" onClick={toggleSidebar}>
            {collapsed || mobileOpen ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
        </div>

        {/* Sidebar Menu */}
        <nav className="sidebar-menu">
          <ul>
            <li>
              <HomeOutlined />
              {(!collapsed || hovered) && (
                <Link to="/dashboard" className="menu-link">
                  <span>Dashboard</span>
                </Link>
              )}
            </li>

            {/* ⚙️ SETTINGS DROPDOWN */}
            <li className={`dropdown-item ${openDropdown === "settings" ? "open" : ""}`}>
              <div
                className={`dropdown-header ${openDropdown === "settings" ? "active" : ""}`}
                onClick={() => toggleDropdown("settings")}
              >
                <div className="dropdown-left">
                  <SettingOutlined className="menu-icon" />
                  {(!collapsed || hovered) && <span className="menu-label">Settings</span>}
                </div>

                {(!collapsed || hovered) && (
                  <div className="toggle-icon-wrap">
                    {openDropdown === "settings" ? (
                      <IoIosArrowDown style={{ fontSize: "14px", color: "gray" }} />
                    ) : (
                      <MdChevronRight style={{ fontSize: "16px", color: "gray" }} />
                    )}
                  </div>
                )}
              </div>

              {(!collapsed || hovered) && openDropdown === "settings" && (
                <ul className="dropdown-list">
                  {/* 🔹 General Setting */}
                  <li className={`sub-item ${openSubDropdown === "general" ? "open" : ""}`}>
                    <div
                      className="dropdown-sub-header"
                      onClick={() => toggleSubDropdown("general")}
                    >
                      <span>General Setting</span>
                      {openSubDropdown === "general" ? (
                        <IoIosArrowDown style={{ fontSize: "14px" }} />
                      ) : (
                        <MdChevronRight style={{ fontSize: "16px" }} />
                      )}
                    </div>
                    {openSubDropdown === "general" && (
                      <ul className="sub-dropdown-list">
                        <li>
                          <Link to="GeneralSetting">Profile</Link>
                        </li>
                        <li>
                          <Link to="SecuritySetting">Security</Link>
                        </li>
                        <li>
                          <Link to="NotificationSetting">Notification</Link>
                        </li>
                      </ul>
                    )}
                  </li>

                  {/* 🔹 Website Setting */}
                  <li className={`sub-item ${openSubDropdown === "website" ? "open" : ""}`}>
                    <div
                      className="dropdown-sub-header"
                      onClick={() => toggleSubDropdown("website")}
                    >
                      <span>Website Setting</span>
                      {openSubDropdown === "website" ? (
                        <IoIosArrowDown style={{ fontSize: "14px" }} />
                      ) : (
                        <MdChevronRight style={{ fontSize: "16px" }} />
                      )}
                    </div>
                    {openSubDropdown === "website" && (
                      <ul className="sub-dropdown-list">
                        <li>
                          <Link to="CompanySetting">Company Setting</Link>
                        </li>
                        <li>
                          <Link to="Localization">Localization</Link>
                        </li>
                        <li>
                          <Link to="Prefixes">Prefixes</Link>
                        </li>
                        <li>
                          <Link to="Preference">Preference</Link>
                        </li>
                      </ul>
                    )}
                  </li>

                  {/* 🔹 App Setting */}
                  <li className={`sub-item ${openSubDropdown === "app" ? "open" : ""}`}>
                    <div
                      className="dropdown-sub-header"
                      onClick={() => toggleSubDropdown("app")}
                    >
                      <span>App Setting</span>
                      {openSubDropdown === "app" ? (
                        <IoIosArrowDown style={{ fontSize: "14px" }} />
                      ) : (
                        <MdChevronRight style={{ fontSize: "16px" }} />
                      )}
                    </div>
                    {openSubDropdown === "app" && (
                      <ul className="sub-dropdown-list">
                        <li>
                          <Link to="InvoiceSettings">Invoice Setting</Link>
                        </li>
                        <li>
                          <Link to="InvoiceTemplates">Invoice Template</Link>
                        </li>
                        <li>
                          <Link to="PrinterSetting">Printer</Link>
                        </li>
                        {/* <li>
                          <Link to="POS">POS</Link>
                        </li> */}
                        <li>
                          <Link to="SignatureSetting">Signature</Link>
                        </li>
                      </ul>
                    )}
                  </li>

                  {/* 🔹 System Setting */}
                  <li className={`sub-item ${openSubDropdown === "system" ? "open" : ""}`}>
                    <div
                      className="dropdown-sub-header"
                      onClick={() => toggleSubDropdown("system")}
                    >
                      <span>System Setting</span>
                      {openSubDropdown === "system" ? (
                        <IoIosArrowDown style={{ fontSize: "14px" }} />
                      ) : (
                        <MdChevronRight style={{ fontSize: "16px" }} />
                      )}
                    </div>
                    {openSubDropdown === "system" && (
                      <ul className="sub-dropdown-list">
                        <li>
                          <Link to="EmailSetting">Email</Link>
                        </li>
                        <li>
                          <Link to="OtpSetting">OTP</Link>
                        </li>
                      </ul>
                    )}
                  </li>

                  {/* 🔹 Financial Setting */}
                  <li className={`sub-item ${openSubDropdown === "financial" ? "open" : ""}`}>
                    <div
                      className="dropdown-sub-header"
                      onClick={() => toggleSubDropdown("financial")}
                    >
                      <span>Financial Setting</span>
                      {openSubDropdown === "financial" ? (
                        <IoIosArrowDown style={{ fontSize: "14px" }} />
                      ) : (
                        <MdChevronRight style={{ fontSize: "16px" }} />
                      )}
                    </div>
                    {openSubDropdown === "financial" && (
                      <ul className="sub-dropdown-list">
                        {/* <li>
                          <Link to="PaymentGateway">Payment Gateway</Link>
                        </li> */}
                        <li>
                          <Link to="BankAccountSetting">Bank Account</Link>
                        </li>
                      </ul>
                    )}
                  </li>
                </ul>
              )}
            </li>

            <li>
              <LogoutOutlined />
              {(!collapsed || hovered) && <span>Logout</span>}
            </li>
          </ul>
        </nav>
      </aside>

      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)}></div>}

      <div className="main-content">
        <header className="main-header">
          <button className="toggle-btn mobile-toggle" onClick={toggleSidebar}>
            {mobileOpen ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
          <span>Header Section</span>
        </header>

        <div className="content-body">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
