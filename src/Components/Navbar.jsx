import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
      <NavLink to="/add" className={({ isActive }) => isActive ? "active" : ""}>Add Expense</NavLink>
      <NavLink to="/expenses" className={({ isActive }) => isActive ? "active" : ""}>Expenses</NavLink>
      <NavLink to="/analytics" className={({ isActive }) => isActive ? "active" : ""}>Analytics</NavLink>
    </nav>
  );
};

export default Navbar;
