import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Goals() {

  const navigate = useNavigate();

  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [goalList, setGoalList] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

  // Fetch Goals
  const fetchGoals = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/goals/${currentUser.id}`);

      const data = await response.json();

      setGoalList(data);

    } catch (error) {
      console.log("Error fetching goals:", error);
    }
  };

  // Load Goals
  useEffect(() => {
    fetchGoals();
  }, []);

  // Add Goal
  const addGoal = async () => {

    if (
      !goalName.trim() ||
      !targetAmount ||
      !currentAmount ||
      !targetDate
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await fetch("http://127.0.0.1:8000/goals", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          user_id: currentUser.id,
          goal_name: goalName,
          target_amount: Number(targetAmount),
          current_amount: Number(currentAmount),
          target_date: targetDate,
        }),
      });

      setGoalName("");
      setTargetAmount("");
      setCurrentAmount("");
      setTargetDate("");

      fetchGoals();

    } catch (error) {
      console.log("Error adding goal:", error);
    }
  };

  // Delete Goal
  const deleteGoal = async (id) => {

    try {

      await fetch(
        `http://127.0.0.1:8000/goals/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchGoals();

    } catch (error) {

      console.log("Error deleting goal:", error);

    }

  };

  // Calculate Progress
  const calculateProgress = (goal) => {

    if (goal.target_amount === 0) {
      return 0;
    }

    return (
      (goal.current_amount / goal.target_amount) *
      100
    );

  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold text-purple-600 mb-6">
        Goal Planner
      </h1>

      {/* Goal Form */}

      <div className="grid grid-cols-2 gap-4 mb-6">

        <input
          type="text"
          placeholder="Goal Name"
          value={goalName}
          onChange={(e) =>
            setGoalName(e.target.value)
          }
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Target Amount"
          value={targetAmount}
          onChange={(e) =>
            setTargetAmount(e.target.value)
          }
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Current Savings"
          value={currentAmount}
          onChange={(e) =>
            setCurrentAmount(e.target.value)
          }
          className="border p-2 rounded"
        />

        <input
          type="date"
          value={targetDate}
          onChange={(e) =>
            setTargetDate(e.target.value)
          }
          className="border p-2 rounded"
        />

      </div>

      <button
        onClick={addGoal}
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded mb-8"
      >
        Add Goal
      </button>

      {/* Goal Table */}

      <table className="w-full border">

        <thead>

          <tr className="bg-gray-200">

            <th className="border p-2">Goal</th>

            <th className="border p-2">Target</th>

            <th className="border p-2">Saved</th>

            <th className="border p-2">Progress</th>

            <th className="border p-2">Date</th>

            <th className="border p-2">Action</th>

          </tr>

        </thead>

        <tbody>

          {goalList.map((goal) => (

            <tr key={goal.id}>

              <td className="border p-2">
                {goal.goal_name}
              </td>

              <td className="border p-2">
                ₹{goal.target_amount}
              </td>

              <td className="border p-2">
                ₹{goal.current_amount}
              </td>

              <td className="border p-2">

                <p className="mb-2 font-semibold">
                  {calculateProgress(goal).toFixed(1)}%
                </p>

                <div className="w-full bg-gray-300 rounded-full h-4">

                  <div
                    className="bg-green-500 h-4 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        calculateProgress(goal),
                        100
                      )}%`,
                    }}
                  ></div>

                </div>

              </td>

              <td className="border p-2">
                {goal.target_date}
              </td>

              <td className="border p-2">

                <button
                  onClick={() =>
                    deleteGoal(goal.id)
                  }
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {/* Next Button */}

      <div className="mt-8 flex justify-end">

        <button
          onClick={() => navigate("/forecast")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow"
        >
          Next → Dashboard
        </button>

      </div>

    </div>
  );
}

export default Goals;