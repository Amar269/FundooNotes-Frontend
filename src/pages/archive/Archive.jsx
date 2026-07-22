import { useEffect, useState } from "react";
import { Box } from "@mui/material";

import { getAllNotes } from "../../services/noteService";
import NoteCard from "../../components/notes/NoteCard";
import DashboardLayout from "../../layouts/DashboardLayout";
import EditNote from "../../components/notes/EditNote";
import { updateNote, archiveNote, deleteNote } from "../../services/noteService";

const Archive = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {
    try {
      const data = await getAllNotes(9);
      console.log("All Notes:");
      console.log(data);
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
const handleUnarchiveNote = async (noteId) => {

    try {

        await archiveNote(noteId);

        fetchNotes();

        setSelectedNote(null);

    } catch (error) {

        console.log(error);

    }

};
const handleDeleteNote = async (noteId) => {

    try {

        await deleteNote(noteId);

        fetchNotes();

        setSelectedNote(null);

    } catch (error) {

        console.log(error);

    }

};
  return (
    <DashboardLayout>

        <Box
            sx={{
                mt: 3,
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                justifyContent: "center",
            }}
        >

            {notes
                .filter(note => note.isArchive)
                .map((note) => (

                    <NoteCard
                        key={note.noteId}
                        note={note}
                        onClick={() => setSelectedNote(note)}
                    />

                ))}

        </Box>
        <EditNote
    open={Boolean(selectedNote)}
    note={selectedNote}
    onClose={() => setSelectedNote(null)}
    onSave={handleUpdateNote}
    onDelete={handleDeleteNote}
    onArchive={handleUnarchiveNote}
/>

    </DashboardLayout>
  );
};

export default Archive;