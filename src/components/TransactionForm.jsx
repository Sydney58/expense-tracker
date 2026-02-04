function TransactionForm({ text, setText, amount, setAmount, addTransaction }) {
  return (
    <form
      onSubmit={addTransaction}
      style={{
        background: "#fff",
        padding: "1rem",
        borderRadius: "0.5rem",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        marginTop: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      <input
        type="text"
        placeholder="Expense name"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "0.5rem" }}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "0.5rem" }}
      />
      <button type="submit" style={{ padding: "0.5rem" }}>
        Add Expense
      </button>
    </form>
  );
}

export default TransactionForm;