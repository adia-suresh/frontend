import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Artist from "./pages/Artist";
import Visitor from "./pages/Visitor";
import Curator from "./pages/Curator";
import Home from "./pages/Home";
import Explore from "./pages/Explore";

function App() {
  return (
    <BrowserRouter>
     <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/explore" element={<Explore />} />
  <Route path="/admin" element={<Admin />} />
  <Route path="/artist" element={<Artist />} />
  <Route path="/visitor" element={<Visitor />} />
  <Route path="/curator" element={<Curator />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;