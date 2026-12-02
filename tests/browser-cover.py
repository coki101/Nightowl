"""Check the running cover in Chromium. Pass its local URL as the first argument."""
import sys

from playwright.sync_api import sync_playwright


def check_cover(browser, url, width, height):
    page = browser.new_page(viewport={"width": width, "height": height})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    page.goto(url)
    page.locator("#hero-title").wait_for()
    assert page.locator("section").count() == 1
    assert page.locator("footer, .menu-toggle, .explore-link").count() == 0
    assert page.locator(".metrics > div").count() == 4
    assert page.locator(".hero-owl").evaluate("img => img.complete && img.naturalWidth > 0")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert page.evaluate("""[...document.querySelectorAll('a[href^="#"]')]
        .every(a => document.getElementById(a.hash.slice(1)))""")
    assert page.locator(".btn.primary").count() == 2
    assert page.locator(".contract:visible").count() == 1
    motion = page.locator("[data-motion]")
    motion.click()
    assert motion.get_attribute("aria-pressed") == "true"
    assert page.locator("html").get_attribute("data-motion-state") == "off"
    motion.click()
    assert motion.get_attribute("aria-pressed") == "false"
    page.locator("[data-open-model]").click()
    page.wait_for_function("""/triangles|3D unavailable/.test(
        document.querySelector('[data-model-status]').textContent)""")
    page.keyboard.press("Escape")
    assert not page.locator("dialog").is_visible()
    assert page.locator("[data-open-model]").evaluate("el => el === document.activeElement")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_function("document.documentElement.dataset.motionState === 'off'")
    assert not errors, errors
    print(f"{width} x {height} OK")
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for width, height in [(1680, 900), (1024, 768), (768, 1024), (390, 844), (320, 700)]:
            check_cover(browser, sys.argv[1] if len(sys.argv) > 1 else "http://localhost:5173", width, height)
        browser.close()
