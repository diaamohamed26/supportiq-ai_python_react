import os
import tempfile
from pathlib import Path

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    UploadFile,
    status,
)
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.knowledge import (
    KnowledgeDocumentResponse,
    KnowledgeSearchRequest,
    KnowledgeSearchResponse,
)
from app.services.knowledge_service import KnowledgeService


router = APIRouter(prefix="/knowledge", tags=["Knowledge Base"])

MAX_FILE_SIZE = 10 * 1024 * 1024


def require_staff(user: User):
    if user.role not in ("admin", "agent"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Knowledge Base access is restricted to staff.",
        )
    return user


@router.get("/documents", response_model=list[KnowledgeDocumentResponse])
def list_documents(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)
    return KnowledgeService(db).list_documents()


@router.post(
    "/documents",
    response_model=KnowledgeDocumentResponse,
    status_code=status.HTTP_201_CREATED,
)
async def upload_document(
    file: UploadFile = File(...),
    title: str = Form(default=""),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)

    filename = Path(file.filename or "").name

    if not filename:
        raise HTTPException(400, "A filename is required.")

    extension = Path(filename).suffix.lower()

    if extension not in {".pdf", ".docx", ".txt", ".md"}:
        raise HTTPException(
            400,
            "Only PDF, DOCX, TXT, and Markdown files are supported.",
        )

    content = await file.read(MAX_FILE_SIZE + 1)

    if not content:
        raise HTTPException(400, "The uploaded file is empty.")

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(413, "Maximum upload size is 10 MB.")

    temporary_path = None

    try:
        with tempfile.NamedTemporaryFile(
            suffix=extension,
            delete=False,
        ) as temporary_file:
            temporary_file.write(content)
            temporary_path = temporary_file.name

        document = KnowledgeService(db).create_document(
            file_path=temporary_path,
            filename=filename,
            title=title or Path(filename).stem,
            file_size=len(content),
            created_by=current_user.id,
        )

        return document

    except ValueError as exc:
        raise HTTPException(400, str(exc))

    except Exception as exc:
        raise HTTPException(
            500,
            f"Document processing failed: {str(exc)[:300]}",
        )

    finally:
        if temporary_path and os.path.exists(temporary_path):
            os.remove(temporary_path)

        await file.close()


@router.get(
    "/documents/{document_id}",
    response_model=KnowledgeDocumentResponse,
)
def get_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)

    document = KnowledgeService(db).get_document(document_id)

    if not document:
        raise HTTPException(404, "Document not found.")

    return document


@router.delete("/documents/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)

    deleted = KnowledgeService(db).delete_document(document_id)

    if not deleted:
        raise HTTPException(404, "Document not found.")

    return {"message": "Document deleted successfully."}


@router.post("/search", response_model=KnowledgeSearchResponse)
def search_knowledge(
    data: KnowledgeSearchRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)

    results = KnowledgeService(db).search(
        query=data.query,
        top_k=data.top_k,
    )

    return {
        "query": data.query,
        "results": results,
        "total": len(results),
    }
