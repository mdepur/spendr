import Header from "./components/Header";
import CheckingAccount from "./components/CheckingAccount";
import Portfolio from "./components/Portfolio";
import P2PPayments from "./components/P2PPayments";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="page-title">
          <h1>Good morning, Manoj 👋</h1>
          <p>Here's your financial overview for Friday, April 3</p>
        </div>
        <div className="dashboard-grid">
          <div className="left-column">
            <CheckingAccount />
            <P2PPayments />
          </div>
          <div className="right-column">
            <Portfolio />
          </div>
        </div>
      </main>
    </div>
  );
}
