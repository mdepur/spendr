import { useState } from "react";
import { p2pPayments, contacts } from "../data/mockData";
import { Send, Split, X, Check } from "lucide-react";

function SplitModal({ transaction, onClose }) {
  const [selected, setSelected] = useState([]);
  const [total, setTotal] = useState(Math.abs(transaction.amount).toString());

  const toggleContact = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const totalNum = parseFloat(total) || 0;
  const splitCount = selected.length;
  const perPerson = splitCount > 0 ? totalNum / splitCount : 0;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" role="dialog" aria-label="Split Payment" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="card-title">Split Payment</span>
          <button className="modal-close" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="split-source">
          <div className="p2p-avatar" style={{ background: transaction.color }}>
            {transaction.avatar}
          </div>
          <div className="p2p-info">
            <div className="p2p-name">{transaction.name}</div>
            <div className="p2p-note">{transaction.note}</div>
          </div>
        </div>

        <div className="split-amount-row">
          <label className="split-label">Total Amount</label>
          <div className="split-input-wrap">
            <span className="split-currency">₹</span>
            <input
              className="split-input"
              type="number"
              min="0"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
            />
          </div>
        </div>

        <label className="split-label">Split with</label>
        <div className="split-contacts">
          {contacts.map((c) => {
            const isSelected = selected.includes(c.id);
            return (
              <button
                key={c.id}
                className={`split-contact${isSelected ? " selected" : ""}`}
                onClick={() => toggleContact(c.id)}
              >
                <div className="p2p-avatar split-contact-avatar" style={{ background: c.color }}>
                  {c.avatar}
                </div>
                <div className="split-contact-name">{c.name.split(" ")[0]}</div>
                {isSelected && (
                  <div className="split-check">
                    <Check size={10} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {splitCount > 0 && (
          <div className="split-breakdown">
            <div className="split-breakdown-header">
              <span className="split-label">Each person owes</span>
              <span className="split-per-person">
                ₹{perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="split-breakdown-list">
              {selected.map((id) => {
                const c = contacts.find((x) => x.id === id);
                return (
                  <div key={id} className="split-breakdown-item">
                    <div className="p2p-avatar split-breakdown-avatar" style={{ background: c.color }}>
                      {c.avatar}
                    </div>
                    <span className="split-breakdown-name">{c.name}</span>
                    <span className="split-breakdown-amount">
                      ₹{perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button
          className="send-btn"
          disabled={splitCount === 0 || totalNum <= 0}
          style={{ marginTop: 16 }}
        >
          <Send size={14} />
          Request from {splitCount > 0 ? splitCount : ""} {splitCount === 1 ? "person" : "people"}
        </button>
      </div>
    </div>
  );
}

export default function P2PPayments() {
  const [splitTx, setSplitTx] = useState(null);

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
              onClick={() => setSplitTx(p)}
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

      {splitTx && (
        <SplitModal transaction={splitTx} onClose={() => setSplitTx(null)} />
      )}
    </div>
  );
}
