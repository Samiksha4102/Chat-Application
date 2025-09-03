import React, { useRef, useEffect, useState } from "react";
import { useSelector } from "react-redux";

function Message({ message }) {
  const scroll = useRef();
  const { authUser, selectedUser } = useSelector((store) => store.user);
  const isAuthUser = message.senderId === authUser?._id;
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={scroll}
      style={{
        display: "flex",
        justifyContent: isAuthUser ? "flex-end" : "flex-start",
        marginBottom: "10px",
        alignItems: "flex-end", // Align images to bottom
      }}
    >
      {/* Left side: Selected user */}
      {!isAuthUser && (
        <img
          src={selectedUser?.profilePhoto || ""}
          alt="user"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            marginRight: "5px", // small gap
          }}
        />
      )}

      {/* Message container */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontWeight: "bold", marginBottom: "3px" }}>
          {isAuthUser ? authUser?.fullName : selectedUser?.fullName}
        </div>
        <div
          style={{
            display: "inline-flex",
            flexDirection: "column",
            maxWidth: "70%",
            backgroundColor: isAuthUser ? "#4b5563" : "#e5e7eb",
            color: isAuthUser ? "white" : "black",
            padding: "10px",
            borderRadius: "10px",
          }}
        >
          <div>{message?.message}</div>
          <div style={{ fontSize: "10px", opacity: 0.6, marginTop: "3px", textAlign: isAuthUser ? "right" : "left" }}>
            {currentTime}
          </div>
        </div>
      </div>

      {/* Right side: Auth user */}
      {isAuthUser && (
        <img
          src={authUser?.profilePhoto || ""}
          alt="user"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            marginLeft: "5px", // small gap
          }}
        />
      )}
    </div>
  );
}

export default Message;
