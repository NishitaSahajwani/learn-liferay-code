import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

import { getDocumentStatusStats } from "../services/dashboardChartService";

function DocumentsByStatus() {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const scopeId = window.themeDisplay?.getScopeGroupId();

  useEffect(() => {
    const fetchDocumentStatusStats = async () => {
      try {
        setLoading(true);

        const response = await getDocumentStatusStats({
          scopeId,
        });

        console.log("Document Status Aggregation:", response);

        const documentStatusFacet = response.facets?.find(
          (facet) => facet.facetCriteria === "documentStatus",
        );

        console.log("Document Status Facet:", documentStatusFacet);

        const formattedData =
          documentStatusFacet?.facetValues?.map((item) => ({
            status: item.term,
            count: item.numberOfOccurrences,
          })) || [];

        console.log("Document Status Chart Data:", formattedData);

        setChartData(formattedData);
      } catch (error) {
        console.error("Failed to fetch document status statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    if (scopeId) {
      fetchDocumentStatusStats();
    }
  }, [scopeId]);

  if (loading) {
    return <div>Loading chart...</div>;
  }

  const STATUS_COLORS = {
    Active: "#22C55E",
    Draft: "#FACC15",
    Review: "#3B82F6",
  };
  
  console.log('STATUS CHART DATA:', chartData);
  return (
    <div className="documents-chart-card">
      <div className="documents-chart-header">
        <h3>Documents by Status</h3>
      </div>

      <div className="documents-chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={STATUS_COLORS[entry.status] || "#CBD5E1"}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DocumentsByStatus;
