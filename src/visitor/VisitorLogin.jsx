import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import toast from "react-hot-toast";

function VisitorLogin() {
  const [step, setStep] = useState(1); // 1: Credentials, 2: OTP
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleInitialLogin = async (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");
    if (!password) return toast.error("Please enter your password");

    setIsLoading(true);
    try {
      // Step 1: Check credentials first
      const response = await axios.post("/auth/login", {
        login: email, 
        password,
        role: "ROLE_VISITOR"
      });
      
      if (response.data && response.data.requiresOtp) {
        triggerOtpSending();
        return;
      }
      
      // If the backend has disabled OTP entirely (or they are already verified), it might return the token immediately
      if (response.data && response.data.token) {
        completeLogin(response.data);
      }

    } catch (err) {
      const errorMsg = err.response?.data;
      toast.error(typeof errorMsg === 'string' ? errorMsg : "Invalid credentials");
      setIsLoading(false);
    }
  };

  const triggerOtpSending = async () => {
    try {
      await axios.post("/auth/send-otp", { receiveremail: email });
      toast.success("OTP sent to your email!");
      setStep(2); // Move to OTP step
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error("Please enter the OTP");

    setIsLoading(true);
    try {
      // 1. Verify OTP
      await axios.post("/auth/verify-otp", { receiveremail: email, message: otp });
      toast.success("OTP Verified!");
      
      // 2. Complete Login (now that OTP is verified, backend will issue token)
      const loginResponse = await axios.post("/auth/login", {
        login: email,
        password,
        role: "ROLE_VISITOR"
      });
      
      if (loginResponse.data && loginResponse.data.token) {
        completeLogin(loginResponse.data);
      }

    } catch (err) {
      toast.error(err.response?.data || "Invalid OTP");
      setIsLoading(false);
    }
  };

  const completeLogin = (data) => {
    localStorage.setItem("token", data.token);
    login({
      token: data.token,
      role: data.role,
      user: data.user
    });
    toast.success("Welcome to the Visitor Gallery!");
    navigate("/visitor");
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover -z-20">
        <source src="/gallery.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/90 via-[#1e1b4b]/80 to-[#111827]/90 -z-10" />

      <Navbar />

      <div className="w-full max-w-md p-8 glass-card rounded-[2rem] flex flex-col gap-6 mt-16 animate-fade-in-up">
        <div className="text-center">
          <span className="inline-block bg-pink-500/20 text-pink-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-4 border border-pink-500/30">
            VISITOR PORTAL
          </span>
          <h2 className="text-3xl font-bold mb-2">Visitor Access</h2>
          <p className="text-sm text-gray-300">
            {step === 1 ? "Enter your credentials to access the gallery" : "Enter the OTP sent to your email"}
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          {step === 1 && (
            <div className="flex flex-col gap-4 animate-fade-in">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              
              <Input 
                type="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button onClick={handleInitialLogin} isLoading={isLoading}>
                Login
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4 animate-fade-in">
              <div className="text-sm text-gray-400 text-center mb-2">
                Code sent to <span className="text-white font-medium">{email}</span>
              </div>
              <Input 
                type="text" 
                placeholder="Enter 6-digit OTP" 
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                className="text-center tracking-widest text-lg"
              />
              <Button onClick={handleVerifyOtp} isLoading={isLoading}>
                Verify OTP & Enter
              </Button>
              <button 
                type="button" 
                onClick={() => setStep(1)} 
                className="mt-2 text-sm text-pink-400 hover:text-pink-300 underline"
              >
                Back to Login
              </button>
            </div>
          )}
        </form>

        {step === 1 && (
          <div className="text-center mt-4 text-sm text-gray-400">
            New user?{' '}
            <span 
              className="text-pink-400 font-semibold cursor-pointer hover:text-pink-300 transition-colors"
              onClick={() => navigate("/visitor/register")}
            >
              Register here
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default VisitorLogin;