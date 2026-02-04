function Balance({ income = 0, transactions = [] }) {
  const totalExpenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const balance = income - totalExpenses;

  return (
    <div
      style={{
        background: "#5d9f59e1",
        padding: "1rem",
        borderRadius: "0.5rem",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        textAlign: "center",
        marginTop: "1rem",
      }}
    >
      <h3>Balance: ${balance}</h3>
      <p>
        Income: ${income} | Spent: ${totalExpenses}
      </p>
    </div>
  );
}

export default Balance;