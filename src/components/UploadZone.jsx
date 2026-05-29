import { useState, useRef } from "react";
import { validatePDF, extractTextFromPDF } from "../lib/pdfExtract";

export default function UploadZone({ onTextExtracted }) {
  const [dragActive, setDragActive] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState(null);
  const [fileInfo, setFileInfo] = useState(null);
  const [pageRange, setPageRange] = useState({ start: "", end: "" });
  const [showPageRange, setShowPageRange] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    setError(null);
    setProgress(null);

    try {
      validatePDF(file);
    } catch (err) {
      setError(err.message);
      return;
    }

    setFileInfo({ name: file.name, size: (file.size / 1024 / 1024).toFixed(2) });
    setExtracting(true);

    try {
      const options = {
        onProgress: setProgress,
      };
      if (pageRange.start) options.startPage = parseInt(pageRange.start);
      if (pageRange.end) options.endPage = parseInt(pageRange.end);

      const result = await extractTextFromPDF(file, options);

      if (result.isLikelyScanned) {
        setError("This PDF appears to be scanned/image-based. Only text-based PDFs are supported.");
        setExtracting(false);
        return;
      }

      if (result.text.trim().length < 50) {
        setError("Not enough text extracted from this PDF. Try a different file or page range.");
        setExtracting(false);
        return;
      }

      onTextExtracted({
        text: result.text,
        fileName: file.name,
        totalPages: result.totalPages,
        extractedPages: result.extractedPages,
        charCount: result.charCount,
      });
    } catch (err) {
      setError("Failed to extract text from PDF. The file may be corrupted or password-protected.");
    } finally {
      setExtracting(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="upload-zone-wrapper">
      <div className="upload-zone-header">
        <h2>Upload Your PDF</h2>
        <p>Drop a textbook, lecture notes, or research paper to generate flashcards</p>
      </div>

      <div
        className={`upload-zone ${dragActive ? "drag-active" : ""} ${extracting ? "extracting" : ""}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => !extracting && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          onChange={handleChange}
          className="upload-input"
        />

        {extracting ? (
          <div className="upload-progress">
            <div className="spinner" />
            <p className="progress-text">
              Extracting text{progress ? ` — page ${progress.current} of ${progress.total}` : "..."}
            </p>
            {progress && (
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="upload-content">
            <div className="upload-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <polyline points="9 15 12 12 15 15" />
              </svg>
            </div>
            <p className="upload-label">
              <span className="upload-cta">Click to upload</span> or drag and drop
            </p>
            <p className="upload-hint">PDF files only · Max 10MB</p>
          </div>
        )}
      </div>

      {fileInfo && !extracting && (
        <div className="file-info">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
          <span>{fileInfo.name}</span>
          <span className="file-size">{fileInfo.size} MB</span>
        </div>
      )}

      <button
        className="page-range-toggle"
        onClick={() => setShowPageRange(!showPageRange)}
        type="button"
      >
        {showPageRange ? "Hide" : "Show"} page range options
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: showPageRange ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {showPageRange && (
        <div className="page-range">
          <label>
            <span>Start page</span>
            <input
              type="number"
              min="1"
              placeholder="1"
              value={pageRange.start}
              onChange={(e) => setPageRange((p) => ({ ...p, start: e.target.value }))}
            />
          </label>
          <label>
            <span>End page</span>
            <input
              type="number"
              min="1"
              placeholder="Last"
              value={pageRange.end}
              onChange={(e) => setPageRange((p) => ({ ...p, end: e.target.value }))}
            />
          </label>
        </div>
      )}

      {error && (
        <div className="upload-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
          {error}
        </div>
      )}
    </div>
  );
}
