from dotenv import load_dotenv
import os
import uvicorn


def main():
	load_dotenv(override=True)
	print('Loaded SUPABASE_URL=', os.getenv('SUPABASE_URL'))
	print('Loaded SUPABASE_SERVICE_KEY present=', bool(os.getenv('SUPABASE_SERVICE_KEY')))
	uvicorn.run('main:app', host='127.0.0.1', port=8000, reload=True)


if __name__ == '__main__':
	main()
