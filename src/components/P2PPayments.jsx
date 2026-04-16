import { useState } from "react";
import { p2pPayments, contacts } from "../data/mockData";
import { Send, X, Check } from "lucide-react";

export default function P2PPayments() {
  const [splitTarget, setSplitTarget] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [totalAmount, setTotalAmount] = useState("");

  const numPeople = selectedIds.length + 1; // selected contacts + you
  const parsedAmount = parseFloat(totalAmount);
  const share =
    selectedIds.length > 0 && parsedAmount > 0
      ? parsedAmount / numPeople
      : null;

  function openSplit(payment) {
    setSplitTarget(payment);
    setSelectedIds([]);
    setTotalAmount(Math.abs(payment.amount).toString());
  }

  function closeSplit() {
    setSplitTarget(null);
  }

  function toggleContact(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function fmt(n) {
    return n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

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
                <div
                  className={`p2p-amount ${p.amount >= 0 ? "received" : "sent"}`}
                >
                  {p.amount >= 0 ? "+" : ""}₹
                  {Math.abs(p.amount).toLocaleString()}
                </div>
                <div className="p2p-date">{p.date}</div>
              </div>
              <button className="split-btn" onClick={() => openSplit(p)}>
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
        <div className="modal-overlay" onClick={closeSplit}>
          <div className="split-modal" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="split-modal-header">
              <div>
                <div className="card-title">Split Payment</div>
                <div className="split-modal-sub">
                  {splitTarget.note} · {splitTarget.name}
                </div>
              </div>
              <button className="modal-close" onClick={closeSplit}>
                <X size={16} />
              </button>
            </div>

            {/* Amount */}
            <div>
              <div className="split-section-label">Total Amount</div>
              <div className="split-amount-row">
                <span className="split-currency">₹</span>
                <input
                  className="split-amount-input"
                  type="number"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>

            {/* Contact picker */}
            <div>
              <div className="split-section-label">Split with</div>
              <div className="contact-picker">
                {contacts.map((c) => {
                  const selected = selectedIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      className={`contact-pick-item${selected ? " selected" : ""}`}
                      onClick={() => toggleContact(c.id)}
                    >
                      <div
                        className="p2p-avatar"
                        style={{
                          background: c.color,
                          width: 32,
                          height: 32,
                          fontSize: 10,
                          flexShrink: 0,
                        }}
                      >
                        {c.avatar}
                      </div>
                      <div className="contact-pick-info">
                        <div className="contact-pick-name">{c.name}</div>
                        <div className="contact-pick-handle">{c.handle}</div>
                      </div>
                      {selected && (
                        <div className="contact-pick-check">
                          <Check size={11} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Breakdown */}
            {share !== null && (
              <div className="split-breakdown">
                <div className="split-section-label">Each person pays</div>
                <div className="split-share-amount">₹{fmt(share)}</div>
                <div className="split-breakdown-list">
                  <div className="split-breakdown-item">
                    <span className="split-breakdown-name">You</span>
                    <span className="split-breakdown-val">₹{fmt(share)}</span>
                  </div>
                  {selectedIds.map((id) => {
                    const c = contacts.find((x) => x.id === id);
                    return (
                      <div className="split-breakdown-item" key={id}>
                        <span className="split-breakdown-name">{c.name}</span>
                        <span className="split-breakdown-val">
                          ₹{fmt(share)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <button
              className="send-btn"
              disabled={!share}
              style={!share ? { opacity: 0.4, cursor: "not-allowed" } : {}}
            >
              <Send size={14} />
              Request Split
            </button>
          </div>
        </div>
      )}
    </>
  );
}
