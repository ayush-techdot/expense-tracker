import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./Layout/AppLayout";
import Dashboard from "./Pages/Dashboard";
import AddExpense from "./Pages/AddExpense";
import Expenses from "./Pages/Expenses";
import Analytics from "./Pages/Analytics";
import { ExpenseProvider } from "./Context/ExpenseContext";

export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: "add", element: <AddExpense /> },
        { path: "expenses", element: <Expenses /> },
        { path: "analytics", element: <Analytics /> },
      ],
    },
  ]);

  return (
    <ExpenseProvider>
      <RouterProvider router={router} />
    </ExpenseProvider>
  );
};
