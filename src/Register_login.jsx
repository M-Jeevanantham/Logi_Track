import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Add this import

function Register_login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });
  const navigate = useNavigate(); // Initialize navigate

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isLogin
      ? "http://localhost:5000/api/login"
      : "http://localhost:5000/api/register";

    const payload = isLogin
      ? {
          username: formData.username,
          password: formData.password,
        }
      : {
          username: formData.username,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        };

    try {
      const res = await axios.post(url, payload);

      if (isLogin) {
        if (res.data.token) {
          localStorage.setItem("token", res.data.token);
          if (res.data.role) {
            localStorage.setItem("role", res.data.role);
            // Redirect to dashboard based on role
            if (res.data.role === "CUSTOMER") {
              navigate("/customer");
            } else if (res.data.role === "BUSINESS") {
              navigate("/business");
            } else if (res.data.role === "DRIVER") {
              navigate("/driver");
            }
          }
          alert("Login Successful!");
        } else {
          alert("Login failed: No token received.");
        }
      } else {
        alert("Registration successful. Please log in.");
        setIsLogin(true); // switch to login mode
      }
    } catch (err) {
      alert(
        "Error: " + (err.response?.data?.message || err.response?.data || err.message)
      );
    }
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/cargo.avif')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="bg-white/10 backdrop-blur-lg p-12 rounded-xl w-[400px] shadow-2xl text-white border border-white/20">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {isLogin ? "Login" : "Register"}
          </h2>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              value={formData.username}
              placeholder="Username"
              onChange={handleChange}
              className="bg-white/20 px-4 py-2 rounded focus:outline-none placeholder-white text-white"
              required
            />

            {!isLogin && (
              <>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="Email"
                  onChange={handleChange}
                  className="bg-white/20 px-4 py-2 rounded focus:outline-none placeholder-white text-white"
                  required
                />

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="bg-white/20 px-4 py-2 rounded focus:outline-none text-white"
                >
                  <option value="CUSTOMER">CUSTOMER</option>
                  <option value="BUSINESS">BUSINESS</option>
                  <option value="DRIVER">DRIVER</option>
                </select>
              </>
            )}

            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Password"
              onChange={handleChange}
              className="bg-white/20 px-4 py-2 rounded focus:outline-none placeholder-white text-white"
              required
            />

            <button
              type="submit"
              className="bg-[#A3B4C4] hover:bg-[#90a4b4] px-4 py-2 rounded text-[#1F2F33] font-semibold"
            >
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              className="text-[#A3B4C4] hover:underline"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register_login;
