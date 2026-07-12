import os
import io
import fitz  # PyMuPDF
from embedder import get_embedder
from retriever import get_chroma_collection


def parse_pdf(file_path: str) -> list[dict]:
    """Parse PDF and return list of page texts with metadata."""
    print(f"Parsing PDF: {file_path}")
    doc_name = os.path.basename(file_path).replace(".pdf", "").replace("_", " ").title()
    chunks = []
    try:
        doc = fitz.open(file_path)
        for page_num in range(len(doc)):
            text = doc[page_num].get_text()
            # Basic chunking: split by paragraphs
            paragraphs = text.split("\n\n")
            for i, para in enumerate(paragraphs):
                clean_para = para.strip().replace("\n", " ")
                if len(clean_para) > 50:
                    chunks.append({
                        "content": clean_para,
                        "law_name": doc_name,
                        "section": f"Page {page_num + 1}, Para {i + 1}",
                        "id": f"{doc_name.lower().replace(' ', '_')}_p{page_num}_s{i}"
                    })
    except Exception as e:
        print(f"⚠️ Error parsing PDF {file_path}: {e}")
    return chunks


def index_directory(directory_path: str):
    """Index all PDFs in the directory into ChromaDB."""
    collection = get_chroma_collection()
    if not collection:
        print("❌ Cannot index: ChromaDB collection initialization failed.")
        return

    embedder = get_embedder()

    for root, _, files in os.walk(directory_path):
        for f in files:
            if f.endswith(".pdf"):
                full_path = os.path.join(root, f)
                chunks = parse_pdf(full_path)
                if not chunks:
                    continue

                print(f"Embedding {len(chunks)} chunks...")
                texts = [c["content"] for c in chunks]
                embeddings = embedder.encode(texts, show_progress_bar=True)

                ids = [c["id"] for c in chunks]
                metadatas = [{"law_name": c["law_name"], "section": c["section"]} for c in chunks]

                # Upsert into ChromaDB
                collection.upsert(
                    ids=ids,
                    embeddings=embeddings.tolist(),
                    documents=texts,
                    metadatas=metadatas
                )
                print(f"Successfully indexed {f}!")


if __name__ == "__main__":
    docs_dir = os.path.join(os.path.dirname(__file__), "legal_docs")
    if os.path.exists(docs_dir):
        index_directory(docs_dir)
    else:
        print(f"❌ Directory {docs_dir} does not exist.")
