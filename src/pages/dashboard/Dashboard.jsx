import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout";
import CreateNote from "../../components/notes/CreateNote";
import NoteCard from "../../components/notes/NoteCard";
import EditNote from "../../components/notes/EditNote";

import {
  getAllNotes,
  updateNote,
  archiveNote,
} from "../../services/noteService";

const Dashboard = ({ darkMode, setDarkMode }) => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {
    try {
      const data = await getAllNotes(12);
      setNotes(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleUpdateNote = async (updatedNote) => {
    const body = {
      title: updatedNote.title,
      description: updatedNote.description,
      color: updatedNote.color,
    };

    try {
      await updateNote(updatedNote.noteId, body);
      fetchNotes();
      setSelectedNote(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleArchiveNote = async (noteId) => {
    try {
      await archiveNote(noteId);
      fetchNotes();
      setSelectedNote(null);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    >
      <CreateNote />

      {/* PINNED NOTES */}
      <Box sx={{ mt: 3 }}>
        {notes.some(
          (note) =>
            note.isPin &&
            !note.isArchive &&
            !note.isTrash
        ) && (
          <Typography
            variant="subtitle2"
            sx={{
              mb: 2,
              fontWeight: "bold",
              letterSpacing: 1,
            }}
          >
            PINNED
          </Typography>
        )}

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            mb: 4,
          }}
        >
          {notes
            .filter(
              (note) =>
                note.isPin &&
                !note.isArchive &&
                !note.isTrash
            )
            .map((note) => (
              <NoteCard
                key={note.noteId}
                note={note}
                onClick={() => setSelectedNote(note)}
              />
            ))}
        </Box>

        {/* OTHER NOTES */}
        {notes.some(
          (note) =>
            !note.isPin &&
            !note.isArchive &&
            !note.isTrash
        ) && (
          <Typography
            variant="subtitle2"
            sx={{
              mb: 2,
              fontWeight: "bold",
              letterSpacing: 1,
            }}
          >
            OTHERS
          </Typography>
        )}

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          {notes
            .filter(
              (note) =>
                !note.isPin &&
                !note.isArchive &&
                !note.isTrash
            )
            .map((note) => (
              <NoteCard
                key={note.noteId}
                note={note}
                onClick={() => setSelectedNote(note)}
              />
            ))}
        </Box>
      </Box>

      <EditNote
        open={Boolean(selectedNote)}
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
        onSave={handleUpdateNote}
        onArchive={handleArchiveNote}
      />
    </DashboardLayout>
  );
};

export default Dashboard;