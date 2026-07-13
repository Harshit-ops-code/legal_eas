import urllib.request, json, traceback

url = 'http://127.0.0.1:8000/api/v1/auth/signup'
payload = json.dumps({'name':'TestUser','email':'testuser+bot@example.com','password':'secret123'}).encode()
req = urllib.request.Request(url, data=payload, headers={'Content-Type':'application/json'})
try:
    with urllib.request.urlopen(req, timeout=15) as resp:
        print('status', resp.getcode())
        print(json.load(resp))
except Exception as e:
    print('request exception:', repr(e))
    traceback.print_exc()
