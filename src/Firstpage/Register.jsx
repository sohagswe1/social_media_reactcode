import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../service/api";
import "./register.css";

function Register() {
  const [user, setUser] = useState({
    name: "", // ব্যাকএন্ড এনটিটির সাথে মিলিয়ে 'name' রাখা হলো
    email: "",
    password: "",
  });  const [profilePic, setProfilePic] = useState(null);
  const [previewPic, setPreviewPic] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    // এখানে [e.target.name] ইনপুটের 'name' প্রপার্টি থেকে ডাটা নেয়
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      // Preview এর জন্য
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewPic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // FormData দিয়ে send করতে হবে file এর জন্য
      const formData = new FormData();
      formData.append("name", user.name);
      formData.append("email", user.email);
      formData.append("password", user.password);
      
      if (profilePic) {
        formData.append("file", profilePic);
      }

      const res = await API.post("/users/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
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

        <label style={{ marginTop: "15px", display: "block", fontWeight: "bold", color: "#333" }}>
          Profile Picture
        </label>
        <input
          type="file"
          name="profilePic"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginTop: "8px" }}
        />

        {previewPic && (
          <div style={{ marginTop: "10px", textAlign: "center" }}>
            <img 
              src={previewPic} 
              alt="Profile Preview" 
              style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover" }} 
            />
            <p style={{ fontSize: "12px", color: "#666" }}>Profile Picture Preview</p>
          </div>
        )}

        <button type="submit">Register</button>

        <p>
          Already have an account? <a href="/">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Register;