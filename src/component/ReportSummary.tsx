"use client";
import { MockReport } from "../utils/MockReport";

export default function ReportSummary() {
  return (
    <div className="shadow-md rounded-xl p-10">
      <h2 className="text-xl font-semibold mb-4 text-white-800">
        Report Analysis Summary
      </h2>
      <p className="text-white-600 leading-relaxed">{MockReport.summary}</p>

      <div className="mt-6">
        <button className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-[#915EFF] transition">
          Download Analysis
        </button>
      </div>
    </div>
  );
}
