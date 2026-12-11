import React, { useEffect } from 'react';
import { generateUniqueRefNumber } from '../services/liferayApi';

const CATEGORY_OPTIONS = [
  { label: 'Financial', value: 'financial' },
  { label: 'Legal', value: 'legal' },
  { label: 'HR', value: 'hr' },
  { label: 'Operations', value: 'operations' },
  { label: 'IT', value: 'it' },
  { label: 'Procurement', value: 'procurement' },
  { label: 'Compliance', value: 'compliance' }
];

const DEPARTMENT_OPTIONS = [
  { label: 'Finance', value: 'finance' },
  { label: 'Legal', value: 'legal' },
  { label: 'Human Resources', value: 'humanResources' },
  { label: 'Operations', value: 'operations' },
  { label: 'Information Technology', value: 'informationTechnology' },
  { label: 'Procurement', value: 'procurement' },
  { label: 'Audit & Compliance', value: 'auditCompliance' }
];

const BRANCH_OPTIONS = [
  { label: 'Head Office', value: 'headOffice' },
  { label: 'North Region', value: 'northRegion' },
  { label: 'South Region', value: 'southRegion' },
  { label: 'East Region', value: 'eastRegion' }
];

const SOURCE_OPTIONS = [
  { label: 'Internal', value: 'internal' },
  { label: 'External', value: 'external' },
  { label: 'Scanner', value: 'scanner' },
  { label: 'Email', value: 'email' }
];

export default function MetadataForm({
  selectedFile,
  metadata,
  setMetadata,
  onClearFile,
  onSubmit,
  onSaveDraft,
  isSubmitting,
  activeTab
}) {
  useEffect(() => {
    if (!metadata.referenceNumber) {
      setMetadata((prev) => ({
        ...prev,
        referenceNumber: generateUniqueRefNumber()
      }));
    }
  }, [metadata.referenceNumber, setMetadata]);

  const handleChange = (field, value) => {
    setMetadata((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegenerateRefNumber = () => {
    handleChange('referenceNumber', generateUniqueRefNumber());
  };

  const formattedSize = selectedFile
    ? (selectedFile.size / (1024 * 1024)).toFixed(1) + ' MB'
    : '';

  const ext = selectedFile
    ? selectedFile.name.split('.').pop().toUpperCase()
    : 'FILE';

  return (
    <div style={{ marginTop: '16px' }}>
      {/* FILE SUMMARY BAR */}
      <div className="file-bar">
        <div className="file-bar-ico">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
        </div>
        <div>
          <div className="file-bar-name">{selectedFile ? selectedFile.name : ''}</div>
          <div className="file-bar-meta">{ext} · {formattedSize}</div>
        </div>
        <div 
          className="file-bar-rm" 
          onClick={onClearFile}
          title="Remove file"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </div>
      </div>

      {/* OBJECT METADATA FORM FIELDS */}
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">File Name <span className="req">*</span></label>
          <input 
            type="text" 
            className="form-control" 
            value={metadata.fileName} 
            readOnly 
          />
          <div className="form-hint">Auto-populated from uploaded document</div>
        </div>

        <div className="form-group">
          <label className="form-label">Scan / Upload Date <span className="req">*</span></label>
          <input 
            type="date" 
            className="form-control" 
            value={metadata.scanDate} 
            onChange={(e) => handleChange('scanDate', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Document Category <span className="req">*</span></label>
          <select 
            className="form-control" 
            value={metadata.category} 
            onChange={(e) => handleChange('category', e.target.value)}
            required
          >
            <option value="">— Select Category —</option>
            {CATEGORY_OPTIONS.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Department <span className="req">*</span></label>
          <select 
            className="form-control" 
            value={metadata.department} 
            onChange={(e) => handleChange('department', e.target.value)}
            required
          >
            <option value="">— Select Department —</option>
            {DEPARTMENT_OPTIONS.map((dept) => (
              <option key={dept.value} value={dept.value}>{dept.label}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Branch</label>
          <select 
            className="form-control" 
            value={metadata.branch} 
            onChange={(e) => handleChange('branch', e.target.value)}
          >
            <option value="">— Select Branch —</option>
            {BRANCH_OPTIONS.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Document Source</label>
          <select 
            className="form-control" 
            value={metadata.documentSource} 
            onChange={(e) => handleChange('documentSource', e.target.value)}
          >
            {SOURCE_OPTIONS.map((src) => (
              <option key={src.value} value={src.value}>{src.label}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Reference Number <span className="req">*</span></label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. REF-2026-09-17-7482" 
              value={metadata.referenceNumber} 
              onChange={(e) => handleChange('referenceNumber', e.target.value)}
            />
            <button 
              type="button"
              className="btn btn-secondary"
              style={{ whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', padding: '0 10px' }}
              title="Generate new unique Reference Number"
              onClick={handleRegenerateRefNumber}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 11-.57-8.38l5.67-5.67"/>
              </svg>
              Auto-Gen
            </button>
          </div>
          <div className="form-hint">Unique auto-generated reference number</div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Summary / Description</label>
        <textarea 
          className="form-control" 
          rows={3} 
          placeholder="Optional summary or notes about this document..."
          value={metadata.summary} 
          onChange={(e) => handleChange('summary', e.target.value)}
        />
      </div>

      {/* FORM ACTIONS */}
      <div className="form-actions">
        <button 
          type="button" 
          className="btn btn-secondary" 
          onClick={onClearFile}
          disabled={isSubmitting}
        >
          Cancel
        </button>

        <button 
          type="button" 
          className="btn btn-secondary" 
          onClick={onSaveDraft}
          disabled={isSubmitting}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 01-2-2h11l5 5v11a2 2 0 01-2 2z"/>
            <polyline points="17 21 17 13 7 13 7 21"/>
            <polyline points="7 3 7 8 15 8"/>
          </svg>
          Save as Draft
        </button>

        <button 
          type="button" 
          className="btn btn-primary" 
          onClick={() => onSubmit('pendingA1')}
          disabled={isSubmitting || !metadata.category || !metadata.department}
        >
          {isSubmitting ? (
            <>
              <span className="spinner"></span>
              Uploading &amp; Saving Object...
            </>
          ) : (
            <>
              Submit for Approval
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
