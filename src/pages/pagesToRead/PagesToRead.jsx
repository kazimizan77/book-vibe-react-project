import React, { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import {
  BarChart,
  Bar,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#FF0000"];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}
          C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
          ${x + width / 2}, ${y}
          C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${
            y + height
          } ${x + width}, ${y + height}
          Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const PagesToRead = () => {
  const { readList } = useContext(BookContext);

  if (readList.length === 0) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="bg-[#F3F3F3] rounded-3xl min-h-[500px] flex items-center justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-600">
            No read list data found
          </h2>
        </div>
      </div>
    );
  }

  const chartData = readList.map((book) => ({
    name: book.bookName,
    pages: book.totalPages,
  }));

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="bg-[#F3F3F3] rounded-3xl p-4 md:p-10">
        <div className="w-full h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 40, right: 20, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="5 5" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 14 }} interval={0} />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="pages"
                shape={<TriangleBar />}
                label={{ position: "top", fill: "#111827", fontWeight: 700 }}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PagesToRead;