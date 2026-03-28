import { useExpense } from "../Context/ExpenseContext";
import ExpenseList from "../Components/ExpenseList";

const Expenses = () => {
  const { expenses, clearallExpenses } = useExpense();

  const handleDeleteAll = () => {
    const confirm = window.confirm(
      "Are you sure you want to delete ALL expenses?"
    );
    if (confirm) {
      clearallExpenses();
    }
  };

  return (
    <div className="page">
      <h2>All Expenses</h2>

      {expenses.length > 0 && (
        <button
          className="delete-all-btn"
          onClick={handleDeleteAll}
          style={{ marginBottom: "15px" }}
        >
          Delete All Expenses
        </button>
      )}

      <ExpenseList expenses={expenses} />
    </div>
  );
};

export default Expenses;
