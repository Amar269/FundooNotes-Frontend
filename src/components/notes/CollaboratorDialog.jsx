import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

import { addCollaborator } from "../../services/noteService";

const CollaboratorDialog = ({ open, onClose, noteId }) => {

  const [email, setEmail] = useState("");

  const handleAdd = async () => {

    if (!email.trim()) return;

    try {

      await addCollaborator(noteId, email);

      alert("Collaborator invitation sent successfully.");

      setEmail("");

      onClose();

    } catch (error) {

      console.log(error);

      alert("Unable to add collaborator.");

    }
  };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
    >

      <DialogTitle>
        Add Collaborator
      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          autoFocus
          label="Collaborator Email"
          placeholder="Enter email address"
          margin="dense"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleAdd}
        >
          Add
        </Button>

      </DialogActions>

    </Dialog>

  );
};

export default CollaboratorDialog;