from pathlib import Path

from docx import Document
from pypdf import PdfReader

from app.ai.rag.chunking import chunk_text
from app.ai.rag.embeddings import generate_embeddings


SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".txt", ".md"}


def extract_text_from_file(file_path: str) -> str:
    path = Path(file_path)

    if not path.exists() or not path.is_file():
        raise FileNotFoundError(f"Document not found: {file_path}")

    extension = path.suffix.lower()

    if extension not in SUPPORTED_EXTENSIONS:
        raise ValueError(f"Unsupported document format: {extension}")

    if extension == ".pdf":
        reader = PdfReader(str(path))

        if reader.is_encrypted:
            raise ValueError("Encrypted PDF files are not supported.")

        text = "\n".join(
            page.extract_text() or ""
            for page in reader.pages
        )

    elif extension == ".docx":
        document = Document(str(path))

        paragraphs = [
            paragraph.text
            for paragraph in document.paragraphs
            if paragraph.text.strip()
        ]

        table_text = [
            " | ".join(cell.text.strip() for cell in row.cells)
            for table in document.tables
            for row in table.rows
        ]

        text = "\n".join(paragraphs + table_text)

    else:
        text = path.read_text(encoding="utf-8-sig")

    text = text.strip()

    if not text:
        raise ValueError(
            "No readable text was found. Scanned PDFs require OCR."
        )

    return text


def process_document_file(file_path: str) -> dict:
    text = extract_text_from_file(file_path)
    chunks = chunk_text(text)

    if not chunks:
        raise ValueError("Document produced no searchable chunks.")

    embeddings = generate_embeddings(chunks)

    return {
        "text": text,
        "chunks": chunks,
        "embeddings": embeddings,
        "chunk_count": len(chunks),
    }
