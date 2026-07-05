import { useState, useEffect } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const [incomeList, setIncomeList] = useState([]);
  const [expenseList, setExpenseList] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

  const fetchIncome = async () => {
    try {
      const response = await fetch(
        fetch(`http://127.0.0.1:8000/income/${currentUser.id}`)
      );

      const data = await response.json();
      setIncomeList(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchExpense = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/expenses/${currentUser.id}`
      );

      const data = await response.json();
      setExpenseList(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchIncome();
    fetchExpense();
  }, []);

  const totalIncome = incomeList.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const totalExpense = expenseList.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

 // Savings
const savings = totalIncome - totalExpense;

// Savings Rate (40%)
const savingsRate =
  totalIncome > 0
    ? (savings / totalIncome) * 100
    : 0;

const savingsRateScore =
  Math.min(savingsRate, 100) * 4;

// Expense Control (25%)
const expenseRatio =
  totalIncome > 0
    ? (totalExpense / totalIncome) * 100
    : 0;

const expenseControlScore =
  Math.max(0, 100 - expenseRatio) * 2.5;

// Emergency Fund (20%)
const emergencyCoverage =
  totalExpense > 0
    ? savings / (totalExpense * 6)
    : 0;

const emergencyFundScore =
  Math.min(emergencyCoverage, 1) * 200;

// Goal Progress (Temporary)
// Replace with real goal data after integrating the Goals API
const goalProgressScore = 0;

const financialHealthScore = Math.round(
  savingsRateScore +
  expenseControlScore +
  emergencyFundScore +
  goalProgressScore
);

let status = "";

if (financialHealthScore >= 800) {
  status = "Excellent";
}
else if (financialHealthScore >= 650) {
  status = "Good";
}
else if (financialHealthScore >= 500) {
  status = "Average";
}
else {
  status = "Needs Improvement";
}
  const pieData = expenseList.map((expense) => ({
    name: expense.title,
    value: expense.amount,
  }));

  const barData = [
    {
      name: "Finance",
      Income: totalIncome,
      Expense: totalExpense,
    },
  ];

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AF19FF",
    "#FF4560",
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        Financial Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4 mb-10">

        <div className="bg-green-200 p-4 rounded shadow">
          <h2 className="font-semibold">
            Total Income
          </h2>

          <h1 className="text-3xl font-bold">
            ₹{totalIncome}
          </h1>
        </div>

        <div className="bg-red-200 p-4 rounded shadow">
          <h2 className="font-semibold">
            Total Expenses
          </h2>

          <h1 className="text-3xl font-bold">
            ₹{totalExpense}
          </h1>
        </div>

        <div className="bg-blue-200 p-4 rounded shadow">
          <h2 className="font-semibold">
            Savings
          </h2>

          <h1 className="text-3xl font-bold">
            ₹{savings}
          </h1>
        </div>

      </div>

      {/* Financial Health Score */}
<div className="bg-yellow-100 p-6 rounded shadow mb-10">

  <h2 className="text-2xl font-bold">
    Financial Health Score
  </h2>

  <h1 className="text-5xl font-bold mt-3">
    {financialHealthScore}
  </h1>

  <p className="text-xl mt-2">
    Status: {status}
  </p>

  <hr className="my-4" />

  <h3 className="text-xl font-semibold mb-2">
    Score Breakdown
  </h3>

  <p>
    Savings Rate: {Math.round(savingsRateScore)}
  </p>

  <p>
    Expense Control: {Math.round(expenseControlScore)}
  </p>

  <p>
    Emergency Fund: {Math.round(emergencyFundScore)}
  </p>

  <p>
    Goal Progress: {Math.round(goalProgressScore)}
  </p>

</div>

      {/* Expense Breakdown */}
      <div className="bg-white p-6 rounded shadow mb-10">

        <h2 className="text-2xl font-bold mb-4">
          Expense Breakdown
        </h2>

        <PieChart width={500} height={300}>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {pieData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>

      </div>

      {/* Income vs Expense */}
      <div className="bg-white p-6 rounded shadow">

        <h2 className="text-2xl font-bold mb-4">
          Income vs Expense
        </h2>

        <BarChart
          width={500}
          height={300}
          data={barData}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar
            dataKey="Income"
            fill="#82ca9d"
          />

          <Bar
            dataKey="Expense"
            fill="#ff8042"
          />
        </BarChart>

      </div>

    </div>
  );
}

export default Dashboard;