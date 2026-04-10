import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CreatePost from "../Createpost/createpost";
import Postcart from "../Postcart/postcart";

const Home = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  // 🔥 user check + সব post load
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/");
    }

    fetchPosts();
  }, [navigate]);

  // 🔥 backend থেকে সব post আনবে
  const fetchPosts = async () => {
  try {
    const res = await axios.get("http://localhost:8080/posts");

    console.log("API Data:", res.data); // 🔥 check

    // যদি array না হয়, safe কর
    if (Array.isArray(res.data)) {
      setPosts(res.data);
    } else {
      setPosts([]);
    }

  } catch (error) {
    console.error(error);
  }
};

  // 🔥 নতুন post instantly add
  const handleNewPost = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };
    console.log("HOME POSTS:", posts);

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h1>Home Page</h1>

      {user && <p>Welcome, {user.name}</p>}

      {/* 🔥 Create Post (top) */}
      <CreatePost onPostCreated={handleNewPost} />

      <hr />
    

     {/* 🔥 All Posts */}
{posts.length === 0 ? (
  <p>No posts yet</p>
) : (
  posts.map((post) => (
    <Postcart key={post.id} post={post} />
  ))
)}
    </div>
  );
};

export default Home;