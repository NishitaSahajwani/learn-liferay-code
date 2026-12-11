import { useEffect, useMemo, useState } from "react";
import getDmsInternals from "../services/dmsInternalService";
import { PdfIcon, XLSX, DOCX, Image } from "./IconFile";

function MyDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [documentTypeFilter, setDocumentTypeFilter] = useState("All Types");

  /*
   * Fetch documents
   */
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);

        const response = await getDmsInternals();

        console.log("DMS Internal API Response:", response);

        setDocuments(response.items || []);
      } catch (error) {
        console.error("Failed to fetch DMS documents:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  /*
   * Get unique statuses from API response
   */
  const statuses = useMemo(() => {
    const uniqueStatuses = [
      ...new Set(
        documents.map((document) => document.dmsStatus?.name).filter(Boolean),
      ),
    ];

    return uniqueStatuses;
  }, [documents]);

  /*
   * Get document type from file extension
   *
   * Example:
   * document.pdf -> PDF
   * image.png    -> PNG
   * photo.jpg    -> JPG
   * report.xlsx  -> XLSX
   */
  const getDocumentType = (fileName) => {
    if (!fileName) {
      return "";
    }

    const parts = fileName.split(".");

    if (parts.length <= 1) {
      return "";
    }

    return parts.pop().toUpperCase();
  };

  /*
   * Get unique document types from API response
   */
  const documentTypes = useMemo(() => {
    const uniqueTypes = [
      ...new Set(
        documents
          .map((document) => getDocumentType(document.fileName))
          .filter(Boolean),
      ),
    ];

    return uniqueTypes;
  }, [documents]);

  /*
   * Search + status + document type filtering
   */
  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      /*
       * Document name
       */
      const documentName = document.fileName?.toLowerCase() || "";

      /*
       * Category
       */
      const category = document.category?.name?.toLowerCase() || "";

      /*
       * Search text
       */
      const search = searchText.toLowerCase().trim();

      /*
       * Search matching
       */
      const matchesSearch =
        !search || documentName.includes(search) || category.includes(search);

      /*
       * Status matching
       */
      const matchesStatus =
        statusFilter === "All Statuses" ||
        document.dmsStatus?.name === statusFilter;

      /*
       * Document type
       */
      const documentType = getDocumentType(document.fileName);

      /*
       * Document type matching
       */
      const matchesDocumentType =
        documentTypeFilter === "All Types" ||
        documentType === documentTypeFilter;

      return matchesSearch && matchesStatus && matchesDocumentType;
    });
  }, [documents, searchText, statusFilter, documentTypeFilter]);

  /*
   * Convert relative file URL to absolute URL
   */
  const getFileUrl = (fileUrl) => {
    if (!fileUrl) {
      return "#";
    }

    if (fileUrl.startsWith("http")) {
      return fileUrl;
    }

    return `${window.location.origin}${fileUrl}`;
  };

  /*
   * Format uploaded / updated dates
   */
  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /*
   * Relative time
   */
  const getRelativeTime = (date) => {
    if (!date) {
      return "-";
    }

    const now = new Date();
    const updated = new Date(date);

    const difference = now.getTime() - updated.getTime();

    const seconds = Math.floor(difference / 1000);

    const minutes = Math.floor(seconds / 60);

    const hours = Math.floor(minutes / 60);

    const days = Math.floor(hours / 24);

    if (seconds < 60) {
      return "Just now";
    }

    if (minutes < 60) {
      return `${minutes}m ago`;
    }

    if (hours < 24) {
      return `${hours}h ago`;
    }

    if (days === 1) {
      return "1 day ago";
    }

    if (days < 30) {
      return `${days} days ago`;
    }

    return formatDate(date);
  };

  /*
   * Status CSS class
   */
  const getStatusClass = (status) => {
    switch (status) {
      case "Approved":
        return "status-approved";

      case "Rejected":
        return "status-rejected";

      case "Draft":
        return "status-draft";

      case "Pending Approval 1":
      case "Pending A1":
        return "status-pending-a1";

      case "Pending Approval 2":
      case "Pending A2":
        return "status-pending-a2";

      default:
        return "status-default";
    }
  };

  /*
   * File icon based on MIME type
   */
  const getFileIconClass = (mimeType) => {
    if (!mimeType) {
      return "file-icon-default";
    }

    if (mimeType.includes("pdf")) {
      return "file-icon-pdf";
    }

    if (mimeType.includes("excel") || mimeType.includes("spreadsheet")) {
      return "file-icon-excel";
    }

    if (mimeType.includes("word") || mimeType.includes("document")) {
      return "file-icon-word";
    }

    if (mimeType.includes("image")) {
      return "file-icon-image";
    }

    return "file-icon-default";
  };

  const getFileIcon = (mimeType) => {
    if (!mimeType) {
      return <Image />;
    }

    if (mimeType.includes("pdf")) {
      return <PdfIcon />;
    }

    if (
      mimeType.includes("excel") ||
      mimeType.includes("spreadsheet") ||
      mimeType.includes("sheet")
    ) {
      return <XLSX />;
    }

    if (mimeType.includes("word") || mimeType.includes("document")) {
      return <DOCX />;
    }

    if (mimeType.includes("image")) {
      return <Image />;
    }

    return <Image />;
  };

  /*
   * Reset filters
   */
  const handleViewAll = () => {
    setSearchText("");
    setStatusFilter("All Statuses");
    setDocumentTypeFilter("All Types");
  };

  const formatDateOnly = (dateValue) => {
  if (!dateValue) return '-';

  const date = new Date(dateValue);

  if (isNaN(date.getTime())) return '-';

  const day = String(date.getDate()).padStart(2, '0');

  const month = date.toLocaleString('en-US', {
    month: 'short',
  });

  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
};

  /*
   * Loading state
   */
  if (loading) {
    return <div className="my-documents-loading">Loading documents...</div>;
  }

  return (
    <section className="my-documents">
      {/* Header */}
      <div className="documents-page-header">
        <div>
          <h2>My Documents</h2>

          <p>All documents you have uploaded</p>
        </div>

        {/* Upload New is only a link */}
        <a href="/web/dms/upload" className="upload-new-button">
          <span>+</span>
          Upload New
        </a>
      </div>

      {/* Table Card */}
      <div className="documents-table-card">
        {/* Filters */}
        <div className="documents-toolbar">
          <div className="documents-filters">
            {/* Search */}
            <div className="document-search">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Search my documents..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="status-filter"
            >
              <option value="All Statuses">All Statuses</option>

              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {/* Document Type Filter */}
            <select
              value={documentTypeFilter}
              onChange={(event) => setDocumentTypeFilter(event.target.value)}
              className="document-type-filter"
            >
              <option value="All Types">All Types</option>

              {documentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <span className="records-count">
            {filteredDocuments.length} records
          </span>
        </div>

        {/* Table */}
        <div className="documents-table-wrapper">
          <table className="documents-table">
            <thead>
              <tr>
                <th>Document Name</th>
                <th>Category</th>
                <th>Uploaded</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="no-documents">
                    No documents found.
                  </td>
                </tr>
              ) : (
                filteredDocuments.map((document) => {
                  const fileUrl = getFileUrl(document.fileUrl);

                  const status = document.dmsStatus?.name || "-";

                  return (
                    <tr key={document.id}>
                      {/* Document */}
                      <td>
                        <div className="document-name-cell">
                          <div
                            className={`file-icon ${getFileIconClass(
                              document.fileMimeType,
                            )}`}
                          >
                            {getFileIcon(document.fileMimeType)}
                          </div>

                          <strong>{document.fileName}</strong>
                        </div>
                      </td>

                      {/* Category */}
                      <td>{document.category?.name || "-"}</td>

                      {/* Uploaded */}
                      <td>{formatDate(document.dateCreated)}</td>

                      {/* Status */}
                      <td>
                        <span
                          className={`document-status ${getStatusClass(
                            status,
                          )}`}
                        >
                          {status}
                        </span>
                      </td>

                      {/* Last Updated */}
                      <td>{getRelativeTime(document.dateModified)}</td>

                      {/* Actions */}
                      <td>
                        <div className="document-actions">
                          {/* Rejected */}
                          {status === "Rejected" && (
                            <a
                              href="/web/dms/upload"
                              className="action-button primary"
                            >
                              Resubmit
                            </a>
                          )}

                          {/* Draft */}
                          {status === "Draft" && (
                            <>
                              <button
                                type="button"
                                className="action-button primary"
                                onClick={() => console.log("Edit:", document)}
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                className="action-button"
                                onClick={() => console.log("Delete:", document)}
                              >
                                Delete
                              </button>
                            </>
                          )}

                          {/* View */}
                          {status !== "Draft" && (
                            <a
                              href={`${window.location.origin}/web/dms-2/e/document-details/45525/${document.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="action-button"
                            >
                              View
                            </a>
                          )}

                          {/* Download */}
                          {status === "Approved" && (
                            <a
                              href={fileUrl}
                              className="action-button"
                              download
                            >
                              Download
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default MyDocuments;
