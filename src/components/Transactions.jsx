import { useState } from "react";

export default function Transactions({ transactions }) {
  const [searchTerm, setSearchTerm] = useState("");

  const query = searchTerm.trim().toLowerCase();

  const filteredTransactions = transactions.filter(
    (transaction) =>
      transaction.description.toLowerCase().includes(query) ||
      String(transaction.amount).includes(query),
  );

  return (
    <section className="transactions">
      <h2 className="transactions-title">Transactions</h2>
      <input
        className="transactions-search"
        placeholder="Search transactions"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      {filteredTransactions.length === 0 && <div>No transactions</div>}

      {filteredTransactions.map((transaction) => (
        <div className="transaction-list" key={transaction.id}>
          {transaction.type === "income" ? (
            <div className="transaction-row income-transaction">
              <p>{transaction.description}</p>
              <p>${transaction.amount}</p>
            </div>
          ) : (
            <div className="transaction-row expense-transaction">
              <p>{transaction.description}</p>
              <p>${transaction.amount}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
