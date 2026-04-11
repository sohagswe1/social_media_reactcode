import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CreatePost from "../Createpost/createpost";
import Postcart from "../Postcart/postcart";
import Navbar from "../up-down/navbar";
import FriendSuggestions from "../up-down/FriendSuggestions";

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

    // localStorage থেকে posts load করুন
    const storedPosts = localStorage.getItem("posts");
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    }

    fetchPosts();
  }, [navigate]);

  // 🔥 backend থেকে সব post আনবে
  const fetchPosts = async () => {
  try {
    const res = await axios.get("http://localhost:8080/posts");

    console.log("API Data:", res.data); // 🔥 check

    // যদি array হয়, সেভ করুন
    if (Array.isArray(res.data)) {
      setPosts(res.data);
      localStorage.setItem("posts", JSON.stringify(res.data));
    }
    // যদি API fail হয় বা array না হয়, cached posts রাখবেন

  } catch (error) {
    console.error("Fetch posts error:", error);
    // API fail হলেও localStorage থেকে posts রাখা থাকবে
  }
};

  // 🔥 নতুন post instantly add
  const handleNewPost = (newPost) => {
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    // 🔥 localStorage এ save করুন
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  return (
    <>
      <Navbar userName={user?.name} />
      <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
        <h1>Home Page</h1>

      {/* 🔥 Create Post (top) */}
      <CreatePost onPostCreated={handleNewPost} />

      <hr />

      {/* 🔥 Friend Suggestions */}
      <FriendSuggestions />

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
    </>
  );
};

export default Home;