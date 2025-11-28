import React from "react";

const Button = ({ text, color = "white", bg = "blue", onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 20px",
        backgroundColor: bg,
        color: color,
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        margin: "5px"
      }}
    >
      {text}
    </button>
  );
};

export default Button;
