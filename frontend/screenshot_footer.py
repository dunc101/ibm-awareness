from playwright.sync_api import sync_playwright
import subprocess, time

server = subprocess.Popen(["npm", "run", "dev"], cwd=r"C:\duncantech\ibm-awareness\frontend", shell=True)
time.sleep(3)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 1200})
    page.goto('http://localhost:5173')
    page.wait_for_load_state('networkidle')
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_timeout(500)
    page.screenshot(path=r'C:\duncantech\ibm-awareness\frontend\footer_full.png', full_page=True)
    browser.close()

server.terminate()
