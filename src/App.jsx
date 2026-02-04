import { useState } from "react";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import Transaction from "./components/Transaction";

function App() {
  const [income, setIncome] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [incomeInput, setIncomeInput] = useState("");
  const addIncome = () => {
    if (!incomeInput || Number(incomeInput) <= 0) return;
    setIncome(income + Number(incomeInput));
    setIncomeInput("");
  };

  const addTransaction = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: -Number(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
  };
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: "1rem" }}>
      <h2 style={{ textAlign: "center" }}>EXPENSE TRACKER</h2>
      <div style={{ margin: "1rem 0", display: "flex", gap: "0.5rem" }}>
        <input
          type="number"
          placeholder="Add income"
          value={incomeInput}
          onChange={(e) => setIncomeInput(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button onClick={addIncome} style={{ padding: "0.5rem 1rem" }}>
          Add Income
        </button>
      </div>
      <Balance income={income} transactions={transactions} />
      <TransactionForm
        text={text}
        setText={setText}
        amount={amount}
        setAmount={setAmount}
        addTransaction={addTransaction}
      />
      <ul style={{ marginTop: "1rem", listStyle: "none", padding: 0 }}>
        {transactions.map((t) => (
          <Transaction
            key={t.id}
            transaction={t}
            onDelete={deleteTransaction}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;