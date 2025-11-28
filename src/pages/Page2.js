
import React from "react";
import Button from "../components/Button";
import Card from "../components/Card";

const Page2 = () => {
  return (
    <div>
      <h2>Page 2</h2>

      <Card title="Notification" bg="#ffe0b2">
        <p>This is an important message!</p>
        <Button text="Okay" bg="orange" color="white" />
        <Button text="Cancel" bg="red" color="white" />
      </Card>
    </div>
  );
};

export default Page2;
