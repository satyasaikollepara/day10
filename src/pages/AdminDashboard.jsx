import { useState } from "react";

import Alert from "../components/Alert/Alert";
import Button from "../components/Button/Button";
import Modal from "../components/Modal/Modal";

function AdminDashboard() {
  const [showAlert, setShowAlert] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {showAlert && (
        <Alert
          type="success"
          message="Admin Logged In Successfully"
          onClose={() => setShowAlert(false)}
        />
      )}

      <Button onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={isOpen}
        title="Admin Panel"
        onClose={() => setIsOpen(false)}
      >
        <p>Manage Users Here</p>
      </Modal>
    </div>
  );
}

export default AdminDashboard;