import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../service/api";
import "./register.css";

function Register() {
  const [user, setUser] = useState({
    name: "", // ব্যাকএন্ড এনটিটির সাথে মিলিয়ে 'name' রাখা হলো
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    // এখানে [e.target.name] ইনপুটের 'name' প্রপার্টি থেকে ডাটা নেয়
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/users/register", user);
      if (res.status === 200 || res.status === 201) {
        alert("Registered Successfully! ✅");
        navigate("/"); 
      }
    } catch (err) {
      console.error("Error Detail:", err.response?.data);
      alert("Registration Failed! ❌ Server error");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="name"  // এখানে 'username' এর বদলে 'name' দিতেই হবে
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p>
          Already have an account? <a href="/">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Register;