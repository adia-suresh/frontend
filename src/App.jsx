import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Artist from "./pages/Artist";
import Visitor from "./pages/Visitor";
import VisitorLogin from "./visitor/VisitorLogin";
import VisitorRegister from "./visitor/VisitorRegister";
import Home from "./pages/Home";
import Explore from "./pages/Explore";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" reverseOrder={false} toastOptions={{ className: 'glass-card text-white' }} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/visitor/login" element={<VisitorLogin />} />
        <Route path="/visitor/register" element={<VisitorRegister />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/admin/*" element={<Admin />} />
        <Route path="/artist/*" element={<Artist />} />
        <Route path="/visitor/*" element={<Visitor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;