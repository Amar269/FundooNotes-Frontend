import { Card, CardContent, Typography , IconButton, Button, Box,} from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { moveToTrash } from "../../services/noteService";
import PushPinOutlinedIcon from "@mui/icons-material/PushPinOutlined";
import { pinNote } from "../../services/noteService";

const noteColors = {
  White: "#FFFFFF",
  Yellow: "#FFF475",
  Blue: "#AECBFA",
  Red: "#F28B82",
  Green: "#CCFF90",
  Orange: "#FBBC04",
  Teal: "#A7FFEB",
  Purple: "#D7AEFB",
};

const NoteCard = ({ note, onClick , onDelete, onRestore  }) => {
  const handleTrash = async () => {
  try {
    if (onDelete) {
      await onDelete(note.noteId);
    } else {
      await moveToTrash(note.noteId);
    }

    window.location.reload();
  } catch (error) {
    console.log(error);
  }
};
const handlePin = async () => {
  try {
    await pinNote(note.noteId);
    window.location.reload();
  } catch (error) {
    console.log(error);
  }
};
  return (
    <Card
      onClick={onClick}
    sx={{
  width: 250,
  minHeight: 150,
  borderRadius: "12px",
  boxShadow: 2,
  cursor: "pointer",
  backgroundColor: noteColors[note.color] || "#FFFFFF",
}}
    >
      
      <CardContent>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            mb: 1,
          }}
        >
          {note.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {note.description}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
        <Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mt: 1,
  }}
>
  <Box>
    <IconButton
      onClick={(e) => {
        e.stopPropagation();
        handlePin();
      }}
    >
      <PushPinOutlinedIcon
        color={note.isPin ? "primary" : "action"}
      />
    </IconButton>

    <IconButton
      onClick={(e) => {
        e.stopPropagation();
        handleTrash();
      }}
    >
      
    </IconButton>
  </Box>

 
</Box>

  {onRestore && (
    <Button
      size="small"
      onClick={(e) => {
        e.stopPropagation();
        onRestore(note.noteId);
      }}
    >
      Restore
    </Button>
  )}

  <IconButton
    onClick={(e) => {
      e.stopPropagation();
      handleTrash();
    }}
  >
    <DeleteOutlineOutlinedIcon />
  </IconButton>

</Box>
      </CardContent>
    </Card>
  );
};

export default NoteCard;