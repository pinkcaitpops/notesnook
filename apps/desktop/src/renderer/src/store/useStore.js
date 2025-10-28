import { create } from 'zustand';

const useStore = create((set, get) => ({
  // Notes state
  notes: [],
  currentNoteId: null,
  isEmbedding: false,

  // Chat state
  chatMessages: [],
  chatStatus: null,

  // Actions for notes
  createNote: () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    set((state) => ({
      notes: [newNote, ...state.notes],
      currentNoteId: newNote.id,
    }));
  },

  setCurrentNote: (noteId) => {
    set({ currentNoteId: noteId });
  },

  updateNoteContent: (noteId, content) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === noteId
          ? { ...note, content, updatedAt: new Date().toISOString() }
          : note
      ),
    }));
  },

  renameNote: (noteId, title) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === noteId
          ? { ...note, title, updatedAt: new Date().toISOString() }
          : note
      ),
    }));
  },

  deleteNote: (noteId) => {
    set((state) => {
      const newNotes = state.notes.filter((note) => note.id !== noteId);
      const newCurrentNoteId =
        state.currentNoteId === noteId
          ? newNotes[0]?.id || null
          : state.currentNoteId;

      return {
        notes: newNotes,
        currentNoteId: newCurrentNoteId,
      };
    });
  },

  setIsEmbedding: (isEmbedding) => {
    set({ isEmbedding });
  },

  // Actions for chat
  sendChatMessage: async (message) => {
    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      chatMessages: [...state.chatMessages, userMessage],
      chatStatus: 'Thinking...',
    }));

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `This is a simulated response. In production, this would be your RAG AI response based on the note content.`,
        timestamp: new Date().toISOString(),
      };

      set((state) => ({
        chatMessages: [...state.chatMessages, assistantMessage],
        chatStatus: null,
      }));
    }, 1000);
  },

  clearChat: () => {
    set({ chatMessages: [], chatStatus: null });
  },

  // Get current note
  getCurrentNote: () => {
    const { notes, currentNoteId } = get();
    return notes.find((note) => note.id === currentNoteId) || null;
  },
}));

export default useStore;
