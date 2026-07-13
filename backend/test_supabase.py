from dotenv import load_dotenv
import os
from supabase import create_client

load_dotenv()
url = os.getenv('SUPABASE_URL')
key = os.getenv('SUPABASE_SERVICE_KEY') or os.getenv('SUPABASE_KEY')
print('SUPABASE_URL=', url)
print('SERVICE_KEY present=', bool(os.getenv('SUPABASE_SERVICE_KEY')))
print('ANON_KEY present=', bool(os.getenv('SUPABASE_KEY')))
print('key len=', len(key) if key else None)
client = create_client(url, key)
print('client type=', type(client))
print('has auth=', hasattr(client, 'auth'))
