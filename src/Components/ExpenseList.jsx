import ExpenseItem from "./ExpenseItem";

const ExpenseList = ({ expenses }) => {
  if (expenses.length === 0) return <p style={{color:"black", fontWeight:"bold"}}>No expenses yet.</p>;

  return (
    <>
      {expenses.map((e) => (
        <ExpenseItem key={e.id} expense={e} />
      ))}
    </>
  );
};

export default ExpenseList;
