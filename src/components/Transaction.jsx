function Transaction({ transaction, onDelete }) {
  return (
    <li
      style={{
        background: "#fff",
        padding: "0.5rem 1rem",
        marginBottom: "0.5rem",
        borderRadius: "0.5rem",
        display: "flex",
        justifyContent: "space-between",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <span>{transaction.text}: ${Math.abs(transaction.amount)}</span>
      <button onClick={() => onDelete(transaction.id)}>Delete</button>
    </li>
  );
}

export default Transaction;