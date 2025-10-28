import React from 'react';
import Sidebar from './components/Layout/Sidebar';
import RichTextEditor from './components/Editor/RichTextEditor';
import RAGChat from './components/AI/RAGChat';

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-100 flex">
      {/* Sidebar - 260px fixed width */}
      <div className="w-[260px] flex-shrink-0">
        <Sidebar />
      </div>

      {/* Editor - flexible width */}
      <div className="flex-1 min-w-0">
        <RichTextEditor />
      </div>

      {/* Chat Panel - 320px fixed width */}
      <div className="w-[320px] flex-shrink-0">
        <RAGChat />
      </div>
    </div>
  );
}

export default App;
