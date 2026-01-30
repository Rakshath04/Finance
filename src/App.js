import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import Reports from "./pages/Reports";
import axios from "axios";


const API = axios.create({
    baseURL: "https://finance-tracker-backend-sep2.onrender.com/api/transactions"
});

function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddTransaction />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
