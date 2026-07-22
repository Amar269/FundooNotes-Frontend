import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  InputBase,
  Button,
  Box,
} from "@mui/material";
import ColorPalette from "./ColorPalette";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import IconButton from "@mui/material/IconButton";
import CollaboratorDialog from "./CollaboratorDialog";

const EditNote = ({ open, note, onClose, onSave , onDelete, onArchive, }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("");
  const [openCollaborator, setOpenCollaborator] = useState(false);

 useEffect(() => {
  if (note) {
    setTitle(note.title || "");
    setDescription(note.description || "");
    setColor(note.color || "White");
  }
}, [note]);

const handleUpdate = () => {
  onSave({
    ...note,
    title,
    description,
    color,
  });
};

const handleClose = () => {
  onClose();
};
  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogContent>

        <InputBase
          fullWidth
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{
            fontSize: "1.2rem",
            fontWeight: 600,
            mb: 2,
          }}
        />

        <InputBase
          fullWidth
          multiline
          minRows={4}
          placeholder="Take a note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    mt: 2,
  }}
>

  <Button onClick={() => onArchive(note.noteId)}>
    {note?.isArchive ? "Unarchive" : "Archive"}
</Button>

  <Box
  sx={{
    display: "flex",
    alignItems: "center",
  }}
>

  <ColorPalette
    onColorSelect={(selectedColor) => {
      setColor(selectedColor);
    }}
  />
  <IconButton
  onClick={() => setOpenCollaborator(true)}
>
  <PersonAddAltOutlinedIcon />
</IconButton>

  <Button
    color="error"
    onClick={() => onDelete(note.noteId)}
  >
    Delete
  </Button>

  <Button
    onClick={onClose}
    sx={{ ml: 1 }}
  >
    Close
  </Button>

  <Button
    variant="contained"
    onClick={handleUpdate}
    sx={{ ml: 1 }}
  >
    Update
  </Button>

</Box>

</Box>

      </DialogContent>
      <CollaboratorDialog
  open={openCollaborator}
  onClose={() => setOpenCollaborator(false)}
  noteId={note?.noteId}
/>
    </Dialog>
  );
};

export default EditNote;