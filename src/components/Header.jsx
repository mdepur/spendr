import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-mark">S</div>
        <span className="logo-text">Spendr</span>
      </div>

      <nav className="header-nav">
        <button className="nav-item active">Overview</button>
        <button className="nav-item">Payments</button>
        <button className="nav-item">Invest</button>
        <button className="nav-item">Analytics</button>
      </nav>

      <div className="header-right">
        <button className="notification-btn">
          <Bell size={15} />
          <span className="notif-dot" />
        </button>
        <div className="avatar">MK</div>
      </div>
    </header>
  );
}
