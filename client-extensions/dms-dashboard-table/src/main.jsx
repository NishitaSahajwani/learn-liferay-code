import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

class ReactCXElement extends HTMLElement {
  connectedCallback() {
    // Render the React app directly inside the custom element container
    this.root = createRoot(this);
    this.root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }

  disconnectedCallback() {
    // Ensure proper memory clean up when removed from the DOM
    if (this.root) {
      this.root.unmount();
    }
  }
}

const ELEMENT_NAME = 'dms-dashboard-table';

if (!customElements.get(ELEMENT_NAME)) {
  customElements.define(ELEMENT_NAME, ReactCXElement);
}
