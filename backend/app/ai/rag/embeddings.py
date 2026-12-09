from functools import lru_cache
from fastembed import TextEmbedding

EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
EMBEDDING_DIMENSIONS = 384


@lru_cache(maxsize=1)
def get_embedding_model() -> TextEmbedding:
    return TextEmbedding(model_name=EMBEDDING_MODEL)


def generate_embedding(text: str) -> list[float]:
    if not text or not text.strip():
        raise ValueError("Cannot embed empty text.")

    vector = next(get_embedding_model().embed([text.strip()]))
    return vector.tolist()


def generate_embeddings(texts: list[str]) -> list[list[float]]:
    if not texts:
        return []

    if any(not item or not item.strip() for item in texts):
        raise ValueError("All texts must be non-empty.")

    vectors = get_embedding_model().embed(
        [item.strip() for item in texts],
        batch_size=32,
    )
    return [vector.tolist() for vector in vectors]
