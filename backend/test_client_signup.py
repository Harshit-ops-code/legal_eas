from fastapi.testclient import TestClient
import main
client = TestClient(main.app)
resp = client.post('/api/v1/auth/signup', json={'name':'TC','email':'tc+bot@example.com','password':'secret123'})
print('status', resp.status_code)
print(resp.json())
