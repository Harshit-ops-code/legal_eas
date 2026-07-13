import os
from typing import Any
from supabase import create_client, Client

_client: Client | None = None


class MockStorageBucket:
    def upload(self, path: str, file: bytes, file_options: dict) -> dict:
        return {"path": path, "status": "success"}

    def get_public_url(self, path: str) -> str:
        return f"https://mock-storage.supabase.co/{path}"


class MockStorage:
    def from_(self, bucket_name: str) -> MockStorageBucket:
        return MockStorageBucket()


class MockAuthUser:
    def __init__(self, id_str: str, email: str, name: str):
        self.id = id_str
        self.email = email
        self.user_metadata = {"name": name}


class MockSession:
    def __init__(self, access_token: str):
        self.access_token = access_token


class MockAuthResponse:
    def __init__(self, user: MockAuthUser, access_token: str):
        self.user = user
        self.session = MockSession(access_token)


class MockAuth:
    def sign_in_with_password(self, credentials: dict) -> MockAuthResponse:
        user = MockAuthUser("mock-user-id", credentials["email"], "Mock User")
        return MockAuthResponse(user, "mock-access-token")

    def sign_up(self, credentials: dict) -> MockAuthResponse:
        name = credentials.get("options", {}).get("data", {}).get("name", "Mock User")
        user = MockAuthUser("mock-user-id", credentials["email"], name)
        return MockAuthResponse(user, "mock-access-token")


class MockQueryBuilder:
    def insert(self, data: Any):
        return self

    def select(self, *args, **kwargs):
        return self

    def update(self, data: Any):
        return self

    def execute(self):
        return self


class MockSupabaseClient:
    """Mock client mimicking Supabase Python SDK for local development."""
    def __init__(self):
        self.storage = MockStorage()
        self.auth = MockAuth()

    def table(self, table_name: str) -> MockQueryBuilder:
        return MockQueryBuilder()


def get_supabase_client() -> Client | MockSupabaseClient:
    """Initialize and retrieve Supabase client or a local mock fallback."""
    global _client
    if _client is not None:
        return _client

    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_KEY") or os.getenv("SUPABASE_KEY")

    if not url or not key or "your-anon-key" in key:
        print("⚠️ Supabase keys missing/placeholders. Initializing local Mock Database client.")
        return MockSupabaseClient()

    try:
        _client = create_client(url, key)
        return _client
    except Exception as e:
        print(f"⚠️ Failed to connect to Supabase: {e}. Initializing local Mock Database client.")
        return MockSupabaseClient()
