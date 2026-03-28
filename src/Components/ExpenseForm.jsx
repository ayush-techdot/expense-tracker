import { useState } from "react";
import { useExpense } from "../Context/ExpenseContext";

const ExpenseForm = () => {
  const { addExpense } = useExpense();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const now = new Date();

    addExpense({
      id: Date.now(),
      title,
      amount: Number(amount),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
    });

    setTitle("");
    setAmount("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <button type="submit">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
