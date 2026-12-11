import React, { useRef, useState } from 'react';

export default function FileDropZone({ onFileSelect }) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div 
      className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current && fileInputRef.current.click()}
    >
      <div className="uz-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 16 12 12 8 16"/>
          <line x1="12" y1="12" x2="12" y2="21"/>
          <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>
        </svg>
      </div>
      <div className="uz-title">Drag &amp; drop your file here</div>
      <div className="uz-sub">or click to browse from your computer</div>
      <div className="type-tags">
        <span className="type-tag">PDF</span><span className="type-tag">DOC</span><span className="type-tag">DOCX</span>
        <span className="type-tag">XLS</span><span className="type-tag">XLSX</span><span className="type-tag">PPT</span>
        <span className="type-tag">TXT</span><span className="type-tag">JPG</span><span className="type-tag">PNG</span>
        <span className="type-tag">ZIP</span><span className="type-tag">CSV</span>
      </div>
      <button 
        type="button" 
        className="btn btn-primary"
        onClick={(e) => {
          e.stopPropagation();
          fileInputRef.current && fileInputRef.current.click();
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
        </svg>
        Browse Files
      </button>
      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleFileChange}
      />
    </div>
  );
}
