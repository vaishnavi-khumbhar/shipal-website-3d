import asyncio, base64, subprocess, pathlib, shutil
from playwright.async_api import async_playwright
FR = pathlib.Path('/tmp/film'); shutil.rmtree(FR, ignore_errors=True); FR.mkdir()
FPS, DUR = 24, 8
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width':1280,'height':720})
        pg.on('pageerror', lambda e: print('ERR', e))
        await pg.clock.install()
        await pg.goto('http://localhost:5199/model-studio/film.html')
        for _ in range(60):
            await pg.clock.run_for(200)
            await asyncio.sleep(0.3)
            if await pg.evaluate('!!window.__ready && document.querySelector("canvas") !== null'): break
        await asyncio.sleep(4); await pg.clock.run_for(3000)
        await pg.evaluate('window.__go = true')
        await pg.clock.run_for(1500)
        # restart virtual time origin: reload clock offsets by just rendering forward
        for i in range(FPS * DUR):
            await pg.clock.run_for(round((i + 1) * 1000 / FPS) - round(i * 1000 / FPS))
            data = await pg.evaluate('document.querySelector("canvas").toDataURL("image/jpeg", .92)')
            (FR / f'{i:04d}.jpg').write_bytes(base64.b64decode(data.split(',')[1]))
        await b.close()
asyncio.run(main())
out = pathlib.Path(__file__).parent.parent / 'public' / 'media'
out.mkdir(exist_ok=True)
subprocess.run(['ffmpeg','-y','-v','error','-framerate',str(FPS),'-i','/tmp/film/%04d.jpg','-c:v','libx264','-preset','veryfast','-crf','29','-vf','split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0','-pix_fmt','yuv420p','-movflags','+faststart',str(out/'shipal-film.mp4')], check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/film/0100.jpg','-q:v','4',str(out/'shipal-film-poster.jpg')], check=True)
print('ok')
