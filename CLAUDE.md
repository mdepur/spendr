# Spendr

Personal finance dashboard — checking account, investment portfolio, and P2P payments.

## Stack
- React 18 + Vite
- Plain CSS with CSS variables (no Tailwind, no CSS-in-JS)
- lucide-react for icons
- recharts for charts (installed)
- Mock data only — no backend

## Structure
src/
├── data/mockData.js          # All mock data — users, transactions, contacts, portfolio
├── components/
│   ├── Header.jsx
│   ├── CheckingAccount.jsx
│   ├── Portfolio.jsx
│   └── P2PPayments.jsx
├── App.jsx                   # Layout only
└── index.css                 # All styles and CSS variables

## Conventions
- Functional components only
- All colors via CSS variables — never hardcode hex values
- Currency: `toLocaleString("en-US", { minimumFractionDigits: 2 })`
- Positive amounts → `--green`, negative → `--text-secondary`
- New UI should follow existing card/list patterns in index.css
- Modals/overlays: `--bg-card` background, `--border` border, `--radius-xl` radius