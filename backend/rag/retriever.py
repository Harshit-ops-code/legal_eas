import os
import chromadb
from .embedder import get_embedder

_collection = None


def get_chroma_collection():
    """Get or create ChromaDB persistent collection."""
    global _collection
    if _collection is not None:
        return _collection

    persist_dir = os.getenv("CHROMA_PERSIST_DIR", "./chroma_db")
    try:
        client = chromadb.PersistentClient(path=persist_dir)
        _collection = client.get_or_create_collection(
            name="indian_legal_docs",
            metadata={"hnsw:space": "cosine"}
        )
        return _collection
    except Exception as e:
        print(f"⚠️ ChromaDB initialization failed: {e}. Fallback to mock retrieval.")
        return None


# Mock legal references fallback
MOCK_LEGAL_DB = [
    {
        "text": "As per Section 50 of the Delhi Rent Control Act, civil courts are barred from entertaining suits relating to eviction of tenants or rent controller's domain.",
        "law_name": "Delhi Rent Control Act 1958",
        "section": "50",
    },
    {
        "text": "Under Section 378 of the Indian Penal Code, whoever intending to take dishonestly any movable property out of the possession of any person commits theft.",
        "law_name": "Indian Penal Code 1860",
        "section": "378",
    },
    {
        "text": "Section 125 of the Criminal Procedure Code provides a swift, summary remedy for maintenance of wives, children and parents to prevent destitution.",
        "law_name": "Code of Criminal Procedure 1973",
        "section": "125",
    },
    {
        "text": "Under Section 12 of the Consumer Protection Act 2019, a complaint can be filed by a consumer regarding defective goods or deficiency in services.",
        "law_name": "Consumer Protection Act 2019",
        "section": "12",
    },
    {
        "text": "Section 66D of the Information Technology Act 2000 penalizes cheating by personation by using computer resource with imprisonment up to 3 years.",
        "law_name": "Information Technology Act 2000",
        "section": "66D",
    },
]


def retrieve_legal_citations(query: str, limit: int = 2) -> list[dict]:
    """Retrieve relevant legal chunks grounded in Indian law."""
    collection = get_chroma_collection()
    if not collection:
        # Keyword match fallback
        query_lower = query.lower()
        results = []
        for doc in MOCK_LEGAL_DB:
            if any(k in query_lower for k in ["rent", "landlord", "theft", "maintenance", "wife", "consumer", "defect", "cyber", "hack", "scam"]):
                results.append({
                    "title": doc["law_name"],
                    "section": doc["section"],
                    "content": doc["text"]
                })
                if len(results) >= limit:
                    break
        return results if results else [{
            "title": "Constitution of India",
            "section": "Article 21",
            "content": "No person shall be deprived of his life or personal liberty except according to procedure established by law."
        }]

    try:
        embedder = get_embedder()
        query_vector = embedder.encode([query])[0]
        results = collection.query(
            query_embeddings=[query_vector],
            n_results=limit
        )

        citations = []
        if results and results["documents"]:
            for i, doc in enumerate(results["documents"][0]):
                meta = results["metadatas"][0][i] if results["metadatas"] else {}
                citations.append({
                    "title": meta.get("law_name", "Indian Legal Act"),
                    "section": meta.get("section", "General"),
                    "content": doc
                })
        return citations
    except Exception as e:
        print(f"⚠️ Chroma query failed: {e}")
        return []
