import axios from "axios";


const API = axios.create({
    baseURL: "https://finance-tracker-backend-sep2.onrender.com/api/transactions"
});