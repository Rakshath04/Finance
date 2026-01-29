import { Card, CardContent, Typography } from "@mui/material";

function SummaryCard({ title, value }) {
    return (
        <Card sx={{ minWidth: 200 }}>
            <CardContent>
                <Typography color="textSecondary">{title}</Typography>
                <Typography variant="h5">₹ {value}</Typography>
            </CardContent>
        </Card>
    );
}

export default SummaryCard;
