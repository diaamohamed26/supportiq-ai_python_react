import { apiRequest } from "./api";

const knowledgeService = {
  getDocuments: () => apiRequest("/knowledge/documents"),

  uploadDocument: (file, title) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);

    return apiRequest("/knowledge/documents", {
      method: "POST",
      body: formData,
    });
  },

  deleteDocument: (id) =>
    apiRequest(`/knowledge/documents/${id}`, {
      method: "DELETE",
    }),

  search: (query, topK = 5) =>
    apiRequest("/knowledge/search", {
      method: "POST",
      body: JSON.stringify({ query, top_k: topK }),
    }),
};

export default knowledgeService;
