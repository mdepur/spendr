import { useState } from "react";
import { p2pPayments, contacts } from "../data/mockData";
import { Send, Scissors, X, Check } from "lucide-react";
import {
  calculateShare,
  toggleContact,
  parseTransactionAmount,
  formatShare,
} from "../utils/splitPayment";

export default function P2PPayments() {
  const [splitModal, setSplitModal] = useState(null);
  const [selected, setSelected] = useState(new Set());
  const [amount, setAmount] = useState("");

  function openSplit(txn) {
    setSplitModal(txn);
    setSelected(new Set());
    setAmount(parseTransactionAmount(txn.amount).toString());
  }

  function closeSplit() {
    setSplitModal(null);
  }

  const total = parseFloat(amount) || 0;
  const count = selected.size;
  const share = calculateShare(total, count);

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
              <button className="split-btn" onClick={() => openSplit(p)}>
                <Scissors size={12} />
                Split
              </button>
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

      {splitModal && (
        <div className="split-overlay" onClick={closeSplit}>
          <div className="split-modal" onClick={(e) => e.stopPropagation()}>
            <div className="split-modal-header">
              <div>
                <div className="split-modal-title">Split Payment</div>
                <div className="split-modal-sub">{splitModal.note}</div>
              </div>
              <button className="split-close" onClick={closeSplit}>
                <X size={16} />
              </button>
            </div>

            <div className="split-amount-row">
              <div className="split-label">Total amount</div>
              <div className="split-amount-input-wrap">
                <span className="split-currency">₹</span>
                <input
                  className="split-amount-input"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="split-label">Select contacts</div>
            <div className="split-contacts">
              {contacts.map((c) => {
                const isSelected = selected.has(c.id);
                return (
                  <div
                    key={c.id}
                    className={`split-contact-item${isSelected ? " selected" : ""}`}
                    onClick={() => setSelected((prev) => toggleContact(prev, c.id))}
                  >
                    <div
                      className="p2p-avatar"
                      style={{ background: c.color, width: 34, height: 34, fontSize: 11 }}
                    >
                      {c.avatar}
                    </div>
                    <div className="split-contact-info">
                      <div className="p2p-name">{c.name}</div>
                      <div className="p2p-note">{c.handle}</div>
                    </div>
                    <div className={`split-check${isSelected ? " active" : ""}`}>
                      {isSelected && <Check size={11} />}
                    </div>
                  </div>
                );
              })}
            </div>

            {count > 0 && (
              <div className="split-share-row">
                <span className="split-share-label">Each person pays</span>
                <span className="split-share-amount">
                  ₹{formatShare(share)}
                </span>
              </div>
            )}

            <div className="split-actions">
              <button className="split-cancel-btn" onClick={closeSplit}>
                Cancel
              </button>
              <button
                className="split-confirm-btn"
                disabled={count === 0 || total === 0}
                onClick={closeSplit}
              >
                <Scissors size={13} />
                Split{count > 0 ? ` with ${count}` : ""}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
