import { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  FileText,
  RefreshCw,
  Database,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

import knowledgeService from "../../services/knowledgeService";
import DocumentCard from "../../components/knowledge/DocumentCard";
import DocumentUpload from "../../components/knowledge/DocumentUpload";
import KnowledgeSearch from "../../components/knowledge/KnowledgeSearch";

export default function AgentKnowledgeBase() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const loadDocuments = useCallback(async () => {
    try {
      setError("");
      const response = await knowledgeService.getDocuments();
      const items = Array.isArray(response)
        ? response
        : response?.items || response?.documents || response?.results || [];
      setDocuments(items);
    } catch (err) {
      setError(err.message || "Unable to load knowledge documents.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const handleUpload = async (file, title) => {
    setUploading(true);
    try {
      await knowledgeService.uploadDocument(file, title);
      toast.success("Document uploaded and processed successfully.");
      await loadDocuments();
    } catch (err) {
      toast.error(err.message || "Document upload failed.");
      throw err;
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document and its indexed content?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    try {
      await knowledgeService.deleteDocument(id);
      setDocuments((current) =>
        current.filter((document) => document.id !== id)
      );
      toast.success("Document deleted.");
    } catch (err) {
      toast.error(err.message || "Unable to delete document.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSearch = async (query) => {
    setSearching(true);
    setSearched(false);
    try {
      const response = await knowledgeService.search(query, 5);
      setSearchResults(
        Array.isArray(response) ? response : response?.results || []
      );
      setSearched(true);
    } catch (err) {
      toast.error(err.message || "Knowledge search failed.");
      setSearchResults([]);
      setSearched(true);
    } finally {
      setSearching(false);
    }
  };

  const readyCount = documents.filter(
    (document) => document.status === "ready"
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
            <BookOpen size={17} />
            AI KNOWLEDGE MANAGEMENT
          </div>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Knowledge Base
          </h1>
          <p className="mt-2 text-slate-500">
            Manage the documents that power SupportIQ AI answers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            loadDocuments();
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            type="button"
            onClick={loadDocuments}
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Database size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total documents</p>
            <p className="text-2xl font-bold text-slate-900">
              {documents.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <CheckCircle2 size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Ready for AI search</p>
            <p className="text-2xl font-bold text-slate-900">{readyCount}</p>
          </div>
        </div>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <DocumentUpload onUpload={handleUpload} uploading={uploading} />
        <KnowledgeSearch
          onSearch={handleSearch}
          results={searchResults}
          loading={searching}
          searched={searched}
        />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Uploaded documents
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Documents stored and indexed for retrieval.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {documents.length} documents
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Loading documents...
          </div>
        ) : documents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <FileText className="mx-auto text-slate-300" size={38} />
            <h3 className="mt-3 font-semibold text-slate-800">
              No documents yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Upload your first document to start building your AI knowledge base.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {documents.map((document) => (
              <DocumentCard
                key={document.id}
                document={document}
                onDelete={handleDelete}
                deleting={deletingId === document.id}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
