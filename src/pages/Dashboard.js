import { useEffect, useState } from "react";
import API from "../services/api";
import SummaryCard from "../components/SummaryCard";
import { Grid } from "@mui/material";
import CategoryPieChart from "../charts/CategoryPieChart";

function Dashboard() {
    const [report, setReport] = useState({});

    useEffect(() => {
        API.get("/monthly-report?month=1&year=2026")
            .then(res => setReport(res.data));
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <Grid container spacing={3}>
                <Grid item><SummaryCard title="Income" value={report.totalIncome} /></Grid>
                <Grid item><SummaryCard title="Expense" value={report.totalExpense} /></Grid>
                <Grid item><SummaryCard title="Balance" value={report.balance} /></Grid>
            </Grid>

            <CategoryPieChart />
        </div>
    );
}

export default Dashboard;
