import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import LoginForm from "./compnets/LoginForm";
import Home from "./pages/home";
import Food from "./pages/food";
import Drink from "./pages/drink";

const navClass = ({ isActive }) =>
  isActive
    ? "px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold"
    : "px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200";

export default function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-slate-50 flex flex-col items-center p-8 gap-6">
        <nav className="flex flex-wrap gap-2">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/food" className={navClass}>
            Food
          </NavLink>
          <NavLink to="/drink" className={navClass}>
            Drink
          </NavLink>
          <NavLink to="/login" className={navClass}>
            Login
          </NavLink>
        </nav>

        <h1 className="text-3xl font-bold text-slate-900">React 3</h1>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/food" element={<Food />} />
          <Route path="/drink" element={<Drink />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}