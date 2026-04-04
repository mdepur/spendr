import { accountData, transactions } from "../data/mockData";

function formatAmount(amount) {
  const abs = Math.abs(amount).toLocaleString("en-US", { minimumFractionDigits: 2 });
  return amount >= 0 ? `+$${abs}` : `-$${abs}`;
}

const spendBars = [42, 58, 35, 71, 63, 80, 55, 90, 48, 76, 62, 100];

export default function CheckingAccount() {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Checking Account</span>
        <div className="account-badge">
          <span className="badge-dot" />
          {accountData.accountNumber}
        </div>
      </div>

      <div className="balance-display">
        <div className="balance-label">Available Balance</div>
        <div className="balance-amount">
          <span>$</span>
          {accountData.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </div>

        <div className="spend-bar-container">
          {spendBars.map((h, i) => (
            <div
              key={i}
              className={`spend-bar${i === spendBars.length - 1 ? " current" : ""}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="balance-meta">
          <div className="meta-item">
            <div className="meta-label">Monthly Income</div>
            <div className="meta-value income">
              +${accountData.monthlyIncome.toLocaleString()}
            </div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Monthly Spend</div>
            <div className="meta-value spend">
              -${accountData.monthlySpend.toLocaleString()}
            </div>
          </div>
          <div className="meta-item">
            <div className="meta-label">Savings Rate</div>
            <div className="meta-value">65.4%</div>
          </div>
        </div>
      </div>

      <div className="card-header" style={{ marginBottom: 12 }}>
        <span className="card-title">Recent Transactions</span>
        <button className="card-action">View all</button>
      </div>

      <div className="transactions-list">
        {transactions.map((txn) => (
          <div className="transaction-item" key={txn.id}>
            <div className="txn-icon">{txn.icon}</div>
            <div className="txn-info">
              <div className="txn-merchant">{txn.merchant}</div>
              <div className="txn-meta">{txn.category} · {txn.date}</div>
            </div>
            <div className={`txn-amount ${txn.amount >= 0 ? "positive" : "negative"}`}>
              {formatAmount(txn.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
