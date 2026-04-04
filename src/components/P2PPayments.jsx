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
  const count = selected.length;
  const perPerson = count > 0 ? totalNum / count : 0;

  return (
    <div className="split-overlay" onClick={onClose}>
      <div className="split-modal" onClick={(e) => e.stopPropagation()}>
        <div className="split-modal-header">
          <div>
            <div className="card-title">Split Payment</div>
            <div className="split-modal-sub">{transaction.note}</div>
          </div>
          <button className="split-close-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="split-section-label">Total Amount</div>
        <div className="split-amount-input-wrap">
          <span className="split-currency">₹</span>
          <input
            className="split-amount-input"
            type="number"
            min="0"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
          />
        </div>

        <div className="split-section-label">Split with</div>
        <div className="split-contacts">
          {contacts.map((c) => {
            const isSelected = selected.includes(c.id);
            return (
              <button
                key={c.id}
                className={`split-contact-row ${isSelected ? "selected" : ""}`}
                onClick={() => toggleContact(c.id)}
              >
                <div className="p2p-avatar split-contact-avatar" style={{ background: c.color }}>
                  {c.avatar}
                </div>
                <div className="split-contact-info">
                  <div className="p2p-name">{c.name}</div>
                  <div className="p2p-note">{c.handle}</div>
                </div>
                <div className={`split-check ${isSelected ? "active" : ""}`}>
                  {isSelected && <Check size={12} />}
                </div>
              </button>
            );
          })}
        </div>

        {count > 0 && (
          <div className="split-breakdown">
            <div className="split-breakdown-title">Each person pays</div>
            {selected.map((id) => {
              const c = contacts.find((x) => x.id === id);
              return (
                <div className="split-breakdown-row" key={id}>
                  <div className="split-breakdown-name">
                    <div className="p2p-avatar split-breakdown-avatar" style={{ background: c.color }}>
                      {c.avatar}
                    </div>
                    {c.name}
                  </div>
                  <div className="split-share">
                    ₹{perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                </div>
              );
            })}
            <div className="split-breakdown-total">
              <span>Total</span>
              <span>₹{totalNum.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        )}

        <button className="send-btn" style={{ marginTop: count > 0 ? 16 : 16 }} disabled={count === 0}>
          <Send size={14} />
          {count > 0
            ? `Request ₹${perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })} from ${count} ${count === 1 ? "person" : "people"}`
            : "Select people to split"}
        </button>
      </div>
    </div>
  );
}

export default function P2PPayments() {
  const [splitTxn, setSplitTxn] = useState(null);

  return (
    <>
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
                onClick={() => setSplitTxn(p)}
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
      </div>

      {splitTxn && (
        <SplitModal transaction={splitTxn} onClose={() => setSplitTxn(null)} />
      )}
    </>
  );
}
