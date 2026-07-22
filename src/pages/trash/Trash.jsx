import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import NoteCard from "../../components/notes/NoteCard";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getAllNotes, deleteNote } from "../../services/noteService";
import {restoreFromTrash,} from "../../services/noteService";
import EditNote from "../../components/notes/EditNote";

const Trash = () => {

  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const fetchNotes = async () => {

    try {

      const data = await getAllNotes(9);

      console.log(data);

      setNotes(data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleDeleteForever = async (noteId) => {
  try {
    await deleteNote(noteId);

    fetchNotes();
  } catch (error) {
    console.log(error);
  }
};

const handleRestore = async (noteId) => {

    try {

        await restoreFromTrash(noteId);

        fetchNotes();

        setSelectedNote(null);

    } catch (error) {

        console.log(error);

    }

};

  useEffect(() => {

    fetchNotes();

  }, []);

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
          .filter(note => note.isTrash)
          .map((note) => (

            <NoteCard
                key={note.noteId}
                note={note}
                onClick={() => setSelectedNote(note)}
                onDelete={handleDeleteForever}
                onRestore={handleRestore}
                />

          ))}

      </Box>
      <EditNote
    open={Boolean(selectedNote)}
    note={selectedNote}
    onClose={() => setSelectedNote(null)}
    onDelete={handleDeleteForever}
    onRestore={handleRestore}
/>

    </DashboardLayout>

  );

};

export default Trash;