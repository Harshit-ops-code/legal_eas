from sentence_transformers import SentenceTransformer

_model = None


def get_embedder():
    """Lazily load the SentenceTransformer model to optimize start-up time."""
    global _model
    if _model is None:
        try:
            print("Downloading/loading SentenceTransformer 'all-MiniLM-L6-v2'...")
            _model = SentenceTransformer("all-MiniLM-L6-v2")
        except Exception as e:
            print(f"⚠️ Error loading SentenceTransformer: {e}. Falling back to Mock Embeddings.")
            class MockEmbedder:
                def encode(self, sentences, **kwargs):
                    # Mock 384-dimension vector
                    return [[0.01] * 384 for _ in sentences]
            _model = MockEmbedder()
    return _model
