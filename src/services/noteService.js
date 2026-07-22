import api from "./api";

export const createNote = async (noteData) => {
  const response = await api.post("/notes", noteData);
  return response.data;
};

export const getAllNotes = async (userId) => {
  const response = await api.get(`/notes?userId=${userId}`);
  return response.data;
};

export const updateNote = async (noteId, noteData) => {
  const response = await api.put(`/notes/${noteId}`, noteData);
  return response.data;
};

export const deleteNote = async (noteId) => {
  const response = await api.delete(`/notes/${noteId}`);
  return response.data;
};

export const archiveNote = async (noteId) => {
  const response = await api.patch(`/notes/archive/${noteId}`);
  return response.data;
};

export const moveToTrash = async (noteId) => {
  const response = await api.patch(`/Notes/trash/${noteId}`);
  return response.data;
};

export const restoreFromTrash = async (noteId) => {
  const response = await api.patch(`/Notes/trash/${noteId}`);
  return response.data;
};

export const updateNoteColor = async (noteId, color) => {
  const response = await api.patch(`/Notes/color/${noteId}`, {
    color,
  });

  return response.data;
};

export const pinNote = async (noteId) => {
  const response = await api.patch(`/Notes/pin/${noteId}`);
  return response.data;
};

export const addCollaborator = async(noteId ,email) =>{
  const response = await api.post("/Collaborator",{
    noteId,
    email,
  });

  return response.data;
};