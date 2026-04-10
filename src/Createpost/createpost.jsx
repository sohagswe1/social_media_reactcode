import React, { useState, useEffect } from "react";
import axios from "axios";

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [userEmail, setUserEmail] = useState("");

  // ১. লোকাল স্টোরেজ থেকে লগইন করা ইউজারের ইমেইল নেওয়া
 useEffect(() => {
  console.log("Component mounted ✅");

  const raw = localStorage.getItem("user");
  console.log("Raw data:", raw);

  if (!raw) {
    console.log("❌ No user in localStorage");
    return;
  }

  const userData = JSON.parse(raw);
  

}, []);
console.log("Email sending:", userEmail);

 const handleSubmit = async (e) => {
  e.preventDefault();

  const userData = JSON.parse(localStorage.getItem("user"));

  if (!userData?.email) {
    alert("User not logged in!");
    return;
  }

  const formData = new FormData();
  formData.append("content", content);
  formData.append("email", userData.email);

  if (file) {
    formData.append("file", file);
  }

  try {
  const response = await axios.post(
    "http://localhost:8080/posts/save",
    formData
  );

  console.log("Post Saved:", response.data);

  // 🔥 এইটাই missing ছিল
  if (onPostCreated) {
    onPostCreated(response.data);
  }

  // optional reset
  setContent("");
  setFile(null);

  alert("Post created successfully! ✅");

} catch (error) {
  console.error(error);
}
};

  return (
    <div style={{ background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ width: "100%", border: "none", outline: "none", fontSize: "16px", minHeight: "60px" }}
        />
        
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} accept="image/*" />
          <button type="submit" style={{ background: "#1877f2", color: "white", padding: "5px 20px", border: "none", borderRadius: "5px", cursor: "pointer" }}>
            Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;