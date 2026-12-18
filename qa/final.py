from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h in [("desktop",1440,900),("mobile",390,844)]:
        pg=b.new_page(viewport={"width":w,"height":h})
        pg.goto("http://localhost:5173/", wait_until="networkidle")
        y=0; total=pg.evaluate("document.body.scrollHeight")
        while y<total:
            pg.evaluate(f"window.scrollTo(0,{y})"); time.sleep(0.1); y+=600
            total=pg.evaluate("document.body.scrollHeight")
        pg.evaluate("window.scrollTo(0,0)"); time.sleep(1.0)
        pg.screenshot(path=f"qa/{name}-full.png", full_page=True)
        print(name, pg.evaluate("document.documentElement.scrollWidth"), w)
        pg.close()
    b.close()
