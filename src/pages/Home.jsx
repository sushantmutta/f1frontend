import Card from "../components/Card";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-ferrariRed to-ferrariYellow mb-4">
          SCUDERIA TELEMETRY
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Advanced AI-powered telemetry analysis for Formula 1 data. Optimize strategy, analyze driver performance, and visualize race data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="Race Control 🏁">
          <p className="text-gray-300 mb-4">Real-time session management and data ingestion.</p>
          <div className="h-24 bg-ferrariBlack/50 rounded-lg border border-ferrariRed/20 flex items-center justify-center">
            <span className="text-ferrariRed font-mono">NO SESSION ACTIVE</span>
          </div>
        </Card>

        <Card title="AI Analyst 🤖">
          <p className="text-gray-300 mb-4">Ask questions about race strategy and telemetry.</p>
          <div className="h-24 bg-ferrariBlack/50 rounded-lg border border-ferrariRed/20 flex items-center justify-center">
            <span className="text-green-500 font-mono">SYSTEM ONLINE</span>
          </div>
        </Card>

        <Card title="Data Viz 📊">
          <p className="text-gray-300 mb-4">Generate charts and heatmaps instantly.</p>
          <div className="h-24 bg-ferrariBlack/50 rounded-lg border border-ferrariRed/20 flex items-center justify-center">
            <span className="text-ferrariYellow font-mono">READY</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
