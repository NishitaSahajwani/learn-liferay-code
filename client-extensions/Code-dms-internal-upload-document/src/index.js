import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/UploadDocument.css';

class DMSUploadDocumentElement extends HTMLElement {
  connectedCallback() {
    if (!this.mountPoint) {
      this.mountPoint = document.createElement('div');
      this.appendChild(this.mountPoint);
    }
    
    if (!this.root) {
      this.root = ReactDOM.createRoot(this.mountPoint);
    }
    
    this.root.render(React.createElement(App));
  }

  disconnectedCallback() {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
  }
}

const ELEMENT_NAME = 'dms-upload-document';

if (!customElements.get(ELEMENT_NAME)) {
  customElements.define(ELEMENT_NAME, DMSUploadDocumentElement);
}

export { DMSUploadDocumentElement };
