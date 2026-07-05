import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function Forecast() {
  const navigate = useNavigate();

  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const fetchIncome = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/income/${currentUser.id}`);
      setIncome(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchExpenses = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/expenses/user/${currentUser.id}`);
      setExpenses(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchIncome();
    fetchExpenses();
  }, []);

  const totalIncome = income.reduce((t, i) => t + Number(i.amount || 0), 0);
  const totalExpense = expenses.reduce((t, e) => t + Number(e.amount || 0), 0);
  const monthlySavings = totalIncome - totalExpense;

  const oneYearForecast = monthlySavings * 12;
  const threeYearForecast = monthlySavings * 36;
  const fiveYearForecast = monthlySavings * 60;

  const forecastData = [
    { year: "Today", savings: 0 },
    { year: "1 Year", savings: oneYearForecast },
    { year: "3 Years", savings: threeYearForecast },
    { year: "5 Years", savings: fiveYearForecast },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Wealth Forecast</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Total Income" value={totalIncome} />
        <Card title="Total Expense" value={totalExpense} />
        <Card title="Monthly Savings" value={monthlySavings} />
        <Card title="Highest Forecast" value={fiveYearForecast} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <Card title="1 Year" value={oneYearForecast} />
        <Card title="3 Years" value={threeYearForecast} />
        <Card title="5 Years" value={fiveYearForecast} />
      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">Forecast Trend</h2>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="savings" stroke="#2563eb" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h2 className="text-xl font-semibold mb-3">Smart Recommendation</h2>
        {monthlySavings > 0 ? (
          <p className="text-green-700 font-medium">
            Excellent! You can save ₹{fiveYearForecast.toLocaleString()} within 5 years.
          </p>
        ) : (
          <p className="text-red-600 font-medium">
            Reduce your expenses. You are spending more than your income.
          </p>
        )}
      </div>

      <button
        onClick={() => navigate("/simulator")}
        className="mt-8 px-6 py-3 rounded bg-blue-600 text-white"
      >
        Go to Dashboard
      </button>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-2xl font-bold mt-2">₹{Number(value).toLocaleString()}</p>
    </div>
  );
}

