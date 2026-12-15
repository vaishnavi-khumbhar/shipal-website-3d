# Runs the model studio in headless Chromium and saves the GLBs it builds.
import asyncio, base64, sys, pathlib
from playwright.async_api import async_playwright
OUT = pathlib.Path(__file__).parent / 'raw'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        pg.on('console', lambda m: print('console:', m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: print('PAGEERROR', e))
        await pg.goto('http://localhost:5199/model-studio/index.html')
        await pg.wait_for_function("document.title !== 'Shipal model studio'", timeout=120000)
        title = await pg.title()
        if title != 'done': print(title); sys.exit(1)
        models = await pg.evaluate('window.__models')
        for k, v in models.items():
            (OUT / f'{k}.glb').write_bytes(base64.b64decode(v))
            print(k, len(v) * 3 // 4)
        await b.close()
asyncio.run(main())
