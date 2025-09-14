"use client";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";

import { getSession } from "../utils/session";

export default function UploadCard() {
  const [files, setFiles] = useState<File[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const router = useRouter();

   const onDrop = (acceptedFiles: File[]) => {
    // Check session before proceeding
    const session = getSession();
    console.log(session);
    if (session) {
      alert("Session expired! Please sign in again.");
      router.push("/signin");
      return;
    }

    if (acceptedFiles.length > 0) {
       setFiles((prev) => [...prev, ...acceptedFiles]);

    }
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  const handleAnalysis = () => {
    setIsAnalyzing(true);

    // simulate backend processing delay
    setTimeout(() => {
      router.push(`/analysis/12345`); // replace demo with actual reportId from backend
    }, 5000);
  };

  return (
    <div className="shadow-md rounded-xl p-8 w-[480px] text-center">
      <h2 className="text-lg font-semibold mb-4 text-[#915EFF] text-whilte-700">
        Upload Your Medical Report
      </h2>
      <p className="text-sm text-white-400 mb-4">
        Drag and drop your files into the area below or click Add File to select manually.
      </p>

      {!isAnalyzing ? (
        <>
          {/* Dropzone */}
          <div
            {...getRootProps()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-10 cursor-pointer hover:border-purple-500 transition"
          >
            <input {...getInputProps()} />
            <p className="text-gray-400">Drag & Drop your files here</p>
          </div>

          {/* Action Buttons */}
          {files.length > 0 && (
            <div className="mt-6 flex justify-center space-x-4">
              {/* Add More */}
              <label className="cursor-pointer px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                {files.length === 0 ? "Add File" : "Add More"}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) {
                      setFiles((prev) => [...prev, e.target.files![0]]);
                    }
                  }}
                />
              </label>

              {/* Show Analysis */}
              <button
                onClick={handleAnalysis}
                className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Show Analysis
              </button>
            </div>
          )}

          {/* If no file yet */}
          {files.length === 0 && (
            <div className="mt-6">
              <label className="cursor-pointer px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-[#915EFF] transition">
                Add File
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) {
                      setFiles([e.target.files[0]]);
                    }
                  }}
                />
              </label>
            </div>
          )}
        </>
      ) : (
        // Analyzing State
        <div className="mt-8">
          <p className="text-gray-600 font-medium mb-4">
            🔍 Analyzing the reports...
          </p>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div className="bg-blue-600 h-4 rounded-full animate-pulse w-3/4"></div>
          </div>
        </div>
      )}
    </div>
  );
}
