import { Button } from "@mui/material";

function Reports() {
    return (
        <div style={{ padding: 20 }}>
            <Button variant="contained" href="http://localhost:8080/api/transactions/export/excel">
                Download Excel
            </Button>

            <Button variant="outlined"
                    href="http://localhost:8080/api/transactions/export/pdf?month=1&year=2026"
                    sx={{ marginLeft: 2 }}>
                Download PDF
            </Button>
        </div>
    );
}

export default Reports;
