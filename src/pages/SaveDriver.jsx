import { useState } from "react";
import { saveDriver } from "../api/api";
import Card from "../components/Card";

export default function SaveDriver() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [event, setEvent] = useState("");
  const [driver, setDriver] = useState("");
  const [team, setTeam] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function save() {
    if (!driver || !team || !event) return;
    setLoading(true);
    try {
      const res = await saveDriver({ year: Number(year), event, driver, team });
      setMsg(res.data.message);
    } catch (error) {
      console.error("Save error", error);
      setMsg("Failed to save driver. Check console.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <Card title="Register Driver 🏎️">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Year</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Grand Prix</label>
            <input
              type="text"
              placeholder="e.g. Monaco"
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Driver Name</label>
            <input
              type="text"
              placeholder="e.g. Max Verstappen"
              value={driver}
              onChange={(e) => setDriver(e.target.value)}
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Team</label>
            <input
              type="text"
              placeholder="e.g. Red Bull Racing"
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>

          <button
            onClick={save}
            disabled={loading}
            className="w-full bg-ferrariRed hover:bg-ferrariDarkRed text-white py-3 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {loading ? "Saving..." : "Save Driver"}
          </button>
        </div>

        {msg && (
          <div className={`mt-6 p-4 rounded-lg ${msg.includes("Failed") ? "bg-red-500/20 text-red-200" : "bg-green-500/20 text-green-200"}`}>
            {msg}
          </div>
        )}
      </Card>
    </div>
  );
}
