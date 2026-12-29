import MoneyTracker from "./components/MoneyTracker";
import NavBar from "./components/NavBar";
import Transactions from "./components/Transactions";
import { useState, useEffect } from "react";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("expense-tracker-transactions");
    return saved === null ? [] : JSON.parse(saved);
  });

  useEffect(() => {
    localStorage.setItem(
      "expense-tracker-transactions",
      JSON.stringify(transactions),
    );
  }, [transactions]);

  function handleAddTransaction(newTransaction) {
    setTransactions((current) => [...current, newTransaction]);
  }

  return (
    <>
      <NavBar />
      <MoneyTracker
        transactions={transactions}
        setTransactions={setTransactions}
        onAddTransaction={handleAddTransaction}
      />
      <Transactions transactions={transactions} />
    </>
  );
}

export default App;
