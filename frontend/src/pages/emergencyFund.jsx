import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EmergencyFund() {
  const navigate = useNavigate();

  const [monthlyExpense, setMonthlyExpense] = useState("");
  const [currentFund, setCurrentFund] = useState("");

  const recommendedFund = monthlyExpense * 6;
  const gap = Math.max(recommendedFund - currentFund, 0);
  const coverage = recommendedFund > 0
    ? Math.min((currentFund / recommendedFund) * 100, 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Emergency Fund Analyzer
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block font-semibold mb-2">
                Monthly Expense
              </label>

              <input
                type="number"
                value={monthlyExpense}
                onChange={(e) =>
                  setMonthlyExpense(Number(e.target.value))
                }
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Current Emergency Fund
              </label>

              <input
                type="number"
                value={currentFund}
                onChange={(e) =>
                  setCurrentFund(Number(e.target.value))
                }
                className="w-full border rounded-lg p-3"
              />
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <Card
            title="Current Fund"
            value={currentFund}
          />

          <Card
            title="Required Fund"
            value={recommendedFund}
          />

          <Card
            title="Gap"
            value={gap}
          />

        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Emergency Fund Coverage
          </h2>

          <div className="w-full bg-gray-300 rounded-full h-6">

            <div
              className="bg-green-600 h-6 rounded-full"
              style={{
                width: `${coverage}%`
              }}
            ></div>

          </div>

          <p className="mt-3 font-semibold text-lg">
            {coverage.toFixed(1)}% Covered
          </p>

        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Financial Advice
          </h2>

          {coverage >= 100 ? (

            <div className="text-green-700">

              <h3 className="text-xl font-bold">
                Excellent!
              </h3>

              <p>
                Your emergency fund is fully prepared.
                You can cover six months of expenses.
              </p>

            </div>

          ) : (

            <div className="text-red-600">

              <h3 className="text-xl font-bold">
                Build Your Emergency Fund
              </h3>

              <p>
                You still need ₹{gap.toLocaleString()}
                {" "}to reach the recommended emergency fund.
              </p>

            </div>

          )}

        </div>

        <div className="mt-8 flex gap-4">

          <button
            onClick={() => navigate("/simulator")}
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Back to Simulator
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Dashboard
          </button>

        </div>

      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-gray-500 text-lg">
        {title}
      </h3>

      <h1 className="text-3xl font-bold mt-3">
        ₹{Number(value).toLocaleString()}
      </h1>
    </div>
  );
}
