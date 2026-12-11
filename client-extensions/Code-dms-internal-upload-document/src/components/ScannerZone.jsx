import React, { useRef } from 'react';

export default function ScannerZone({ onFileSelect }) {
  const fileInputRef = useRef(null);

  const simulateScanSelect = () => {
    // Generates a mock scanned PDF file if user wants instant scan simulation
    const blob = new Blob(['Simulated scanned document content'], { type: 'application/pdf' });
    const file = new File([blob], `SCANNED_${new Date().toISOString().slice(0,10)}_${Math.floor(Math.random()*1000)}.pdf`, {
      type: 'application/pdf',
      lastModified: Date.now()
    });
    onFileSelect(file);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div>
      <div className="upload-zone">
        <div className="uz-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"/>
            <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/>
            <rect x="6" y="14" width="12" height="8"/>
          </svg>
        </div>
        <div className="uz-title">Select scanned document</div>
        <div className="uz-sub">Acquire document produced by your hardware scanner or scanning software</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
            </svg>
            Select Scanned File
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={simulateScanSelect}
          >
            Simulate Quick Scan
          </button>
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange}
        />
      </div>
      <div className="info-bar ib-blue">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '1px' }}>
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        Direct hardware TWAIN/WIA scanner acquisition without file dialog requires a dedicated scanner driver agent service.
      </div>
    </div>
  );
}
