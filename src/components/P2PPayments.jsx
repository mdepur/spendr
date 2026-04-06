import { useState } from "react";
import { p2pPayments, contacts } from "../data/mockData";
import { Send, Split, X, Check } from "lucide-react";
import { parseAmount, calcPerPerson, toggleContact, canSubmit } from "../utils/splitPayment";

function SplitModal({ transaction, onClose }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [totalAmount, setTotalAmount] = useState(
    Math.abs(transaction.amount).toString()
  );

  const parsed = parseAmount(totalAmount);
  const count = selectedIds.length;
  const perPerson = calcPerPerson(parsed, count);

  function handleToggle(id) {
    setSelectedIds((prev) => toggleContact(prev, id));
  }

  return (
    <div className="split-overlay" onClick={onClose}>
      <div className="split-modal" onClick={(e) => e.stopPropagation()}>
        <div className="split-modal-header">
          <div>
            <div className="card-title">Split Payment</div>
            <div className="split-txn-ref">{transaction.note}</div>
          </div>
          <button className="split-close-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="split-field">
          <label className="split-label">Total Amount</label>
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

        <div className="split-field">
          <label className="split-label">Pick Contacts</label>
          <div className="split-contacts-list">
            {contacts.map((c) => {
              const selected = selectedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  className={`split-contact-item ${selected ? "selected" : ""}`}
                  onClick={() => handleToggle(c.id)}
                >
                  <div className="p2p-avatar split-contact-avatar" style={{ background: c.color }}>
                    {c.avatar}
                  </div>
                  <div className="split-contact-info">
                    <div className="p2p-name">{c.name}</div>
                    <div className="p2p-note">{c.handle}</div>
                  </div>
                  <div className={`split-check ${selected ? "visible" : ""}`}>
                    <Check size={12} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {count > 0 && (
          <div className="split-breakdown">
            <div className="split-breakdown-header">
              <span className="card-title">Each Person Owes</span>
              <span className="split-per-person">
                ₹{perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="split-shares-list">
              {selectedIds.map((id) => {
                const c = contacts.find((x) => x.id === id);
                return (
                  <div key={id} className="split-share-row">
                    <div className="p2p-avatar split-share-avatar" style={{ background: c.color }}>
                      {c.avatar}
                    </div>
                    <span className="split-share-name">{c.name}</span>
                    <span className="split-share-amount">
                      ₹{perPerson.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button className="send-btn split-send-btn" disabled={!canSubmit(parsed, count)}>
          <Send size={14} />
          Request from {count} {count === 1 ? "person" : "people"}
        </button>
      </div>
    </div>
  );
}

export default function P2PPayments() {
  const [splitTarget, setSplitTarget] = useState(null);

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
                onClick={() => setSplitTarget(p)}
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

      {splitTarget && (
        <SplitModal transaction={splitTarget} onClose={() => setSplitTarget(null)} />
      )}
    </>
  );
}
