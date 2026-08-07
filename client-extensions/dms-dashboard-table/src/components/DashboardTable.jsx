import { useEffect, useState } from "react";
import { getDashboardTable } from "../services/dashboardService";

export default function DashboardTable() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  async function loadDocuments() {
    try {
      const response = await getDashboardTable();

      setDocuments(response.items);
    } catch (err) {
      console.error(err);
      setError("Unable to load documents.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p>Loading documents...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <div class="table-card">
        <div className="table-header">
          <h3>Recent Documents</h3>

          <button>View All</button>
        </div>

        <table className="dms-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Type</th>
              <th>Status</th>
              <th>Modified</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((document) => (
              <tr key={document.id}>
                <td>{document.documentName}</td>

                <td>{document.documentType.name}</td>

                <td>
                  <span
                    className={`status ${document.documentStatus.name.toLowerCase()}`}
                  >
                    {document.documentStatus.name}
                  </span>
                </td>
                <td>{formatDate(document.modifiyDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
