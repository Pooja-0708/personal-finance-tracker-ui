import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AddTransaction from "./pages/AddTransaction";
import EditTransaction from "./pages/EditTransaction";
import Reports from "./pages/Reports";
import Register from "./pages/Register";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/transactions" element={<Transactions />} />
                <Route path="/register" element={<Register />} />
                <Route path="/add" element={<AddTransaction />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/edit/:id" element={<EditTransaction />} />
            </Routes>

        </BrowserRouter>

    );

}

export default App;