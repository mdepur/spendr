import { useState } from "react";
import { p2pPayments, contacts } from "../data/mockData";
import { Send, Split, X, Check } from "lucide-react";

function SplitModal({ transaction, onClose }) {
  const [selected, setSelected] = useState([]);
  const [amount, setAmount] = useState(Math.abs(transaction.amount).toString());

  const total = parseFloat(amount) || 0;
  const count = selected.length;
  const share = count > 0 ? total / count : 0;

  function toggleContact(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Split Payment</span>
          <button className="modal-close" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="split-source">
          <div
            className="p2p-avatar"
            style={{ background: transaction.color, width: 32, height: 32, fontSize: 10 }}
          >
            {transaction.avatar}
          </div>
          <div className="split-source-info">
            <div className="split-source-name">{transaction.note}</div>
            <div className="split-source-sub">with {transaction.name}</div>
          </div>
        </div>

        <label className="split-label">Total amount</label>
        <div className="split-amount-row">
          <span className="split-currency">₹</span>
          <input
            className="split-amount-input"
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <label className="split-label">Split with</label>
        <div className="split-contacts">
          {contacts.map((c) => {
            const checked = selected.includes(c.id);
            return (
              <button
                key={c.id}
                className={`split-contact-item${checked ? " selected" : ""}`}
                onClick={() => toggleContact(c.id)}
              >
                <div className="p2p-avatar" style={{ background: c.color, width: 32, height: 32, fontSize: 10 }}>
                  {c.avatar}
                </div>
                <div className="split-contact-info">
                  <div className="split-contact-name">{c.name}</div>
                  <div className="split-contact-handle">{c.handle}</div>
                </div>
                <div className={`split-check${checked ? " active" : ""}`}>
                  {checked && <Check size={11} strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>

        {count > 0 && total > 0 && (
          <div className="split-result">
            <span className="split-result-label">Each person pays</span>
            <span className="split-result-amount">
              ₹{share.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
            <span className="split-result-sub">
              {total.toLocaleString("en-US", { minimumFractionDigits: 2 })} ÷ {count}
            </span>
          </div>
        )}

        <div className="modal-actions">
          <button className="modal-cancel" onClick={onClose}>Cancel</button>
          <button
            className="modal-confirm"
            disabled={count === 0 || total === 0}
            onClick={onClose}
          >
            <Split size={13} />
            Request Splits
          </button>
        </div>
      </div>
    </div>
  );
}

export default function P2PPayments() {
  const [splitting, setSplitting] = useState(null);

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">P2P Payments</span>
        <button className="card-action">View all</button>
      </div>

      <div className="p2p-list">
        {p2pPayments.map((p) => (
          <div className="p2p-item" key={p.id}>
            <div className="p2p-avatar" style={{ background: p.color }}>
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
            <button
              className="split-btn"
              onClick={() => setSplitting(p)}
              title="Split this payment"
            >
              <Split size={13} />
              Split
            </button>
          </div>
        ))}
      </div>

      <button className="send-btn">
        <Send size={14} />
        Send Money
      </button>

      {splitting && (
        <SplitModal transaction={splitting} onClose={() => setSplitting(null)} />
      )}
    </div>
  );
}
