import React from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";

const Page1 = () => {
  return (
    <div>
      <h2>Page 1</h2>

      <Card title="Login Form" bg="#e0f7fa">
        <Input placeholder="Enter Username" />
        <Input type="password" placeholder="Enter Password" />
        <Button text="Login" bg="green" color="white" />
      </Card>

      <Button text="Click Me" bg="purple" color="white" />
    </div>
  );
};

export default Page1;
