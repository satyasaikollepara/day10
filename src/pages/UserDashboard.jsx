import { useState } from "react";
import Card from "../components/Card/Card";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import Badge from "../components/Badge/Badge";

function UserDashboard() {
  const [name, setName] = useState("");

  const handleSave = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    alert(`Profile Saved Successfully\nName: ${name}`);
  };

  return (
    <Card
      title="User Profile"
      footer={<Badge text="Active" color="green" />}
    >
      <Input
        label="Name"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Button onClick={handleSave}>
        Save Profile
      </Button>
    </Card>
  );
}

export default UserDashboard;