import React, { useState, useEffect } from "react";
import axios from "axios";
import "./friendsuggestions.css";

const FriendSuggestions = () => {
  const [users, setUsers] = useState([]);
  const [friendsList, setFriendsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4); // শুরুতে 4 টি দেখাবে

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Current user load করুন
      const userData = JSON.parse(localStorage.getItem("user"));
      setCurrentUser(userData);

      // Friends list load করুন (যদি থাকে)
      const friendsData = localStorage.getItem("friends");
      if (friendsData) {
        setFriendsList(JSON.parse(friendsData));
      }

      // সব users fetch করুন backend থেকে
      const res = await axios.get("http://localhost:8080/users");
      
      if (Array.isArray(res.data)) {
        // Current user এবং যারা already friend তাদের filter করুন
        const filteredUsers = res.data.filter(
          (user) =>
            user.email !== userData?.email &&
            !friendsList.some((friend) => friend.email === user.email)
        );
        setUsers(filteredUsers);
      }
    } catch (err) {
      console.error("Error loading users:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFriend = async (user) => {
    try {
      // Backend এ API call করুন (যদি user id থাকে)
      // const res = await axios.post(`http://localhost:8080/users/${currentUser.id}/add-friend/${user.id}`);
      
      // Frontend এ add করুন (যতক্ষণ backend ready না হয়)
      const updatedFriends = [...friendsList, user];
      setFriendsList(updatedFriends);
      localStorage.setItem("friends", JSON.stringify(updatedFriends));

      // Suggestions থেকে remove করুন
      setUsers(users.filter((u) => u.email !== user.email));

      alert(`${user.name} added as friend! ✅`);
    } catch (err) {
      console.error("Error adding friend:", err);
      alert("Failed to add friend! ❌");
    }
  };

  if (loading) {
    return <div className="friend-suggestions"><p>Loading suggestions...</p></div>;
  }

  if (users.length === 0) {
    return (
      <div className="friend-suggestions">
        <h2>Friend Suggestions</h2>
        <p className="no-suggestions">No more suggestions! You're all connected! 🎉</p>
      </div>
    );
  }

  return (
    <div className="friend-suggestions">
      <h2>Friend Suggestions</h2>
      <div className="suggestions-grid">
        {users.slice(0, visibleCount).map((user) => (
          <div key={user.id} className="suggestion-card">
            {/* Profile Picture */}
            <div className="suggestion-pic">
              <img
                src={
                  user.profilePicture
                    ? `http://localhost:8080/upload/${user.profilePicture}`
                    : "https://via.placeholder.com/100?text=User"
                }
                alt={user.name}
              />
            </div>

            {/* User Info */}
            <div className="suggestion-info">
              <h4>{user.name}</h4>
              <p className="suggestion-email">{user.email}</p>
            </div>

            {/* Action Buttons */}
            <button
              className="add-friend-btn"
              onClick={() => handleAddFriend(user)}
            >
              ➕ Add Friend
            </button>
          </div>
        ))}
      </div>

      {/* See More Button */}
      {visibleCount < users.length && (
        <div className="see-more-container">
          <button 
            className="see-more-btn"
            onClick={() => setVisibleCount(visibleCount + 4)}
          >
            See More ➕
          </button>
        </div>
      )}

      {/* Show Less Button */}
      {visibleCount >= users.length && users.length > 4 && (
        <div className="see-more-container">
          <button 
            className="see-less-btn"
            onClick={() => setVisibleCount(4)}
          >
            Show Less ⬆️
          </button>
        </div>
      )}
    </div>
  );
};

export default FriendSuggestions;
