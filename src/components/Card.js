import React from "react";

const Card = ({ title, children, bg = "#f1f1f1" }) => {
  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: bg,
        borderRadius: "10px",
        margin: "10px 0",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
      }}
    >
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
};

export default Card;
