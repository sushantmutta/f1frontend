import { useState } from "react";
import { askQA } from "../api/api";
import Card from "../components/Card";

export default function QA() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask() {
    if (!query) return;
    setLoading(true);
    try {
      const res = await askQA(query);
      setAnswer(res.data.answer);
    } catch (error) {
      console.error("QA Error:", error);
      setAnswer("Error fetching answer. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card title="Telemetry QA (LLM)" className="min-h-[600px] flex flex-col">
        <div className="flex-1 overflow-y-auto mb-6 p-4 bg-ferrariBlack/30 rounded-lg border border-white/5">
          {answer ? (
            <div className="prose prose-invert max-w-none">
              <p className="text-lg leading-relaxed text-gray-200">{answer}</p>
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-xl">Ask a question about the current session.</p>
              <p className="text-sm mt-2">Example: "What was Verstappen's fastest lap?"</p>
            </div>
          )}
        </div>

        <div className="relative">
          <textarea
            className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded-lg p-4 text-white focus:outline-none focus:border-ferrariRed focus:ring-1 focus:ring-ferrariRed transition-all resize-none"
            placeholder="Ask any question..."
            rows={3}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                ask();
              }
            }}
          ></textarea>
          <button
            onClick={ask}
            disabled={loading}
            className="absolute bottom-4 right-4 bg-ferrariRed hover:bg-ferrariDarkRed text-white px-6 py-2 rounded-md font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>
        </div>
      </Card>
    </div>
  );
}
