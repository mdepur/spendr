import { useState } from "react";
import { X, Check, Scissors } from "lucide-react";
import { contacts } from "../data/mockData";
import { calculateShare, formatShare, canSplit } from "../utils/splitPayment";

export default function SplitPaymentModal({ transaction, onClose }) {
  const [selected, setSelected] = useState([]);
  const [amount, setAmount] = useState(
    transaction ? Math.abs(transaction.amount).toString() : ""
  );

  const toggleContact = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const total = parseFloat(amount);
  const share = canSplit(amount, selected.length)
    ? calculateShare(total, selected.length)
    : null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title-row">
            <Scissors size={14} className="modal-title-icon" />
            <span className="modal-title">Split Payment</span>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={15} />
          </button>
        </div>

        {/* Transaction context */}
        {transaction && (
          <div className="split-context">
            <div className="p2p-avatar" style={{ background: transaction.color }}>
              {transaction.avatar}
            </div>
            <div className="p2p-info">
              <div className="p2p-name">{transaction.name}</div>
              <div className="p2p-note">{transaction.note}</div>
            </div>
            <div className="split-context-amount">
              ₹{Math.abs(transaction.amount).toLocaleString("en-IN")}
            </div>
          </div>
        )}

        {/* Amount input */}
        <div className="split-section">
          <label className="split-label">Total Amount</label>
          <div className="split-amount-row">
            <span className="split-currency">₹</span>
            <input
              type="number"
              className="split-input"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        {/* Contact picker */}
        <div className="split-section">
          <label className="split-label">Split with</label>
          <div className="split-contacts">
            {contacts.map((c) => (
              <div
                key={c.id}
                className={`split-contact${selected.includes(c.id) ? " selected" : ""}`}
                onClick={() => toggleContact(c.id)}
              >
                <div className="p2p-avatar" style={{ background: c.color }}>
                  {c.avatar}
                </div>
                <div className="p2p-info">
                  <div className="p2p-name">{c.name}</div>
                  <div className="p2p-note">{c.handle}</div>
                </div>
                <div className="split-check">
                  {selected.includes(c.id) && <Check size={11} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Share breakdown */}
        {share !== null && (
          <div className="split-breakdown">
            <div className="split-breakdown-meta">
              {selected.length + 1} people · ₹{total.toLocaleString("en-IN")} total
            </div>
            <div className="split-breakdown-each">
              <span className="split-breakdown-label">Each pays</span>
              <span className="split-breakdown-amount">{formatShare(share)}</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="split-actions">
          <button className="split-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="split-confirm"
            disabled={!share}
            onClick={onClose}
          >
            <Scissors size={13} />
            Send Requests
          </button>
        </div>
      </div>
    </div>
  );
}
