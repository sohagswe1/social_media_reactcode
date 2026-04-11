import React, { useState } from "react";
import Comment from "../comment/comment";  

const Postcart = ({ post }) => {
  console.log("POST DATA:", post);

  const [likes, setLikes] = useState(post?.likes || 0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState(post?.comments || []);
  const [showComments, setShowComments] = useState(false);

  if (!post) return null;

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  const handleShare = () => {
    const shareText = `Check out this post: "${post?.content}"`;
    if (navigator.share) {
      navigator.share({
        title: "Share Post",
        text: shareText,
      }).catch((err) => console.log("Error sharing:", err));
    } else {
      alert("Share: " + shareText);
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "15px", margin: "15px 0", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
      
      {/* User name / email */}
      <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
        {post?.user?.name || post?.email || "User"}
      </h4>

      {/* Content */}
      <p style={{ margin: "10px 0", color: "#555", lineHeight: "1.5" }}>
        {post?.content || "No content"}
      </p>

      {/* Image */}
      {(post?.imageUrl || post?.filePath) && (
        <img
          src={`http://localhost:8080/upload/${post.imageUrl}`}
          alt="post"
          width="200"
          style={{ borderRadius: "8px", margin: "10px 0", maxWidth: "100%" }}
        />
      )}

      {/* Like, Comment, Share Actions */}
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: "15px", borderTop: "1px solid #eee", paddingTop: "10px" }}>
        
        {/* Like Button */}
        <button
          onClick={handleLike}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            color: liked ? "#e74c3c" : "#666",
            fontWeight: liked ? "bold" : "normal",
          }}
        >
          ❤️ Like ({likes})
        </button>

        {/* Comment Button */}
        <button
          onClick={() => setShowComments(!showComments)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            color: "#666",
          }}
        >
          💬 Comment ({comments.length})
        </button>

        {/* Share Button */}
        <button
          onClick={handleShare}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            color: "#666",
          }}
        >
          📤 Share
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div style={{ marginTop: "15px", borderTop: "1px solid #eee", paddingTop: "10px" }}>
          
          {/* Add Comment using Comment Component */}
          <Comment postId={post?._id || post?.id} onCommentAdded={(newComment) => {
            setComments([...comments, newComment]);
          }} />

          {/* Display Comments */}
          {comments.length > 0 ? (
            <div style={{ maxHeight: "200px", overflowY: "auto", marginTop: "10px" }}>
              {comments.map((comment) => (
                <div key={comment.id} style={{ background: "#f8f9fa", padding: "8px 12px", borderRadius: "5px", marginBottom: "8px", fontSize: "14px" }}>
                  <strong>{comment.user?.name || comment.author || "User"}</strong>
                  <p style={{ margin: "4px 0 0 0", color: "#555" }}>{comment.content || comment.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "#999", fontSize: "14px", marginTop: "10px" }}>No comments yet</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Postcart;