import React, { useState } from 'react';
import useStore from '../../store/useStore';

const Sidebar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const notes = useStore((state) => state.notes);
  const currentNoteId = useStore((state) => state.currentNoteId);
  const createNote = useStore((state) => state.createNote);
  const setCurrentNote = useStore((state) => state.setCurrentNote);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900 mb-3">
          Notebook AI
        </h1>
        <button
          onClick={createNote}
          className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-150 shadow-sm"
        >
          + New Note
        </button>
      </div>

      {/* Search */}
      <div className="px-4 py-3 border-b border-gray-200">
        <input
          type="text"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto">
        {filteredNotes.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm text-gray-500">
            {searchQuery ? 'No notes found' : 'No notes yet. Create one!'}
          </div>
        ) : (
          <div className="py-2">
            {filteredNotes.map((note) => (
              <button
                key={note.id}
                onClick={() => setCurrentNote(note.id)}
                className={`w-full px-4 py-3 text-left border-l-2 transition-all duration-150 ${
                  currentNoteId === note.id
                    ? 'bg-blue-50 border-blue-500'
                    : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className={`text-sm font-medium truncate ${
                      currentNoteId === note.id
                        ? 'text-gray-900'
                        : 'text-gray-700'
                    }`}
                  >
                    {note.title || 'Untitled Note'}
                  </h3>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    {formatTimestamp(note.updatedAt)}
                  </span>
                </div>
                {note.content && (
                  <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                    {note.content.substring(0, 80)}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

/*
 * Required store selectors:
 * - notes: Array of note objects
 * - currentNoteId: ID of the currently selected note
 * - createNote: Function to create a new note
 * - setCurrentNote: Function to set the current note by ID
 */
