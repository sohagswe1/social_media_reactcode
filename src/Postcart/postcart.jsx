import React from "react";  

const Postcart = ({ post }) => {
  console.log("POST DATA:", post);

  if (!post) return null;

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      
      {/* User name / email */}
      <h4>
        {post?.user?.name || post?.email || "User"}
      </h4>

      {/* Content */}
      <p>{post?.content || "No content"}</p>

      {/* Image */}
      {(post?.imageUrl || post?.filePath) && (
       <img
  src={`http://localhost:8080/upload/${post.imageUrl}`}
  alt="post"
  width="200"
/>
      )}

    </div>
  );
};

export default Postcart;