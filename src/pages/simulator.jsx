import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Simulator() {
  const navigate = useNavigate();
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [currentSavings, setCurrentSavings] = useState("");

  const monthlySavings = income - expense;
  const oneYear = currentSavings + monthlySavings * 12;
  const threeYears = currentSavings + monthlySavings * 36;
  const fiveYears = currentSavings + monthlySavings * 60;
  const remainingGoal = Math.max(goalAmount - currentSavings,0);
  const monthsToGoal = monthlySavings>0 ? Math.ceil(remainingGoal/monthlySavings) : "Not Possible";

  const recommendation = () => {
    if(monthlySavings<=0) return "⚠️ Your expenses exceed your income.";
    if(monthlySavings>=30000) return "🎉 Excellent! You're saving consistently.";
    return "💡 Increase savings to reach your goal faster.";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-purple-700 text-center mb-8">
        What-If Financial Simulator
      </h1>

      <div className="grid md:grid-cols-2 gap-6 mb-8">

  {/* Monthly Income */}
  <div>
    <label className="block text-lg font-semibold mb-2 text-gray-700">
      💰 Monthly Income
    </label>

    <input
      type="number"
      value={income}
      onChange={(e) => setIncome(Number(e.target.value))}
      className="border p-3 rounded w-full"
      placeholder="Enter Monthly Income"
    />
  </div>

  {/* Monthly Expense */}
  <div>
    <label className="block text-lg font-semibold mb-2 text-gray-700">
      💳 Monthly Expense
    </label>

    <input
      type="number"
      value={expense}
      onChange={(e) => setExpense(Number(e.target.value))}
      className="border p-3 rounded w-full"
      placeholder="Enter Monthly Expense"
    />
  </div>

  {/* Goal Amount */}
  <div>
    <label className="block text-lg font-semibold mb-2 text-gray-700">
      🎯 Goal Amount
    </label>

    <input
      type="number"
      value={goalAmount}
      onChange={(e) => setGoalAmount(Number(e.target.value))}
      className="border p-3 rounded w-full"
      placeholder="Enter Goal Amount"
    />
  </div>

  {/* Current Savings */}
  <div>
    <label className="block text-lg font-semibold mb-2 text-gray-700">
      🏦 Current Savings
    </label>

    <input
      type="number"
      value={currentSavings}
      onChange={(e) => setCurrentSavings(Number(e.target.value))}
      className="border p-3 rounded w-full"
      placeholder="Enter Current Savings"
    />
  </div>

</div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-100 p-5 rounded"><h2 className="font-bold">Monthly Savings</h2><p>₹{monthlySavings}</p></div>
        <div className="bg-green-100 p-5 rounded"><h2 className="font-bold">1 Year</h2><p>₹{oneYear}</p></div>
        <div className="bg-yellow-100 p-5 rounded"><h2 className="font-bold">3 Years</h2><p>₹{threeYears}</p></div>
        <div className="bg-purple-100 p-5 rounded"><h2 className="font-bold">5 Years</h2><p>₹{fiveYears}</p></div>
      </div>

      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-2xl font-bold mb-3">Goal Completion</h2>
        <p>Remaining Goal: ₹{remainingGoal}</p>
        <p>Estimated Months: {monthsToGoal}</p>
      </div>

      <div className="bg-indigo-100 p-6 rounded shadow mb-6">
        <h2 className="text-2xl font-bold mb-3">Recommendation</h2>
        <p>{recommendation()}</p>
      </div>

      <div className="flex justify-end">
        <button onClick={()=>navigate("/dashboard")} className="bg-purple-700 text-white px-6 py-3 rounded">
          Next → Dashboard
        </button>
      </div>
    </div>
  );
}

export default Simulator;
