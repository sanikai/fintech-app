import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Expenses() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenseList, setExpenseList] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

  // Fetch Expenses
  const fetchExpenses = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/expenses/user/${currentUser.id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch expenses");
      }

      const data = await response.json();
      setExpenseList(data);
    } catch (error) {
      console.log("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Add Expense
  const addExpense = async () => {
    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/expenses`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: currentUser.id,
            title: title,
            amount: Number(amount),
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        console.log(error);
        alert("Failed to add expense");
        return;
      }

      setTitle("");
      setAmount("");

      fetchExpenses();
    } catch (error) {
      console.log("Error adding expense:", error);
    }
  };

  // Delete Expense
  const deleteExpense = async (id) => {
    try {
      await fetch(
        `http://127.0.0.1:8000/expenses/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchExpenses();
    } catch (error) {
      console.log("Error deleting expense:", error);
    }
  };

  // Total Expense
  const totalExpense = expenseList.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold text-red-600 mb-8">
        Expense Tracker
      </h1>

      {/* Expense Form */}
      <div className="flex gap-4 mb-8">

        <select
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded-lg p-3"
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Travel">Travel</option>
          <option value="Education">Education</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Others">Others</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded-lg p-3"
        />

        <button
          onClick={addExpense}
          className="bg-red-600 hover:bg-red-700 text-white px-6 rounded-lg"
        >
          Add Expense
        </button>

      </div>

      {/* Total Expense */}
      <div className="bg-red-100 p-5 rounded-lg mb-8 shadow">
        <h2 className="text-2xl font-bold">
          Total Expense: ₹{totalExpense}
        </h2>
      </div>

      {/* Expense Table */}
      <table className="w-full border shadow">

        <thead>

          <tr className="bg-gray-200">

            <th className="border p-3">Category</th>

            <th className="border p-3">Amount</th>

            <th className="border p-3">Action</th>

          </tr>

        </thead>

        <tbody>

          {expenseList.map((expense) => (

            <tr key={expense.id}>

              <td className="border p-3">
                {expense.title}
              </td>

              <td className="border p-3">
                ₹{expense.amount}
              </td>

              <td className="border p-3">

                <button
                  onClick={() => deleteExpense(expense.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {/* Next Button */}

      <div className="mt-8">

        <button
          onClick={() => navigate("/goals")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Next → Goal Planner
        </button>

      </div>

    </div>
  );
}

export default Expenses;