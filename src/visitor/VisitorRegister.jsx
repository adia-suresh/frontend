import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import toast from "react-hot-toast";

function VisitorRegister() {
  const navigate = useNavigate();

  const [visitor, setVisitor] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    contact: "",
    gender: "",
    location: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setVisitor({ ...visitor, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await axios.post("http://localhost:2000/visitorapi/register", visitor);

      toast.success(typeof res.data === "string" ? res.data : "Registration Successful!");

      setVisitor({
        name: "",
        email: "",
        username: "",
        password: "",
        contact: "",
        gender: "",
        location: "",
      });

      setTimeout(() => {
        navigate("/visitor/login");
      }, 1500);
    } catch (error) {
      console.error("Registration Error:", error);

      let errorMessage = "Registration Failed";

      if (error.response && error.response.data) {
        if (typeof error.response.data === "string") {
          errorMessage = error.response.data;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.data.error) {
          errorMessage = error.response.data.error;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-12">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover -z-20">
        <source src="/gallery.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/90 via-[#1e1b4b]/80 to-[#111827]/90 -z-10" />

      <Navbar />

      <div className="w-full max-w-lg p-8 glass-card rounded-[2rem] flex flex-col gap-6 mt-8 animate-fade-in-up">
        <div className="text-center">
          <span className="inline-block bg-pink-500/20 text-pink-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-4 border border-pink-500/30">
            JOIN US
          </span>
          <h2 className="text-3xl font-bold mb-2">Visitor Registration</h2>
          <p className="text-sm text-gray-300">Create your premium gallery account</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={visitor.name}
            onChange={handleChange}
            required
          />

          <Input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={visitor.email}
            onChange={handleChange}
            required
          />

          <Input
            type="text"
            name="username"
            placeholder="Choose Username"
            value={visitor.username}
            onChange={handleChange}
            required
          />

          <Input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={visitor.password}
            onChange={handleChange}
            required
          />

          <Input
            type="text"
            name="contact"
            placeholder="Enter Contact Number"
            value={visitor.contact}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={visitor.gender}
            onChange={handleChange}
            className="input-field cursor-pointer"
            required
          >
            <option value="" disabled>Select Gender</option>
            <option value="Male" className="bg-[#1e1b4b]">Male</option>
            <option value="Female" className="bg-[#1e1b4b]">Female</option>
            <option value="Other" className="bg-[#1e1b4b]">Other</option>
          </select>

          <Input
            type="text"
            name="location"
            placeholder="Enter Location"
            value={visitor.location}
            onChange={handleChange}
            required
          />

          <Button type="submit" isLoading={isLoading} className="mt-2">
            Register Now
          </Button>
        </form>

        <p className="text-center text-gray-400 mt-2 text-sm">
          Already have an account?{" "}
          <Link to="/visitor/login" className="text-pink-400 font-semibold hover:text-pink-300 transition-colors">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default VisitorRegister;