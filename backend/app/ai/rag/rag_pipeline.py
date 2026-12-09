from sqlalchemy.orm import Session

from app.ai.rag.retriever import retrieve_relevant_chunks


def retrieve_context(
    db: Session,
    question: str,
    top_k: int = 5,
    similarity_threshold: float = 0.35,
) -> dict:
    results = retrieve_relevant_chunks(
        db=db,
        query=question,
        top_k=top_k,
        similarity_threshold=similarity_threshold,
    )

    if not results:
        return {
            "context": "",
            "sources": [],
            "has_context": False,
        }

    context_parts = []

    for item in results:
        context_parts.append(
            f"Source: {item['document_title']}\n"
            f"Content: {item['content']}"
        )

    return {
        "context": "\n\n---\n\n".join(context_parts),
        "sources": results,
        "has_context": True,
    }
