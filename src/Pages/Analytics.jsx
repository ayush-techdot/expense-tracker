import { useExpense } from "../Context/ExpenseContext";

const Analytics = () => {
  const { expenses } = useExpense();
  const total = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="page">
      <h2>Analytics</h2>
      <div className="total">Total Spent: ₹{total}</div>
      <p style={{color:"black", fontSize:"20px"}}>Number of Expenses: {expenses.length}</p>
    </div>
  );
};

export default Analytics;
