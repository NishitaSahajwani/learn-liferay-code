import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";

import getDashboardTables from "../services/dashboardService";

function DashboardTable() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  // Search
  const [search, setSearch] = useState("");

  // Filters
  const [documentType, setDocumentType] = useState("");
  const [documentStatus, setDocumentStatus] = useState("");

  // Sorting
  const [sort, setSort] = useState("");

  const scopeId = window.themeDisplay?.getScopeGroupId();

  /*
   * Fetch data
   */
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);

        /*
         * Build Liferay filter
         */
        const filters = [];

        if (documentType) {
          filters.push(`documentType eq '${documentType}'`);
        }

        if (documentStatus) {
          filters.push(`documentStatus eq '${documentStatus}'`);
        }

        const filter = filters.join(" and ");

        const response = await getDashboardTables({
          scopeId,
          page,
          pageSize,
          search,
          filter,
          sort,
        });

        setDocuments(response.items || []);
        setTotalRows(response.totalCount || 0);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);

        setDocuments([]);
        setTotalRows(0);
      } finally {
        setLoading(false);
      }
    };

    if (scopeId) {
      fetchDocuments();
    }
  }, [scopeId, page, pageSize, search, documentType, documentStatus, sort]);

  /*
   * Table columns
   */
  const columns = [
    {
      name: "Document",
      selector: (row) => row.documentName,
      sortable: false,
    },

    {
      name: "Language Test",
      selector: (row) => row.languageTest,
      sortable: false,
    },

    {
      name: "Type",
      selector: (row) => row.documentType?.name || "-",
      sortable: false,
    },

    {
      name: "Status",
      selector: (row) => row.documentStatus?.name || "-",
      sortable: false,
    },

    {
      name: "Modified",
      selector: (row) => formatDate(row.modifiyDate),
      sortable: true,
      sortField: "modifiyDate",
    },
  ];

  /*
   * Pagination
   */
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (newPageSize) => {
    setPageSize(newPageSize);

    // Start from first page
    setPage(1);
  };

  /*
   * Modified date sorting
   */
  const handleSort = (column, sortDirection) => {
    if (column.sortField) {
      setSort(`${column.sortField}:${sortDirection}`);

      setPage(1);
    }
  };

  /*
   * Search
   */
  const handleSearch = (event) => {
    setSearch(event.target.value);

    // Start search results from first page
    setPage(1);
  };

  /*
   * Type filter
   */
  const handleTypeChange = (event) => {
    setDocumentType(event.target.value);

    setPage(1);
  };

  /*
   * Status filter
   */
  const handleStatusChange = (event) => {
    setDocumentStatus(event.target.value);

    setPage(1);
  };

  const handleViewAll = () => {
    setSearch("");
    setDocumentType("");
    setDocumentStatus("");
    setSort("");

    setPage(1);
  };

  return (
    <div className="dashboard-table-container">
      <div className="table-header">
        <h3>Recent Documents</h3>
      </div>

      {/* Search and Filters */}

      <div className="table-toolbar">
        <div className="table-filters">
          <div className="filters-wrapper">
            {/* Search */}
            <div className="search-wrapper">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="text"
                className="document-search"
                placeholder="Search documents..."
                value={search}
                onChange={handleSearch}
              />
            </div>

            {/* Type Filter */}
            <select
              className="document-filter"
              value={documentType}
              onChange={handleTypeChange}
              aria-label="Filter by document type"
            >
              <option value="">Type</option>
              <option value="PDF">PDF</option>
              <option value="Word">Word</option>
              <option value="Excel">Excel</option>
              <option value="PPT">PPT</option>
              <option value="PPT">Image</option>
            </select>

            {/* Status Filter */}
            <select
              className="document-filter"
              value={documentStatus}
              onChange={handleStatusChange}
              aria-label="Filter by document status"
            >
              <option value="">Status</option>
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="Review">Review</option>
            </select>
          </div>

          <button className="view-all-button" onClick={handleViewAll}>
            View All
          </button>
        </div>
      </div>

      {/* Data Table */}

      <DataTable
        columns={columns}
        data={documents}
        progressPending={loading}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationPerPage={pageSize}
        paginationRowsPerPageOptions={[5, 10, 20, 30]}
        onChangePage={handlePageChange}
        onChangeRowsPerPage={handleRowsPerPageChange}
        onSort={handleSort}
        highlightOnHover
        responsive
      />
    </div>
  );
}

/*
 * Date formatter
 */
function formatDate(date) {
  if (!date) {
    return "-";
  }

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default DashboardTable;
