import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {getDocumentTypeStats} from "../services/dashboardChartService";

function DocumentsByType() {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const scopeId = window.themeDisplay?.getScopeGroupId();

  useEffect(() => {
    const fetchDocumentTypeStats = async () => {
      try {
        setLoading(true);

        const response = await getDocumentTypeStats({
          scopeId,
        });

        const documentTypeFacet = response.facets?.find(
          (facet) => facet.facetCriteria === "documentType",
        );

        const formattedData =
          documentTypeFacet?.facetValues?.map((item) => ({
            type: item.term,
            count: item.numberOfOccurrences,
          })) || [];

        setChartData(formattedData);
      } catch (error) {
        console.error("Failed to fetch document type statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    if (scopeId) {
      fetchDocumentTypeStats();
    }
  }, [scopeId]);

  if (loading) {
    return <div>Loading chart...</div>;
  }

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Documents by Type</h3>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="type" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="count"
              name="Documents"
              fill="#8884d8"
              activeBar={{
                fill: "pink",
                stroke: "blue",
              }}
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DocumentsByType;
