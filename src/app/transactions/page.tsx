"use client"; // CSR

import { Transactions } from "@/types";
import { categorySelect } from "@/types";
import { useState } from "react";
import { DeleteIcon } from "lucide-react";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transactions[]>([
    {
      id: "1",
      title: "Salary June",
      amount: 5000,
      category: "salary",
      type: "income",
      createdAt: new Date().toISOString(),
      date: "2024-06-01",
    },
    {
      id: "2",
      title: "Rent June",
      amount: 1500,
      category: "rent",
      type: "expense",
      createdAt: new Date().toISOString(),
      date: "2024-06-03",
    },
  ]);

  const category: categorySelect = {
    category: ["food", "rent", "salary", "entertainment", "other"],
  };

  const [formData, setFormData] = useState<Transactions>({
    id: "",
    title: "",
    amount: 0,
    category: "food" as "food" | "rent" | "salary" | "entertainment" | "other",
    type: "expense" as "expense" | "income",
    createdAt: new Date().toISOString(),
    date: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTransaction: Transactions = {
      id: Math.random().toString(36),
      title: formData.title,
      amount: formData.amount,
      category: formData.category,
      type: formData.type,
      createdAt: new Date().toString(),
      date: formData.date,
    };

    setTransactions([newTransaction, ...transactions]);
    setFormData({ ...formData, title: "", amount: 0 });
  };

  const DeleteTransaction = (id : string) => {
    const updatedTransactions = transactions.filter((item) => item.id !== id);
    setTransactions(updatedTransactions);
  }

  return (
    <div className="p-8 ">
      <h1 className="text-3xl font-bold mb-4">Transactions Page</h1>
      <p>
        This is the transactions page where you can view and manage your
        transactions.
      </p>

      <div className="grid grid-cols-2 gap-2 mt-3">
        <div>
          <div className="">
            <form
              onSubmit={handleSubmit}
              className="mb-10 p-6 bg-zinc-900 rounded-xl border border-gray-800 grid grid-cols-1 md:grid-cols-5 xl:grid-cols-2 gap-4 items-end"
            >
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full bg-black border border-gray-700 p-2 rounded focus:border-blue-500 outline-none"
                  placeholder="เช่น ซื้อกับข้าว"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Amount
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: Number(e.target.value) })
                  }
                  className="w-full bg-black border border-gray-700 p-2 rounded focus:border-blue-500 outline-none"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as any })
                  }
                  className="w-full bg-black border border-gray-700 p-2 rounded outline-none"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Catagory
                </label>
                <select
                  className="text-white w-full bg-black border border-gray-700 p-2 rounded outline-none "
                  value={formData.category}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      category: e.target.value as any,
                    });
                  }}
                >
                  {category.category.map((item, index) => {
                    return (
                      <option className="text-white" key={index}>
                        {item}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full bg-black border border-gray-700 p-2 rounded outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
              >
                Add Item
              </button>
            </form>
          </div>
        </div>
        <div>
          <table className="w-full mt-6 border-collapse border border-gray-200">
            <thead>
              <tr>
                <th className="text-left p-2">Title</th>
                <th className="text-left p-2">Amount</th>
                <th className="text-left p-2">Category</th>
                <th className="text-left p-2">Type</th>
                <th className="text-left p-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => {
                return (
                  <tr key={item.id}>
                    <td className="p-2">{item.title}</td>
                    <td className="p-2">{item.amount}</td>
                    <td className="p-2">{item.category}</td>
                    <td className="p-2">{item.type}</td>
                    <td className="p-2">{item.date}</td>
                    <td className="p-2">
                      <button
                      onClick={() => DeleteTransaction(item.id)}>
                        <DeleteIcon className="w-5 h-5 text-red-500" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
