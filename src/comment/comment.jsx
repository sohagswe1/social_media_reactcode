import React, { useState } from "react";
import axios from "axios";

const Comment = ({ postId, onCommentAdded }) => {
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmitComment = async (e) => {
    e.preventDefault();

    // Validate comment text
    if (!commentText.trim()) {
      setError("Comment cannot be empty!");
      return;
    }

    if (!postId) {
      setError("Post ID is missing!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Get email from localStorage (যা login এ save হয়েছে)
      const userData = JSON.parse(localStorage.getItem("user"));

      if (!userData?.email) {
        setError("User email not found!");
        setLoading(false);
        return;
      }

      const email = userData.email;

      // Backend এ comment save করুন
      const res = await axios.post(
        `http://localhost:8080/comments/save-by-email?postId=${postId}&email=${email}&content=${commentText}`
      );

      console.log("Comment Saved:", res.data);

      // Success message
      alert("Comment posted successfully! ✅");

      // Clear input
      setCommentText("");

      // Callback to update parent component
      if (onCommentAdded) {
        onCommentAdded(res.data);
      }
    } catch (err) {
      console.error("Comment Error:", err);
      setError(
        err.response?.data?.message ||
          "Failed to post comment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginTop: "10px",
        marginBottom: "10px",
      }}
    >
      <input
        type="text"
        placeholder="Write a comment..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleSubmitComment(e)}
        disabled={loading}
        style={{
          flex: 1,
          padding: "10px 12px",
          border: "1px solid #ddd",
          borderRadius: "20px",
          fontSize: "14px",
          outline: "none",
          transition: "border 0.3s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "#1877f2")}
        onBlur={(e) => (e.target.style.borderColor = "#ddd")}
      />

      <button
        onClick={handleSubmitComment}
        disabled={loading}
        style={{
          padding: "10px 20px",
          background: loading ? "#ccc" : "#1877f2",
          color: "white",
          border: "none",
          borderRadius: "20px",
          cursor: loading ? "not-allowed" : "pointer",
          fontSize: "14px",
          fontWeight: "600",
          transition: "background 0.3s",
        }}
        onMouseEnter={(e) =>
          !loading && (e.target.style.background = "#0a66c2")
        }
        onMouseLeave={(e) =>
          !loading && (e.target.style.background = "#1877f2")
        }
      >
        {loading ? "Posting..." : "Post"}
      </button>

      {error && (
        <div
          style={{
            color: "#e74c3c",
            fontSize: "12px",
            marginTop: "5px",
            width: "100%",
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default Comment;
