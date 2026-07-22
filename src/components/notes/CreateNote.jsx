import { useState } from "react";
import {
  Paper,
  Box,
  InputBase,
  IconButton,
  Button,
} from "@mui/material";

import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

import { createNote } from "../../services/noteService";

const CreateNote = () => {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCreateNote = async (e) => {
    e.stopPropagation();

    if (!title.trim() && !description.trim()) {
      setExpanded(false);
      return;
    }

    const note = {
      title,
      description,
    };

    try {
      const response = await createNote(note);

      console.log("Created Note:", response);

      setTitle("");
      setDescription("");

      setExpanded(false);

      window.location.reload();
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  return (
    <Paper
      elevation={4}
      onClick={() => setExpanded(true)}
      sx={{
        width: "100%",
        maxWidth: 600,
        mx: "auto",
        mt: 4,
        px: 2,
        py: 1.5,

        bgcolor: "background.paper",
        color: "text.primary",

        borderRadius: "16px",

        border: "1px solid",
        borderColor: "divider",

        transition: "all .3s ease",

        "&:hover": {
          boxShadow: 8,
        },

        cursor: "text",
      }}
    >
      {/* Title */}

      {expanded && (
        <InputBase
          placeholder="Title"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{
            fontSize: "1rem",
            fontWeight: 600,
            mb: 1,

            color: "text.primary",

            "& input::placeholder": {
              color: "text.secondary",
              opacity: 1,
            },
          }}
        />
      )}

      {/* Description */}

      <InputBase
        placeholder="Take a note..."
        fullWidth
        multiline
        minRows={1}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        sx={{
          fontSize: "1rem",

          color: "text.primary",

          "& textarea::placeholder": {
            color: "text.secondary",
            opacity: 1,
          },
        }}
      />

      {/* Bottom */}

      <Box
        sx={{
          mt: 1,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Icons */}

        <Box>

          <IconButton color="inherit" size="small">
            <CheckBoxOutlinedIcon />
          </IconButton>

          <IconButton color="inherit" size="small">
            <BrushOutlinedIcon />
          </IconButton>

          <IconButton color="inherit" size="small">
            <ImageOutlinedIcon />
          </IconButton>

        </Box>

        {/* Close */}

        {expanded && (
          <Button onClick={handleCreateNote}>
            Close
          </Button>
        )}

      </Box>
    </Paper>
  );
};

export default CreateNote;