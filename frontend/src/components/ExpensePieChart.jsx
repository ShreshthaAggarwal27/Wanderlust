import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const ExpensePieChart = ({ expenseData }) => {
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF", "#FF1919"];

  // Filter out categories with undefined or 0 value
  const filteredExpenseData = expenseData.filter(
    (entry) => entry.value > 0 && entry.name !== undefined
  );

  return (
    <PieChart width={500} height={500}>
      <Pie
        data={filteredExpenseData} // Use filtered data
        cx="50%"
        cy="50%"
        labelLine={false}
        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(2)}%`}
        outerRadius={150}
        fill="#8884d8"
        dataKey="value"
      >
        {filteredExpenseData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
};

export default ExpensePieChart;