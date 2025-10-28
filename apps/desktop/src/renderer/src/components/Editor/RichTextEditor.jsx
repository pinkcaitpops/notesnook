import React, { useState, useEffect, useRef } from 'react';
import useStore from '../../store/useStore';

const RichTextEditor = () => {
  const currentNoteId = useStore((state) => state.currentNoteId);
  const notes = useStore((state) => state.notes);
  const isEmbedding = useStore((state) => state.isEmbedding);
  const updateNoteContent = useStore((state) => state.updateNoteContent);
  const renameNote = useStore((state) => state.renameNote);

  const currentNote = notes.find((note) => note.id === currentNoteId);

  const [localTitle, setLocalTitle] = useState('');
  const [localContent, setLocalContent] = useState('');
  const saveTimeoutRef = useRef(null);

  // Update local state when note changes
  useEffect(() => {
    if (currentNote) {
      setLocalTitle(currentNote.title);
      setLocalContent(currentNote.content);
    } else {
      setLocalTitle('');
      setLocalContent('');
    }
  }, [currentNote]);

  // Debounced autosave for content
  useEffect(() => {
    if (!currentNoteId || !currentNote) return;

    if (localContent !== currentNote.content) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        updateNoteContent(currentNoteId, localContent);
      }, 2000);
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [localContent, currentNoteId, currentNote, updateNoteContent]);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setLocalTitle(newTitle);

    if (currentNoteId) {
      renameNote(currentNoteId, newTitle);
    }
  };

  const handleContentChange = (e) => {
    setLocalContent(e.target.value);
  };

  if (!currentNote) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            No note selected
          </h3>
          <p className="text-sm text-gray-500">
            Select a note from the sidebar or create a new one
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={localTitle}
            onChange={handleTitleChange}
            placeholder="Untitled Note"
            className="flex-1 text-2xl font-semibold text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
          />
          {isEmbedding && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg">
              <svg
                className="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>Embedding...</span>
            </div>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[600px]">
            <textarea
              value={localContent}
              onChange={handleContentChange}
              placeholder="Start writing..."
              className="w-full h-full min-h-[600px] px-6 py-5 text-base text-gray-900 placeholder-gray-400 focus:outline-none resize-none rounded-lg leading-relaxed"
              style={{
                fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            />
          </div>

          {/* Autosave indicator */}
          <div className="mt-3 text-center text-xs text-gray-500">
            {localContent !== currentNote.content ? (
              <span className="text-blue-600">Saving...</span>
            ) : (
              <span>All changes saved</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RichTextEditor;

/*
 * Required store selectors:
 * - currentNoteId: ID of the currently selected note
 * - notes: Array of note objects
 * - isEmbedding: Boolean indicating if embedding is in progress
 * - updateNoteContent: Function to update note content
 * - renameNote: Function to rename a note
 */
