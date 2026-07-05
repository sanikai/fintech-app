import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Income() {

  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [incomeList, setIncomeList] = useState([]);

  // Fetch Income Data
  const fetchIncome = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/income/${currentUser.id}`
      );

      const data = await response.json();

      setIncomeList(data);
    } catch (error) {
      console.log("Error fetching income:", error);
    }
  };

  // Add Income
  const addIncome = async () => {

    if (!source.trim() || !amount) {
      alert("Please fill Income Source and Amount");
      return;
    }

    try {
      await fetch(
        "http://127.0.0.1:8000/income",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: currentUser.id,
            source,
            amount: Number(amount),
            date: new Date().toISOString().split("T")[0],
          }),
        }
      );

      setSource("");
      setAmount("");

      fetchIncome();

    } catch (error) {
      console.log("Error adding income:", error);
    }
  };

  // Delete Income
  const deleteIncome = async (id) => {
    try {
      await fetch(
        `http://127.0.0.1:8000/income/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchIncome();

    } catch (error) {
      console.log("Error deleting income:", error);
    }
  };

  // Load Income Data
  useEffect(() => {
    fetchIncome();
  }, []);

  // Calculate Total Income
  const totalIncome = incomeList.reduce(
    (total, income) => total + income.amount,
    0
  );

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6 text-green-600">
        Income Tracker
      </h1>

      {/* Income Form */}
      <div className="flex gap-3 mb-6">

        <input
          type="text"
          placeholder="Income Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={addIncome}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Income
        </button>

      </div>

      {/* Total Income Card */}
      <div className="bg-green-100 p-4 rounded mb-6">
        <h2 className="text-xl font-semibold">
          Total Income: ₹{totalIncome}
        </h2>
      </div>

      {/* Income Table */}
      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Source</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        {/* <tbody>

          {incomeList.map((income) => (
            <tr key={income.id}>

              <td className="border p-2">
                {income.source}
              </td>

              <td className="border p-2">
                ₹{income.amount}
              </td>

              <td className="border p-2">
                {income.date}
              </td>

              <td className="border p-2">
                <button
                  onClick={() => deleteIncome(income.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody> */}
        <tbody>

          {incomeList.length === 0 ? (

            <tr>
              <td
                colSpan="4"
                className="border p-6 text-center text-gray-500"
              >
                No income added yet. Add your first income source.
              </td>
            </tr>

          ) : (

            incomeList.map((income) => (
              <tr key={income.id}>

                <td className="border p-2">
                  {income.source}
                </td>

                <td className="border p-2">
                  ₹{income.amount}
                </td>

                <td className="border p-2">
                  {income.date}
                </td>

                <td className="border p-2">
                  <button
                    onClick={() => deleteIncome(income.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))

          )}

        </tbody>

      </table>

      {/* Next Button */}
      <div className="mt-6">
        <button
          onClick={() => navigate("/expenses")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Next → Expense Tracker
        </button>
      </div>

    </div>
  );
}

export default Income;