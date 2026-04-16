import { useState } from "react";
import { p2pPayments, contacts } from "../data/mockData";
import { Send, Split, X, Check } from "lucide-react";

function SplitModal({ transaction, onClose }) {
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [totalAmount, setTotalAmount] = useState(
    Math.abs(transaction.amount).toString()
  );

  const parsed = parseFloat(totalAmount) || 0;
  const count = selectedIds.size;
  const perPerson = count > 0 ? parsed / count : 0;

  function toggleContact(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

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

        <div className="split-amount-row">
          <label className="split-label">Total amount</label>
          <div className="split-amount-input-wrap">
            <span className="split-currency">₹</span>
            <input
              className="split-amount-input"
              type="number"
              min="0"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
            />
          </div>
        </div>

        <div className="split-label" style={{ marginBottom: 10 }}>
          Pick contacts
        </div>
        <div className="split-contacts-list">
          {contacts.map((c) => {
            const selected = selectedIds.has(c.id);
            return (
              <button
                key={c.id}
                className={`split-contact-item${selected ? " selected" : ""}`}
                onClick={() => toggleContact(c.id)}
              >
                <div
                  className="p2p-avatar"
                  style={{ background: c.color, width: 34, height: 34, fontSize: 11 }}
                >
                  {c.avatar}
                </div>
                <div className="split-contact-info">
                  <div className="p2p-name" style={{ fontSize: 13 }}>{c.name}</div>
                  <div className="p2p-note">{c.handle}</div>
                </div>
                {selected && (
                  <div className="split-check">
                    <Check size={12} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {count > 0 && parsed > 0 && (
          <div className="split-breakdown">
            <div className="split-breakdown-label">
              Split {count} {count === 1 ? "way" : "ways"}
            </div>
            <div className="split-breakdown-list">
              {[...selectedIds].map((id) => {
                const c = contacts.find((x) => x.id === id);
                return (
                  <div key={id} className="split-breakdown-item">
                    <div
                      className="p2p-avatar"
                      style={{ background: c.color, width: 26, height: 26, fontSize: 9 }}
                    >
                      {c.avatar}
                    </div>
                    <span className="split-breakdown-name">{c.name}</span>
                    <span className="split-breakdown-share">
                      ₹{perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="split-actions">
          <button className="split-cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            className="split-confirm-btn"
            disabled={count === 0 || parsed <= 0}
            onClick={onClose}
          >
            <Split size={14} />
            Confirm Split
          </button>
        </div>
      </div>
    </div>
  );
}

export default function P2PPayments() {
  const [splitTxn, setSplitTxn] = useState(null);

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
              onClick={() => setSplitTxn(p)}
              title="Split payment"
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

      {splitTxn && (
        <SplitModal transaction={splitTxn} onClose={() => setSplitTxn(null)} />
      )}
    </div>
  );
}
