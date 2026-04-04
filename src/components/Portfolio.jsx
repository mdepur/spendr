import { portfolioData } from "../data/mockData";
import { TrendingUp } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Investment Portfolio</span>
        <button className="card-action">Manage</button>
      </div>

      <div className="portfolio-header-value">
        <div className="portfolio-total">
          ${portfolioData.totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </div>
        <div className="portfolio-change">
          <TrendingUp size={12} />
          +${portfolioData.dayChange.toLocaleString()} ({portfolioData.dayChangePercent}%) today
        </div>
      </div>

      <div className="card-header" style={{ marginBottom: 12 }}>
        <span className="card-title">Holdings</span>
      </div>

      <div className="holdings-list">
        {portfolioData.holdings.map((h) => (
          <div className="holding-item" key={h.symbol}>
            <div className="holding-symbol">{h.symbol}</div>
            <div className="holding-info">
              <div className="holding-name">{h.name}</div>
              <div className="holding-shares">{h.shares} shares · ${h.price.toLocaleString()}</div>
            </div>
            <div className="holding-right">
              <div className="holding-value">
                ${h.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </div>
              <div className={`holding-change ${h.change >= 0 ? "up" : "down"}`}>
                {h.change >= 0 ? "+" : ""}{h.change}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
