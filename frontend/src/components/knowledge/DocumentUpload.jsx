import { useRef, useState } from "react";
import { UploadCloud, FileText, X } from "lucide-react";

const MAX_SIZE = 10 * 1024 * 1024;
const ACCEPTED = [".pdf", ".docx", ".txt", ".md"];

export default function DocumentUpload({ onUpload, uploading }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const selectFile = (selected) => {
    setError("");

    if (!selected) return;

    const extension = `.${selected.name.split(".").pop().toLowerCase()}`;

    if (!ACCEPTED.includes(extension)) {
      setError("Only PDF, DOCX, TXT, and MD files are supported.");
      return;
    }

    if (selected.size > MAX_SIZE) {
      setError("The maximum file size is 10 MB.");
      return;
    }

    setFile(selected);
    setTitle(selected.name.replace(/\.[^/.]+$/, ""));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!file) {
      setError("Please select a document first.");
      return;
    }

    if (!title.trim()) {
      setError("Please enter a document title.");
      return;
    }

    try {
      await onUpload(file, title.trim());
      setFile(null);
      setTitle("");
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      setError(err.message || "Unable to upload the document.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
          <UploadCloud size={22} />
        </div>
        <div>
          <h2 className="font-bold text-slate-900">Upload documents</h2>
          <p className="text-sm text-slate-500">
            Add documents to your AI knowledge base.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-5 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center transition hover:border-blue-400 hover:bg-blue-50/40"
      >
        <UploadCloud size={30} className="text-blue-600" />
        <span className="mt-3 text-sm font-semibold text-slate-800">
          Click to choose a document
        </span>
        <span className="mt-1 text-xs text-slate-500">
          PDF, DOCX, TXT or MD · Maximum 10 MB
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt,.md"
        className="hidden"
        onChange={(event) => selectFile(event.target.files?.[0])}
      />

      {file && (
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <FileText className="shrink-0 text-blue-600" size={20} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800">
              {file.name}
            </p>
            <p className="text-xs text-slate-500">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFile(null);
              if (inputRef.current) inputRef.current.value = "";
            }}
            className="rounded-lg p-1 text-slate-400 hover:bg-white hover:text-red-500"
            aria-label="Remove selected file"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {file && (
        <div className="mt-4">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Document title
          </label>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={200}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Enter document title"
          />
        </div>
      )}

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!file || uploading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {uploading ? "Uploading and processing..." : "Upload document"}
      </button>
    </form>
  );
}
