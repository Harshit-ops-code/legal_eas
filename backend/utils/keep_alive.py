import asyncio
import httpx
import os


async def start_keep_alive_loop():
    """Background loop to periodically ping the API and keep it warm on Render free tier."""
    render_url = os.getenv("RENDER_URL")
    if not render_url:
        print("💡 RENDER_URL not configured. Keep-alive loop disabled.")
        return

    print(f"🚀 Starting keep-alive ping loop targeting: {render_url}")
    async with httpx.AsyncClient() as client:
        while True:
            try:
                # Wait 14 minutes between pings (Render puts free apps to sleep after 15 mins)
                await asyncio.sleep(14 * 60)
                response = await client.get(f"{render_url}/api/v1/health")
                print(f"💓 Keep-alive ping status: {response.status_code}")
            except Exception as e:
                print(f"⚠️ Keep-alive ping failed: {e}")
