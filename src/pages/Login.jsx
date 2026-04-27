import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import toast from "react-hot-toast";

function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    if (role === "visitor") {
      navigate("/visitor/login");
    }
  }, [role, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!role) return toast.error("Please select a role");
    if (!username) return toast.error("Please enter your username");
    if (!password) return toast.error("Please enter your password");

    setIsLoading(true);
    try {
      const response = await axios.post("/auth/login", {
        login: username, 
        password,
        role: `ROLE_${role.toUpperCase()}`
      });

      if (response.data && response.data.token) {
        localStorage.setItem("token", response.data.token);
        
        login({
          token: response.data.token,
          role: response.data.role,
          user: response.data.user
        });

        toast.success(`Welcome to CanvasVault, ${username}!`);

        const returnedRole = response.data.role?.replace("ROLE_", "");
        if (returnedRole === "ADMIN") navigate("/admin");
        else if (returnedRole === "ARTIST") navigate("/artist");
      }
    } catch (err) {
      toast.error(err.response?.data || "Invalid credentials");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover -z-20">
        <source src="/starrynight.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-[#1f1437]/70 to-black/80 -z-10" />

      <Navbar />

      <div className="w-full max-w-md p-8 glass-card rounded-[2rem] flex flex-col gap-6 mt-16 animate-fade-in-up">
        <div className="text-center">
          <span className="inline-block bg-amber-400/20 text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-4 border border-amber-400/30">
            STAFF PORTAL
          </span>
          <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
          <p className="text-sm text-gray-300">
            Sign in to manage your gallery workspace
          </p>
        </div>

        <form className="flex flex-col gap-4">
          <select
            className="input-field cursor-pointer font-medium"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="" disabled>Select your role</option>
            <option value="admin">Admin</option>
            <option value="artist">Artist</option>
            <option value="visitor">Visitor</option>
          </select>

          {role && role !== "visitor" && (
            <div className="animate-fade-in text-xs text-center text-purple-300 bg-purple-500/10 p-2 rounded-lg border border-purple-500/20">
              💡 Hint: Default Username & Password is <b>{role}</b> / <b>{role}</b>
            </div>
          )}

          <Input 
            type="text" 
            placeholder="Enter your username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          
          <Input 
            type="password" 
            placeholder="Enter your password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button onClick={handleLogin} isLoading={isLoading}>
            Enter CanvasVault
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Login;