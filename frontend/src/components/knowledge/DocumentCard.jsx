import {
  FileText,
  File,
  FileType,
  Trash2,
  Clock,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

const formatSize = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";
  return new Date(date).toLocaleDateString();
};

const statusStyles = {
  ready: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  processing: "bg-blue-50 text-blue-700",
  error: "bg-red-50 text-red-700",
};

export default function DocumentCard({ document, onDelete, deleting }) {
  const status = String(document.status || "pending").toLowerCase();

  const StatusIcon =
    status === "ready"
      ? CheckCircle2
      : status === "error"
        ? AlertCircle
        : status === "processing"
          ? LoaderCircle
          : Clock;

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {document.file_type === "pdf" ? (
          <FileType size={23} />
        ) : (
          <FileText size={23} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-slate-900">
          {document.title || document.original_filename || "Untitled document"}
        </h3>
        <p className="mt-1 truncate text-sm text-slate-500">
          {document.original_filename || "Uploaded document"}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span>{formatSize(document.file_size_bytes)}</span>
          <span>{formatDate(document.created_at)}</span>
        </div>

        {status === "error" && document.error_message && (
          <p className="mt-2 text-xs text-red-600">
            {document.error_message}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
            statusStyles[status] || statusStyles.pending
          }`}
        >
          <StatusIcon
            size={14}
            className={status === "processing" ? "animate-spin" : ""}
          />
          {status}
        </span>

        <button
          type="button"
          onClick={() => onDelete(document.id)}
          disabled={deleting}
          title="Delete document"
          aria-label="Delete document"
          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}
