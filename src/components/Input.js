import React from "react";

const Input = ({ placeholder, type = "text", value, onChange }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: "8px",
        margin: "5px",
        borderRadius: "4px",
        border: "1px solid gray"
      }}
    />
  );
};

export default Input;
