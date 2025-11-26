import { useState } from "react";
import { uploadParquet } from "../api/api";
import Card from "../components/Card";

export default function UploadTelemetry() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function upload() {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadParquet(formData);
      setMsg(res.data.message);
    } catch (error) {
      console.error("Upload error", error);
      setMsg("Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card title="Upload Telemetry Data 📤">
        <div className="border-2 border-dashed border-ferrariRed/30 rounded-xl p-10 text-center hover:bg-white/5 transition-colors cursor-pointer relative">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="space-y-4">
            <span className="text-4xl block">📂</span>
            <p className="text-xl font-semibold text-gray-300">
              {file ? file.name : "Drag & Drop or Click to Upload"}
            </p>
            <p className="text-sm text-gray-500">Supported formats: .csv, .json</p>
          </div>
        </div>

        <button
          onClick={upload}
          disabled={loading || !file}
          className="w-full mt-6 bg-ferrariRed hover:bg-ferrariDarkRed text-white py-3 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Uploading..." : "Upload Telemetry"}
        </button>

        {msg && (
          <div className={`mt-6 p-4 rounded-lg ${msg.includes("failed") ? "bg-red-500/20 text-red-200" : "bg-green-500/20 text-green-200"}`}>
            {msg}
          </div>
        )}
      </Card>
    </div>
  );
}
