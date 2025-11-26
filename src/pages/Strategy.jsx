import { useState } from "react";
import { askStrategy } from "../api/api";
import Card from "../components/Card";
import ReactMarkdown from "react-markdown";

export default function Strategy() {
  const [year, setYear] = useState(new Date().getFullYear() + 1);
  const [event, setEvent] = useState("");
  const [query, setQuery] = useState("");
  const [strategy, setStrategy] = useState("");
  const [loading, setLoading] = useState(false);

  async function getStrategy() {
    if (!query || !event) return;
    setLoading(true);
    setStrategy("");
    try {
      const res = await askStrategy({
        query,
        year: Number(year),
        event
      });
      setStrategy(res.data.strategy);
    } catch (error) {
      console.error("Strategy error", error);
      setStrategy("Failed to generate strategy. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card title="AI Race Strategy 🧠" className="min-h-[600px] flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Target Year</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Target Grand Prix</label>
            <input
              type="text"
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              placeholder="e.g. Bahrain"
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto mb-6 p-6 bg-ferrariBlack/30 rounded-lg border border-white/5">
          {strategy ? (
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>{strategy}</ReactMarkdown>
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-xl">Ask for a race strategy prediction.</p>
              <p className="text-sm mt-2">Example: "What is the optimal pit stop strategy?"</p>
            </div>
          )}
        </div>

        <div className="relative">
          <textarea
            className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded-lg p-4 text-white focus:outline-none focus:border-ferrariRed focus:ring-1 focus:ring-ferrariRed transition-all resize-none"
            placeholder="Describe your strategy query..."
            rows={3}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          ></textarea>
          <button
            onClick={getStrategy}
            disabled={loading || !event || !query}
            className="absolute bottom-4 right-4 bg-ferrariRed hover:bg-ferrariDarkRed text-white px-6 py-2 rounded-md font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Analyzing..." : "Generate Strategy"}
          </button>
        </div>
      </Card>
    </div>
  );
}
