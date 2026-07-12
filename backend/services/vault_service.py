"""Legal vault file storage operations via Supabase Storage."""
import uuid
from utils.supabase import get_supabase_client

BUCKET = "legal-vault"


class VaultService:
    async def list(self) -> list[dict]:
        # TODO: query Supabase for current user's documents
        return []

    async def upload(self, contents: bytes, filename: str, content_type: str) -> dict:
        sb = get_supabase_client()
        doc_id = str(uuid.uuid4())
        path = f"{doc_id}/{filename}"

        sb.storage.from_(BUCKET).upload(
            path, contents, {"content-type": content_type}
        )

        return {"id": doc_id, "name": filename, "path": path}

    async def delete(self, doc_id: str) -> None:
        # TODO: delete from Supabase Storage and DB
        pass

    async def get_download_url(self, doc_id: str) -> dict:
        sb = get_supabase_client()
        # TODO: generate signed URL
        return {"url": ""}
