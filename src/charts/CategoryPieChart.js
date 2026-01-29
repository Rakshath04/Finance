import { PieChart, Pie, Tooltip, Cell } from "recharts";
import { useEffect, useState } from "react";
import API from "../services/api";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function CategoryPieChart() {
    const [data, setData] = useState([]);

    useEffect(() => {
        API.get("/category-summary")
            .then(res => setData(res.data));
    }, []);

    return (
        <PieChart width={400} height={300}>
            <Pie data={data} dataKey="totalAmount" nameKey="category" outerRadius={100}>
                {data.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip />
        </PieChart>
    );
}

export default CategoryPieChart;
