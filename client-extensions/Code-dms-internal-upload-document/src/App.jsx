import React, { useState } from 'react';
import FileDropZone from './components/FileDropZone';
import ScannerZone from './components/ScannerZone';
import MetadataForm from './components/MetadataForm';
import { uploadDocumentToDL, createObjectEntry, generateUniqueRefNumber } from './services/liferayApi';

export default function App() {
  const [activeTab, setActiveTab] = useState('local');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null); // { type: 'success'|'error', text: '' }

  const today = new Date().toISOString().split('T')[0];

  const createInitialMetadata = () => ({
    fileName: '',
    scanDate: today,
    category: '',
    department: '',
    branch: '',
    documentSource: activeTab === 'scanner' ? 'scanner' : 'internal',
    referenceNumber: generateUniqueRefNumber(),
    summary: ''
  });

  const [metadata, setMetadata] = useState(createInitialMetadata);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setMetadata((prev) => ({
      ...prev,
      fileName: file.name,
      documentSource: activeTab === 'scanner' ? 'scanner' : 'internal',
      referenceNumber: prev.referenceNumber || generateUniqueRefNumber()
    }));
    setStatusMessage(null);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setMetadata(createInitialMetadata());
    setStatusMessage(null);
  };

  const handleSaveDraft = async () => {
    await handleSubmit('draft');
  };

  const handleSubmit = async (dmsStatus = 'pendingA1') => {
    if (!selectedFile) {
      setStatusMessage({ type: 'error', text: 'Please select or upload a document file.' });
      return;
    }

    if (!metadata.category || !metadata.department) {
      setStatusMessage({ type: 'error', text: 'Category and Department are required fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      // Step 1: Upload document file to Liferay Documents & Media under /DMS/YYYY/MM/DD/
      const dlResult = await uploadDocumentToDL(selectedFile, metadata);

      // Step 2: Create entry in Liferay Object "DMS Internal" (/o/c/dmsinternals)
      const objectResult = await createObjectEntry({
        ...metadata,
        fileEntryId: dlResult.id,
        fileUrl: dlResult.contentUrl,
        fileSize: dlResult.size,
        fileMimeType: dlResult.mimeType,
        dmsStatus: dmsStatus
      });

      if (objectResult.success) {
        setStatusMessage({
          type: 'success',
          text: `Document "${selectedFile.name}" successfully stored under path "${dlResult.path || '/DMS/'}" in Documents & Media (ID: ${dlResult.id}) and saved into "DMS Internal" Object (Entry ID: ${objectResult.data.id}, Ref: ${metadata.referenceNumber}).`
        });
        // Full form reset after successful Save as Draft or Submit for Approval
        setSelectedFile(null);
        setMetadata(createInitialMetadata());
      } else {
        setStatusMessage({ type: 'error', text: objectResult.error || 'Failed to create Object entry in DMS Internal.' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Error uploading document: ' + err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="dms-upload-root">
      <div className="dms-upload-card">
        <div className="dms-upload-header">
          <div className="dms-upload-title">Upload Document (React Client Extension)</div>
          <div className="dms-upload-sub">
            Upload a local file or scanned document to Documents &amp; Media (/DMS/YYYY/MM/DD/) and store record entry in "DMS Internal" Object
          </div>
        </div>

        <div className="dms-upload-body">
          {/* NOTIFICATION MESSAGES */}
          {statusMessage && (
            <div className={`info-bar ${statusMessage.type === 'success' ? 'ib-success' : 'ib-error'}`} style={{ marginBottom: '20px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '1px' }}>
                {statusMessage.type === 'success' ? (
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"/>
                ) : (
                  <>
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </>
                )}
              </svg>
              <div>{statusMessage.text}</div>
            </div>
          )}

          {/* INGESTION TABS */}
          <div className="up-tabs">
            <div 
              className={`up-tab ${activeTab === 'local' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('local');
                if (selectedFile) handleClearFile();
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Upload from Local File
            </div>
            <div 
              className={`up-tab ${activeTab === 'scanner' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('scanner');
                if (selectedFile) handleClearFile();
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9"/>
                <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/>
                <rect x="6" y="14" width="12" height="8"/>
              </svg>
              Upload from Scanner
            </div>
          </div>

          {/* TAB CONTENT & FILE SELECTION */}
          {!selectedFile ? (
            activeTab === 'local' ? (
              <FileDropZone onFileSelect={handleFileSelect} />
            ) : (
              <ScannerZone onFileSelect={handleFileSelect} />
            )
          ) : (
            <MetadataForm 
              selectedFile={selectedFile}
              metadata={metadata}
              setMetadata={setMetadata}
              onClearFile={handleClearFile}
              onSubmit={handleSubmit}
              onSaveDraft={handleSaveDraft}
              isSubmitting={isSubmitting}
              activeTab={activeTab}
            />
          )}
        </div>
      </div>
    </div>
  );
}
