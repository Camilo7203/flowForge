"use client";

import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface DataPoint {
  name: string;
  value: number;
  isOutlier: boolean;
}

interface OutlierChartProps {
  column: string;
  data: DataPoint[];
}

export function OutlierChart({ column, data }: OutlierChartProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">Outlier Detection: {column}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="value"
            fill="#3b82f6"
            radius={[8, 8, 0, 0]}
            onClick={(e) => {}}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 text-sm text-slate-600">
        <p>
          <span className="font-semibold text-red-600">⚠️ Outliers detected:</span> {data.filter(d => d.isOutlier).length} data point(s)
        </p>
      </div>
    </Card>
  );
}
