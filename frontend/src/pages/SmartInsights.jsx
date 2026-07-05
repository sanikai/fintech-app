import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SmartInsights() {
  const navigate = useNavigate();

  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [goals, setGoals] = useState([]);
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser"));

  useEffect(() => {
    fetchIncome();
    fetchExpenses();
    fetchGoals();
  }, []);

  const fetchIncome = async () => {
    try {
      const res = await fetch(fetch(`http://127.0.0.1:8000/income/${currentUser.id}`));
      setIncome(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchExpenses = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/expenses/${currentUser.id}`);
      setExpenses(await res.json());
    } catch (e) { console.error(e); }
  };

  const fetchGoals = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/goals/${currentUser.id}`);
      setGoals(await res.json());
    } catch (e) { console.error(e); }
  };

  const totalIncome = income.reduce((s,i)=>s+Number(i.amount||0),0);
  const totalExpense = expenses.reduce((s,e)=>s+Number(e.amount||0),0);
  const savings = totalIncome-totalExpense;

  const emergencyRequired = totalExpense*6;
  const firstGoal = goals.length?goals[0]:null;
  const goalProgress = firstGoal && firstGoal.target_amount>0
      ? (firstGoal.current_amount/firstGoal.target_amount)*100 : 0;

  const insights = useMemo(()=>{
    const arr=[];

    const food = expenses.filter(e=>String(e.title).toLowerCase().includes("food"))
      .reduce((s,e)=>s+Number(e.amount||0),0);

    const shopping = expenses.filter(e=>String(e.title).toLowerCase().includes("shopping"))
      .reduce((s,e)=>s+Number(e.amount||0),0);

    if(totalIncome>0 && food/totalIncome>0.20){
      arr.push({color:"bg-yellow-100",title:"🍔 Food Spending",msg:`Food spending is ₹${food.toLocaleString()} (>20% of income).`});
    }

    if(shopping>5000){
      arr.push({color:"bg-red-100",title:"🛍 Shopping Alert",msg:`Shopping expenses are ₹${shopping.toLocaleString()}. Consider reducing discretionary spending.`});
    }

    if(savings>0){
      arr.push({color:"bg-green-100",title:"💰 Savings",msg:`Great! You saved ₹${savings.toLocaleString()} this month.`});
    }else{
      arr.push({color:"bg-red-100",title:"⚠ Savings",msg:"Your expenses are higher than your income."});
    }

    if(emergencyRequired>0){
      arr.push({color:"bg-blue-100",title:"🛡 Emergency Fund",msg:`Recommended emergency fund: ₹${emergencyRequired.toLocaleString()} (6 months of expenses).`});
    }

    if(firstGoal){
      arr.push({color:"bg-purple-100",title:"🎯 Goal Progress",msg:`${firstGoal.goal_name}: ${goalProgress.toFixed(1)}% completed.`});
    }

    return arr;
  },[expenses,totalIncome,savings,emergencyRequired,firstGoal,goalProgress]);

  let score=100;
  if(totalExpense>totalIncome) score-=25;
  if(goalProgress<50 && firstGoal) score-=10;
  if(emergencyRequired>savings*6) score-=15;
  if(score<0) score=0;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Smart Insights Engine</h1>

        <div className="grid md:grid-cols-4 gap-4">
          <Card title="Income" value={totalIncome}/>
          <Card title="Expense" value={totalExpense}/>
          <Card title="Savings" value={savings}/>
          <div className="bg-indigo-600 text-white rounded-xl p-5 shadow">
            <h3>Financial Score</h3>
            <h1 className="text-4xl font-bold mt-2">{score}/100</h1>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {insights.map((i,index)=>(
            <div key={index} className={`${i.color} rounded-xl p-5 shadow`}>
              <h2 className="font-bold text-xl">{i.title}</h2>
              <p className="mt-2">{i.msg}</p>
            </div>
          ))}
        </div>

        <button
          onClick={()=>navigate("/dashboard")}
          className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg">
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

function Card({title,value}){
  return(
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-gray-500">{title}</h3>
      <h1 className="text-3xl font-bold mt-2">₹{Number(value).toLocaleString()}</h1>
    </div>
  );
}
