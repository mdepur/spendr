import { p2pPayments } from "../data/mockData";
import { Send } from "lucide-react";

export default function P2PPayments() {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">P2P Payments</span>
        <button className="card-action">View all</button>
      </div>

      <div className="p2p-list">
        {p2pPayments.map((p) => (
          <div className="p2p-item" key={p.id}>
            <div
              className="p2p-avatar"
              style={{ background: p.color }}
            >
              {p.avatar}
            </div>
            <div className="p2p-info">
              <div className="p2p-name">{p.name}</div>
              <div className="p2p-note">{p.note}</div>
            </div>
            <div className="p2p-right">
              <div className={`p2p-amount ${p.amount >= 0 ? "received" : "sent"}`}>
                {p.amount >= 0 ? "+" : ""}₹{Math.abs(p.amount).toLocaleString()}
              </div>
              <div className="p2p-date">{p.date}</div>
            </div>
          </div>
        ))}
      </div>

      <button className="send-btn">
        <Send size={14} />
        Send Money
      </button>
    </div>
  );
}
