import { useState } from "react";

export default function MoneyTracker({
  transactions,
  setTransactions,
  onAddTransaction,
}) {
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState(0);
  const [description, setDescription] = useState("");
  const [type, setType] = useState("expense");
  const [error, setError] = useState("");

  function addTransaction() {
    const numericAmount = Number(amount);

    if (!description.trim()) {
      setError("Enter a description");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid amount");
      return;
    }

    onAddTransaction({
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: numericAmount,
      type: type,
    });

    setAmount("");
    setDescription("");
    setError("");
    setShowForm(false);
  }

  function toggleTransactionForm() {
    setShowForm(true);
  }

  const totalIncome = transactions.reduce(
    (total, transaction) =>
      transaction.type === "income" ? total + transaction.amount : total,
    0,
  );

  const totalExpense = transactions.reduce(
    (total, transaction) =>
      transaction.type === "expense" ? total + transaction.amount : total,
    0,
  );

  const balance = totalIncome - totalExpense;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <main className="money-tracker">
      <div className="balance-box">
        <p className="balance-amount">Balance: {formatCurrency(balance)}</p>
        <button className="transaction-button" onClick={toggleTransactionForm}>
          Add Transactions
        </button>
      </div>

      {showForm ? (
        <div className="transaction-form">
          <input
            className="transaction-input"
            placeholder="Enter the amount"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
          <input
            className="transaction-input"
            placeholder="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <select
            className="transaction-input"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          {error && <p role="alert">{error}</p>}

          <div className="transaction-form-actions">
            <button className="transaction-button" onClick={addTransaction}>
              Add
            </button>
            <button
              className="transaction-button transaction-done-button"
              onClick={() => setShowForm(false)}
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        ""
      )}

      <div className="money-tracker-summary">
        <div className="expense-money-tracker-box">
          <p>Expense: {formatCurrency(totalExpense)}</p>
        </div>
        <div className="income-money-tracker-box">
          <p>Income: {formatCurrency(totalIncome)}</p>
        </div>
      </div>
    </main>
  );
}
