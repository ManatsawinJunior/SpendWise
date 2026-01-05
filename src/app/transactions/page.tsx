import { Transactions } from "@/types";

export default function TransactionsPage() {
  const transactions: Transactions[] = [
    {
      id: "1",
      title: "Grocery Shopping",
      amount: 150,
      category: "food",
      type: "expense",
      createdAt: "2024-06-01T10:00:00Z",
      date: "2024-06-01",
    },
    {
      id: "2",
      title: "Monthly Rent",
      amount: 1200,
      category: "rent",
      type: "expense",
      createdAt: "2024-06-03T12:00:00Z",
      date: "2024-06-03",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Transactions Page</h1>
      <p>
        This is the transactions page where you can view and manage your
        transactions.
      </p>

      <div className="grid grid-cols-2 gap-2">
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
                  </tr>
                );
              })}
            </tbody>
          </table>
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
