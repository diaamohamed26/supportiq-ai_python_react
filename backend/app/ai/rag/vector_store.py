from sqlalchemy.orm import Session

from app.models.knowledge_document import KnowledgeChunk


def store_chunks(
    db: Session,
    document_id: int,
    chunks: list[str],
    embeddings: list[list[float]],
) -> int:
    if len(chunks) != len(embeddings):
        raise ValueError("Chunks and embeddings must have equal lengths.")

    records = [
        KnowledgeChunk(
            document_id=document_id,
            chunk_index=index,
            content=content,
            embedding=embedding,
            token_count=len(content.split()),
        )
        for index, (content, embedding) in enumerate(zip(chunks, embeddings))
    ]

    db.add_all(records)
    db.flush()
    return len(records)


def search_similar_chunks(
    db: Session,
    embedding: list[float],
    limit: int = 5,
):
    distance = KnowledgeChunk.embedding.cosine_distance(embedding)

    return (
        db.query(KnowledgeChunk, distance.label("distance"))
        .filter(KnowledgeChunk.embedding.is_not(None))
        .order_by(distance)
        .limit(limit)
        .all()
    )
