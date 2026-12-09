from sqlalchemy.orm import Session

from app.ai.rag.embeddings import generate_embedding
from app.ai.rag.vector_store import search_similar_chunks


def retrieve_relevant_chunks(
    db: Session,
    query: str,
    top_k: int = 5,
    similarity_threshold: float = 0.35,
) -> list[dict]:
    if not query or not query.strip():
        return []

    query_embedding = generate_embedding(query)
    results = search_similar_chunks(db, query_embedding, top_k)

    relevant = []

    for chunk, distance in results:
        similarity = 1.0 - float(distance)

        if similarity < similarity_threshold:
            continue

        relevant.append({
            "chunk_id": chunk.id,
            "document_id": chunk.document_id,
            "document_title": chunk.document.title,
            "content": chunk.content,
            "similarity": round(similarity, 4),
        })

    return relevant
