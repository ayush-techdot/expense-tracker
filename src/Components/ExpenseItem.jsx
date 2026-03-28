import { useExpense } from "../Context/ExpenseContext";

const ExpenseItem = ({ expense }) => {
  const { deleteExpense } = useExpense();

  return (
    <div className="card">
      <div>
        <strong>{expense.title}</strong> — ₹{expense.amount}
        <div style={{ fontSize: "13px", color: "", margin: "8px 0 8px 0" }}>
          {expense.date} <br /> {expense.time}
        </div>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteExpense(expense.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default ExpenseItem;
