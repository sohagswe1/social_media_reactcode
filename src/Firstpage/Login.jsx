import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../service/api";
import "./auth.css";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ব্যাকএন্ডে লগইন রিকোয়েস্ট পাঠানো
      const res = await API.post("/users/login", user);

      // যদি লগইন সফল হয় (Status 200)
      if (res.status === 200) {
        
        // ১. ইমেইল সেভ করা (এটি পোস্ট করার সময় ব্যাকএন্ডে লাগবে)
        localStorage.setItem("email", user.email);

        // ২. ইউজারের নাম সেভ করা (হোম পেজে দেখানোর জন্য)
        // যদি ব্যাকএন্ড থেকে 'name' আসে তবে সেটি, না থাকলে ইমেইলের প্রথম অংশ
        const displayName = res.data.name || user.email.split('@')[0];
        localStorage.setItem("user", JSON.stringify({ email: user.email, name: displayName }));

        alert("Login Successful ✅");
        
        // সরাসরি হোম পেজে পাঠিয়ে দেওয়া
        navigate("/home");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Invalid email or password ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;