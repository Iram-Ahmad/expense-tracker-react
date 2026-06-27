import ExpenseChart from "./components/ExpenseChart";
import { useState, useEffect } from "react";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  // Save data to Local Storage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();

    if (!text.trim() || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };

    setTransactions([newTransaction, ...transactions]);

    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">
      <h1 className="text-4xl font-bold text-center text-white mb-6">
        💰 Expense Tracker
      </h1>

      {/* Balance Card */}
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-6 text-center">
        <h2 className="text-gray-500">Your Balance</h2>
        <h1 className="text-4xl font-bold text-indigo-600 mt-2">
          Rs {balance}
        </h1>

        <div className="flex justify-between mt-6 gap-4">
          <div className="bg-green-100 flex-1 p-4 rounded-xl">
            <p className="text-green-600 font-bold">Income</p>
            <p className="text-green-700 text-xl">+{income}</p>
          </div>

          <div className="bg-red-100 flex-1 p-4 rounded-xl">
            <p className="text-red-600 font-bold">Expense</p>
            <p className="text-red-700 text-xl">{expense}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto bg-white mt-6 p-6 rounded-2xl shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-gray-700">
          Add Transaction
        </h2>

        <form onSubmit={addTransaction}>
          <input
            className="w-full p-3 border rounded-lg mb-3 focus:ring-2 focus:ring-purple-500 outline-none"
            type="text"
            placeholder="Enter description"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <input
            className="w-full p-3 border rounded-lg mb-3 focus:ring-2 focus:ring-purple-500 outline-none"
            type="number"
            placeholder="Enter amount (+income, -expense)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg font-bold transition"
          >
            Add Transaction
          </button>
        </form>
      </div>

    <div className="max-w-2xl mx-auto bg-white mt-6 p-6 rounded-2xl shadow-2xl">
  <h2 className="text-xl font-bold mb-4 text-center">
    Expense Analysis
  </h2>

  <ExpenseChart
    income={income}
    expense={expense}
  />
</div>

      {/* History */}
      <div className="max-w-2xl mx-auto bg-white mt-6 p-6 rounded-2xl shadow-2xl">
        <h2 className="text-xl font-bold mb-4">Transaction History</h2>

        {transactions.length === 0 ? (
          <p className="text-gray-400 text-center">
            No transactions yet
          </p>
        ) : (
          transactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center p-3 mb-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <span>{t.text}</span>

              <div className="flex items-center gap-3">
                <span
                  className={
                    t.amount < 0
                      ? "text-red-500 font-bold"
                      : "text-green-500 font-bold"
                  }
                >
                  {t.amount}
                </span>

                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;