import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useExpense } from "../Context/ExpenseContext";

const Dashboard = () => {
  const { expenses } = useExpense();
  const navigate = useNavigate();

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const todayDate = now.toLocaleDateString();
  const todayTime = now.toLocaleTimeString();
  const todayDay = now.toLocaleDateString("en-US", { weekday: "long" });

  let highestExpense = null;
  let lowestExpense = null;

  if (expenses.length > 0) {
    highestExpense = expenses.reduce((max, e) =>
      e.amount > max.amount ? e : max
    );
    lowestExpense = expenses.reduce((min, e) =>
      e.amount < min.amount ? e : min
    );
  }

  return (
    <div className="page">
      <h2>Dashboard</h2>

      <div style={{ color: "black", marginBottom: "10px" , fontSize:"20px", fontWeight:"bolder" }}>
        {todayDay} <br /> {todayDate} <br /> {todayTime}
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button className="nav-btn" onClick={() => navigate("/add")}>
          Add Expense
        </button>
        <button className="nav-btn" onClick={() => navigate("/expenses")}>
          All Expenses
        </button>
        <button className="nav-btn" onClick={() => navigate("/analytics")}>
          Analytics
        </button>
      </div>

      {expenses.length === 0 ? (
        <p style={{color:"black", fontWeight:"bold"}}>No expenses added yet.</p>
      ) : (
        <>
          <div className="card">
            <strong>Highest Expense</strong>
            <p>
              {highestExpense.title} — ₹{highestExpense.amount}
            </p>
          </div>

          <div className="card">
            <strong>Lowest Expense</strong>
            <p>
              {lowestExpense.title} — ₹{lowestExpense.amount}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
