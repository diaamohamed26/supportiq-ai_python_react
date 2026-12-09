from pathlib import Path

from sqlalchemy.orm import Session

from app.ai.rag.document_processor import (
    SUPPORTED_EXTENSIONS,
    process_document_file,
)
from app.ai.rag.retriever import retrieve_relevant_chunks
from app.ai.rag.vector_store import store_chunks
from app.models.knowledge_document import KnowledgeDocument, KnowledgeChunk


class KnowledgeService:
    def __init__(self, db: Session):
        self.db = db

    def list_documents(self):
        return (
            self.db.query(KnowledgeDocument)
            .order_by(KnowledgeDocument.created_at.desc())
            .all()
        )

    def get_document(self, document_id: int):
        return (
            self.db.query(KnowledgeDocument)
            .filter(KnowledgeDocument.id == document_id)
            .first()
        )

    def create_document(
        self,
        file_path: str,
        filename: str,
        title: str,
        file_size: int,
        created_by: int,
    ):
        extension = Path(filename).suffix.lower()

        if extension not in SUPPORTED_EXTENSIONS:
            raise ValueError(
                "Supported formats are PDF, DOCX, TXT, and Markdown."
            )

        document = KnowledgeDocument(
            title=title.strip() or Path(filename).stem,
            original_filename=Path(filename).name,
            file_type=extension.lstrip("."),
            file_size_bytes=file_size,
            status="pending",
            created_by=created_by,
        )

        self.db.add(document)
        self.db.commit()
        self.db.refresh(document)

        document_id = document.id

        try:
            processed = process_document_file(file_path)

            store_chunks(
                self.db,
                document_id,
                processed["chunks"],
                processed["embeddings"],
            )

            document = self.get_document(document_id)
            document.status = "ready"
            document.error_message = None

            self.db.commit()
            self.db.refresh(document)

            return document

        except Exception as exc:
            self.db.rollback()

            document = self.get_document(document_id)
            if document:
                document.status = "error"
                document.error_message = str(exc)[:2000]
                self.db.commit()

            raise

    def search(self, query: str, top_k: int = 5):
        return retrieve_relevant_chunks(
            db=self.db,
            query=query,
            top_k=top_k,
        )

    def delete_document(self, document_id: int) -> bool:
        document = self.get_document(document_id)

        if not document:
            return False

        self.db.delete(document)
        self.db.commit()
        return True

    def get_document_chunks(self, document_id: int):
        return (
            self.db.query(KnowledgeChunk)
            .filter(KnowledgeChunk.document_id == document_id)
            .order_by(KnowledgeChunk.chunk_index)
            .all()
        )
