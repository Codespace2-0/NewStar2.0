import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";

const Login = () => {
  const [currentState, setCurrentState] = useState("LOGIN");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Maisonette Theme Colors
  const maisonetteBlue = "#003366";
  const maisonetteCream = "#F2EDE4";

  const onSubmitLoginHandler = async (e) => {
    e.preventDefault();
    const userData = {
      email: e.target.loginEmail.value,
      password: e.target.loginPassword.value,
    };

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      console.log("Login Response:", data);

      if (response.ok) {
        if (data.role === "user") {
          // Standard Customer
          localStorage.setItem("token", data.token);
          localStorage.setItem("userId", data.user._id);
          localStorage.setItem("userName", data.user.name);
          window.dispatchEvent(new Event("loginStateChange"));
          navigate("/");
          toast.success("Welcome back!");
        } else {
          // Admin or Employee
          const displayName =
            data.user.adminname ||
            data.user.name ||
            data.user.empName ||
            "Staff";

          localStorage.setItem("adminToken", data.token);
          localStorage.setItem("role", data.role);
          localStorage.setItem("adminName", displayName);
          // Redirect to Admin Panel Port
          window.location.href = `http://localhost:5174/?token=${data.token}&role=${data.role}&name=${displayName}`;
          toast.success("Welcome back!");
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Connection failed. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const userData = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
      address: e.target.address.value,
      phone: e.target.phone.value,
    };

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Account created! Please login.");
        setCurrentState("LOGIN");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[1000px] flex flex-col md:flex-row bg-white rounded-none shadow-sm overflow-hidden border border-gray-100"
      >
        {/* Visual Branding Side */}
        <div className="hidden md:flex md:w-1/2 bg-[#F2EDE4] p-12 flex-col justify-center text-[#003366]">
          <h2 className="text-4xl font-serif italic mb-4">
            The World of <br /> Little Ones
          </h2>
          <p className="text-sm tracking-widest uppercase font-semibold opacity-70">
            Best Quality
          </p>
          <div className="mt-10 h-[1px] w-20 bg-[#003366] opacity-30"></div>
        </div>

        {/* Form Side */}
        <div className="w-full md:w-1/2 p-8 md:p-16">
          <div className="text-center mb-10">
            <h1
              className="text-2xl font-bold tracking-[0.2em] uppercase mb-2"
              style={{ color: maisonetteBlue }}
            >
              {currentState === "LOGIN" ? "Sign In" : "Join Us"}
            </h1>
            <div className="w-10 h-1 bg-[#003366] mx-auto"></div>
          </div>

          <AnimatePresence mode="wait">
            {currentState === "LOGIN" ? (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={onSubmitLoginHandler}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Email Address
                  </label>
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none transition-all text-sm"
                    type="email"
                    required
                    name="loginEmail"
                    placeholder="name@example.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Password
                  </label>
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none transition-all text-sm"
                    type="password"
                    required
                    name="loginPassword"
                    placeholder="••••••••"
                  />
                </div>
                <div className="flex justify-between items-center text-[11px] text-gray-500 font-medium">
                  <span className="cursor-pointer hover:text-black transition-colors">
                    Forgot password?
                  </span>
                  <span
                    onClick={() => setCurrentState("Sign Up")}
                    className="cursor-pointer text-[#003366] font-bold hover:underline underline-offset-4"
                  >
                    CREATE ACCOUNT
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#003366] text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-black transition-all duration-500 disabled:bg-gray-400"
                >
                  {loading ? "Processing..." : "Sign In"}
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="register"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={onSubmitHandler}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 gap-4">
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none text-sm"
                    type="text"
                    name="name"
                    placeholder="FULL NAME"
                    required
                  />
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none text-sm"
                    type="email"
                    name="email"
                    placeholder="EMAIL"
                    required
                  />
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none text-sm"
                    type="password"
                    name="password"
                    placeholder="PASSWORD"
                    required
                  />
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none text-sm"
                    type="text"
                    name="address"
                    placeholder="SHIPPING ADDRESS"
                    required
                  />
                  <input
                    className="w-full px-4 py-3 border-b border-gray-200 focus:border-[#003366] outline-none text-sm"
                    type="text"
                    name="phone"
                    placeholder="PHONE NUMBER"
                    required
                  />
                </div>
                <div className="text-[11px] text-center mt-4">
                  <span className="text-gray-400">
                    Already have an account?{" "}
                  </span>
                  <span
                    onClick={() => setCurrentState("LOGIN")}
                    className="text-[#003366] font-bold cursor-pointer hover:underline"
                  >
                    LOG IN
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#003366] text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-black transition-all duration-500 disabled:bg-gray-400"
                >
                  {loading ? "Creating..." : "Register"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
