import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
jobs = [a.split(':') for a in sys.argv[1:]]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':900,'height':560})
        pg.on('pageerror', lambda e: print('ERR', e))
        files=[]
        for m, az, el in jobs:
            await pg.goto(f'http://localhost:5199/model-studio/view.html?m={m}&az={az}&el={el}')
            await pg.wait_for_function("document.title==='ok'", timeout=60000)
            f=f'/tmp/mv_{m}_{az}.png'; await pg.screenshot(path=f); files.append(f)
        ims=[Image.open(f).resize((450,280)) for f in files]
        sh=Image.new('RGB',(900,280*((len(ims)+1)//2)),'white')
        for i,im in enumerate(ims): sh.paste(im,((i%2)*450,(i//2)*280))
        sh.save('/tmp/models.jpg',quality=80)
        await b.close()
asyncio.run(main())
