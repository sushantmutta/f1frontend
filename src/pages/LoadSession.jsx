import { useState } from "react";
import { loadRace } from "../api/api";
import Card from "../components/Card";

export default function LoadSession() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [event, setEvent] = useState("");
  const [sessionType, setSessionType] = useState("R");
  const [overview, setOverview] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    setMsg("");
    setOverview(null);
    try {
      const res = await loadRace({
        year: Number(year),
        event,
        session_type: sessionType
      });
      setMsg(res.data.message);
      setOverview(res.data.overview);
    } catch (error) {
      console.error("Race load error", error);
      setMsg("Failed to load race. Check console for details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card title="Race Control �">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              placeholder="e.g. Bahrain"
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Session</label>
            <select
              value={sessionType}
              onChange={(e) => setSessionType(e.target.value)}
              className="w-full bg-ferrariBlack border border-ferrariRed/30 rounded p-2 text-white focus:border-ferrariRed focus:outline-none"
            >
              <option value="FP1">Practice 1</option>
              <option value="FP2">Practice 2</option>
              <option value="FP3">Practice 3</option>
              <option value="Q">Qualifying</option>
              <option value="R">Race</option>
            </select>
          </div>
        </div>

        <button
          onClick={load}
          disabled={loading}
          className="w-full bg-ferrariRed hover:bg-ferrariDarkRed text-white py-3 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
        >
          {loading ? "Loading Race Data..." : "Load Race"}
        </button>

        {msg && (
          <div className={`mt-6 p-4 rounded-lg ${msg.includes("Failed") ? "bg-red-500/20 text-red-200" : "bg-green-500/20 text-green-200"}`}>
            {msg}
          </div>
        )}
      </Card>

      {overview && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Weather Conditions 🌤️">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-ferrariBlack/50 p-4 rounded-lg border border-white/10">
                <p className="text-gray-400 text-sm">Air Temp</p>
                <p className="text-2xl font-bold text-white">{Number(overview.weather.AirTemp).toFixed(1)}°C</p>
              </div>
              <div className="bg-ferrariBlack/50 p-4 rounded-lg border border-white/10">
                <p className="text-gray-400 text-sm">Track Temp</p>
                <p className="text-2xl font-bold text-ferrariRed">{Number(overview.weather.TrackTemp).toFixed(1)}°C</p>
              </div>
              <div className="bg-ferrariBlack/50 p-4 rounded-lg border border-white/10">
                <p className="text-gray-400 text-sm">Humidity</p>
                <p className="text-2xl font-bold text-blue-400">{Number(overview.weather.Humidity).toFixed(1)}%</p>
              </div>
              <div className="bg-ferrariBlack/50 p-4 rounded-lg border border-white/10">
                <p className="text-gray-400 text-sm">Rainfall</p>
                <p className={`text-2xl font-bold ${overview.weather.Rainfall ? "text-blue-500" : "text-gray-500"}`}>
                  {overview.weather.Rainfall ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </Card>

          <Card title="Race Results 🏆" className="md:col-span-2">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 border-b border-white/10">
                    <th className="p-3">Pos</th>
                    <th className="p-3">Driver</th>
                    <th className="p-3">Team</th>
                    <th className="p-3">Time</th>
                    <th className="p-3">Points</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {overview.results.map((r, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-white">{r.ClassifiedPosition}</td>
                      <td className="p-3 text-white">{r.FullName}</td>
                      <td className="p-3 text-gray-300">{r.TeamName}</td>
                      <td className="p-3 font-mono text-ferrariYellow">{r.Time}</td>
                      <td className="p-3 text-white font-bold">{r.Points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
