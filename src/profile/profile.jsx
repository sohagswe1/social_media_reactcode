import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Postcart from "../Postcart/postcart";
import "./profile.css";

const Profile = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [friends, setFriends] = useState([]);
  const [friendsPosts, setFriendsPosts] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newProfilePic, setNewProfilePic] = useState(null);
  const [previewPic, setPreviewPic] = useState(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentUserEmail, setCurrentUserEmail] = useState(null);

  useEffect(() => {
    loadProfile();
  }, [email]);

  const loadProfile = () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      setCurrentUserEmail(currentUser?.email);
      
      // যদি URL এ email parameter থাকে, সেই user এর profile load করুন
      const profileEmail = email || currentUser?.email;
      
      if (!profileEmail) {
        navigate("/");
        return;
      }

      // সব users load করুন (যাদের friends list আছে)
      const friendsData = JSON.parse(localStorage.getItem("friends")) || [];
      const allUsers = [currentUser, ...friendsData];
      
      // যে user এর profile দেখতে চাই তাকে খুঁজে বের করুন
      const profileUser = allUsers.find((u) => u.email === profileEmail) || {
        name: profileEmail.split("@")[0],
        email: profileEmail,
        profilePic: null,
      };

      setUser(profileUser);
      setEditName(profileUser.name);

      // সব posts load করুন
      const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
      
      // Profile user এর posts filter করুন
      const userPosts = storedPosts.filter((post) => {
        const postEmail = post.email || post.user?.email;
        return postEmail === profileEmail;
      });
      setPosts(userPosts);

      // Friends list load করুন
      setFriends(friendsData);

      // Friends' posts load করুন
      const friendsEmailList = friendsData.map((friend) => friend.email);
      const friendsPostsList = storedPosts.filter((post) => {
        const postEmail = post.email || post.user?.email;
        return friendsEmailList.includes(postEmail) && postEmail !== profileEmail;
      });
      setFriendsPosts(friendsPostsList);
      
      setLoading(false);
    } catch (err) {
      console.error("Error loading profile:", err);
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProfilePic(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewPic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("name", editName);
      formData.append("email", user.email);
      
      if (newProfilePic) {
        formData.append("file", newProfilePic);
      }

      // Backend এ update করুন (যদি endpoint থাকে)
      // const res = await axios.post("/users/update", formData);
      
      // Frontend এ update করুন
      const updatedUser = { ...user, name: editName };
      if (previewPic) {
        updatedUser.profilePic = previewPic;
      }
      
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      alert("Profile updated! ✅");
      setShowEditModal(false);
      setNewProfilePic(null);
      setPreviewPic(null);
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update profile! ❌");
    }
  };

  if (loading) {
    return <div className="profile-container"><p>Loading...</p></div>;
  }

  if (!user) {
    return <div className="profile-container"><p>User not found!</p></div>;
  }

  return (
    <div className="profile-container">
      {/* Back Button */}
      {user.email !== currentUserEmail && (
        <button 
          className="back-btn"
          onClick={() => navigate(-1)}
          style={{ marginBottom: "20px" }}
        >
          ⬅️ Back
        </button>
      )}

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-pic-container">
          <img 
            src={user.profilePic || "https://via.placeholder.com/150?text=No+Picture"} 
            alt="Profile" 
            className="profile-pic"
          />
          {user.email === currentUserEmail && (
            <button 
              className="edit-pic-btn"
              onClick={() => setShowEditModal(true)}
            >
              Edit Profile
            </button>
          )}
        </div>

        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="email">{user.email}</p>
          <div className="stats">
            <div className="stat">
              <h3>{posts.length}</h3>
              <p>Posts</p>
            </div>
            <div className="stat">
              <h3>{friends.length}</h3>
              <p>Friends</p>
            </div>
            <div className="stat">
              <h3>{user.followersCount || 0}</h3>
              <p>Followers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="profile-content">
        {/* Sidebar - Friends */}
        <div className="sidebar">
          <h2>Friends ({friends.length})</h2>
          <div className="friends-list">
            {friends.length === 0 ? (
              <p className="no-friends">No friends yet. Add some! 👥</p>
            ) : (
              friends.map((friend) => (
                <div 
                  key={friend.id || friend.email} 
                  className="friend-card"
                  onClick={() => navigate(`/profile/${friend.email}`)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="friend-pic">
                    <img
                      src={
                        friend.profilePicture
                          ? `http://localhost:8080/upload/${friend.profilePicture}`
                          : "https://via.placeholder.com/40?text=User"
                      }
                      alt={friend.name}
                      style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="friend-info">
                    <h4>{friend.name}</h4>
                    <p>{friend.email}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main - Posts */}
        <div className="posts-section">
          <h2>{user.email === currentUserEmail ? "My Posts" : `${user.name}'s Posts`} ({posts.length})</h2>
          {posts.length === 0 ? (
            <p className="no-posts">No posts yet. Start sharing! 📝</p>
          ) : (
            <div className="posts-list">
              {posts.map((post) => (
                <Postcart key={post.id || post._id} post={post} />
              ))}
            </div>
          )}

          {/* Friends Posts */}
          {friendsPosts.length > 0 && (
            <div className="friends-posts-section">
              <h3>📰 Posts from Friends</h3>
              <div className="posts-list">
                {friendsPosts.map((post) => (
                  <Postcart key={post.id || post._id} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Edit Profile</h2>
              <button 
                className="close-btn"
                onClick={() => setShowEditModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              {/* Preview */}
              {previewPic && (
                <div className="preview-container">
                  <img 
                    src={previewPic} 
                    alt="Preview"
                    className="preview-pic"
                  />
                </div>
              )}

              {/* File Input */}
              <label>Change Profile Picture</label>
              <input 
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input"
              />

              {/* Name Edit */}
              <label>Name</label>
              <input 
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Enter your name"
                className="text-input"
              />

              {/* Email (Read-only) */}
              <label>Email</label>
              <input 
                type="email"
                value={user.email}
                disabled
                className="text-input disabled"
              />
            </div>

            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-save"
                onClick={handleUpdateProfile}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
