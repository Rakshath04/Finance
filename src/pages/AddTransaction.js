import { useState } from "react";
import API from "../services/api";
import { Button, TextField, MenuItem } from "@mui/material";

function AddTransaction() {
    const [data, setData] = useState({
        amount: "",
        type: "EXPENSE",
        category: "",
        date: ""
    });

    const submit = () => {
        API.post("", data).then(() => alert("Transaction Added"));
    };

    return (
        <div style={{ padding: 20 }}>
            <TextField label="Amount" fullWidth margin="normal"
                       onChange={e => setData({ ...data, amount: e.target.value })} />

            <TextField select label="Type" fullWidth margin="normal"
                       onChange={e => setData({ ...data, type: e.target.value })}>
                <MenuItem value="INCOME">Income</MenuItem>
                <MenuItem value="EXPENSE">Expense</MenuItem>
            </TextField>

            <TextField label="Category" fullWidth margin="normal"
                       onChange={e => setData({ ...data, category: e.target.value })} />

            <TextField type="date" fullWidth margin="normal"
                       onChange={e => setData({ ...data, date: e.target.value })} />

            <Button variant="contained" onClick={submit}>Save</Button>
        </div>
    );
}

export default AddTransaction;
