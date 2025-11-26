import { useState } from "react";
import { askChart } from "../api/api";
import Card from "../components/Card";

export default function Chart() {
  const [query, setQuery] = useState("");
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);

  async function ask() {
    if (!query) return;
    setLoading(true);
    try {
      const res = await askChart(query);
      setImg(res.data.image_base64);
    } catch (error) {
      console.error("Chart Error:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <Card title="Telemetry Chart Generator" className="min-h-[600px] flex flex-col">
        <div className="flex-1 flex items-center justify-center bg-ferrariBlack/30 rounded-lg border border-white/5 mb-6 min-h-[400px]">
          {img ? (
            <img src={`data:image/png;base64,${img}`} className="rounded-lg shadow-2xl max-h-[600px]" alt="Generated Chart" />
          ) : (
            <div className="text-center text-gray-500">
              <span className="text-4xl block mb-4">📊</span>
              <p>Enter a prompt to generate a telemetry chart.</p>
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <textarea
            className="flex-1 bg-ferrariBlack border border-ferrariRed/30 rounded-lg p-4 text-white focus:outline-none focus:border-ferrariRed focus:ring-1 focus:ring-ferrariRed transition-all resize-none"
            placeholder="Example: 'Plot speed vs distance for VER'"
            rows={2}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          ></textarea>

          <button
            onClick={ask}
            disabled={loading}
            className="bg-ferrariRed hover:bg-ferrariDarkRed text-white px-8 py-2 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-end h-full"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </Card>
    </div>
  );
}
