"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [scans, setScans] = useState<any[]>([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      window.location.href = "/login";
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("scanHistory");

    if (stored) {
      setScans(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">Scan History</h1>

      {scans.length === 0 && (
        <p className="text-gray-500">No scans yet</p>
      )}

      {scans.map((scan, i) => (
        <div key={i} className="border p-4 mb-3 rounded">
          <p className="font-medium">{scan.overallSafety}</p>

          {scan.detectedIngredients?.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              Ingredients: {scan.detectedIngredients.map((i: any) => i.name).join(", ")}
            </p>
          )}

          <p className="text-xs text-gray-400 mt-2">
            {new Date(scan.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}