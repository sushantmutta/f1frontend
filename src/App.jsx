import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import UploadTelemetry from "./pages/UploadTelemetry";
import LoadSession from "./pages/LoadSession";
import SaveDriver from "./pages/SaveDriver";
import QA from "./pages/QA";
import Strategy from "./pages/Strategy";
import Chart from "./pages/Chart";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<UploadTelemetry />} />
          <Route path="/session" element={<LoadSession />} />
          <Route path="/driver" element={<SaveDriver />} />
          <Route path="/qa" element={<QA />} />
          <Route path="/strategy" element={<Strategy />} />
          <Route path="/chart" element={<Chart />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
