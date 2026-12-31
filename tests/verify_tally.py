"""Playwright verification for the final Astro site (Home, Projects, Timeline, Lab & 5-tap secret)."""
import functools
import http.server
import os
import socketserver
import threading
from playwright.sync_api import sync_playwright

DIST_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=DIST_DIR)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, f"http://127.0.0.1:{port}"


def check_clean_ui(page, label):
    assert not page.evaluate(
        "() => document.documentElement.scrollWidth > window.innerWidth + 1"
    ), f"[{label}] Horizontal overflow detected!"
    body = page.inner_text("body")
    assert "→" not in body and "↗" not in body, f"[{label}] Arrow symbol found!"
    assert "Abrir" not in body, f"[{label}] 'Abrir' button text found!"
    assert page.locator(".profiles a").count() == 4, f"[{label}] Expected 4 social icon links"
    assert page.locator('a[href*="tiktok"]').count() == 0, f"[{label}] TikTok link must not exist"


def run_suite():
    assert os.path.isdir(DIST_DIR), f"dist directory not found: {DIST_DIR}"
    httpd, base = start_server()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            for vp_name, viewport in [
                ("desktop", {"width": 1440, "height": 900}),
                ("mobile", {"width": 390, "height": 844}),
            ]:
                # Spanish context
                ctx = browser.new_context(viewport=viewport, locale="es-ES")
                page = ctx.new_page()
                errors = []
                page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
                page.on(
                    "console",
                    lambda msg: errors.append(f"console.{msg.type}: {msg.text}")
                    if msg.type == "error"
                    else None,
                )

                # Home (/)
                page.goto(f"{base}/", wait_until="domcontentloaded")
                page.wait_for_timeout(150)
                check_clean_ui(page, f"{vp_name}:/")
                assert page.evaluate("() => document.documentElement.lang") == "es"
                assert "Físico, científico de datos" in page.locator("h1").inner_text()
                assert page.locator(".work-item").count() == 4
                work_grid_text = page.locator(".work-grid").inner_text()
                assert "Detección de Exoplanetas" in work_grid_text, "Expected Exoplanets in featured home grid"
                assert "SHARK" not in work_grid_text, "SHARK must not appear in featured home grid"
                assert page.locator('a[href="/lab/"]').count() == 0, "Public pages must not link to /lab/"

                # Projects (/projects/) locked
                page.goto(f"{base}/projects/", wait_until="domcontentloaded")
                page.wait_for_timeout(150)
                check_clean_ui(page, f"{vp_name}:/projects-locked")
                assert page.locator(".proj-card").count() == 7, "Expected 7 public projects"
                assert "SuperControl" in page.locator(".proj-grid").inner_text(), "Expected SuperControl in public projects"
                assert page.locator('[data-cat="games"]').count() == 0, "Games tab must be hidden when locked"
                assert page.locator('[data-cat="apps"]').count() == 0, "Apps tab must be hidden when locked"

                # Secret 5-tap unlock on J logo
                for _ in range(5):
                    page.locator("#brandLogo").click()
                page.wait_for_timeout(200)
                assert page.locator(".proj-card").count() == 18, "Expected 18 projects after unlock"
                assert page.locator('[data-cat="games"]').count() == 1, "Games tab must appear when unlocked"
                assert page.locator('[data-cat="apps"]').count() == 1, "Apps tab must appear when unlocked"

                # Secret 5-tap re-lock
                for _ in range(5):
                    page.locator("#brandLogo").click()
                page.wait_for_timeout(200)
                assert page.locator(".proj-card").count() == 7, "Expected 7 projects after re-lock"
                assert page.locator('[data-cat="games"]').count() == 0

                # Timeline (/timeline/)
                page.goto(f"{base}/timeline/", wait_until="domcontentloaded")
                page.wait_for_timeout(150)
                check_clean_ui(page, f"{vp_name}:/timeline")
                assert page.locator(".tl-item").count() == 12
                assert page.locator(".tl-item.is-highlight").count() == 1, "Only active timeline item should be highlighted"
                page.locator('[data-tcat="award"]').click()
                assert page.locator(".tl-item").count() == 3

                # Hidden /lab/
                page.goto(f"{base}/lab/", wait_until="domcontentloaded")
                page.wait_for_timeout(150)
                check_clean_ui(page, f"{vp_name}:/lab")
                robots = page.locator('meta[name="robots"]').get_attribute("content")
                assert robots and "noindex" in robots
                assert page.locator(".proj-card").count() == 11
                lab_text = page.locator(".proj-grid").inner_text()
                assert "Cata a Ciegas" in lab_text, "Expected Cata a Ciegas in /lab/"
                assert "Ejercicios en Casa" in lab_text, "Expected Ejercicios en Casa in /lab/"
                assert "Network Playground" not in lab_text, "Network Playground must be removed"
                assert "Flight Gangas" not in lab_text, "Flight Gangas must be removed"

                assert not errors, f"[{vp_name}] Errors:\n" + "\n".join(errors)
                ctx.close()

                # Fallback language test (fr-FR -> en)
                ctx_fr = browser.new_context(viewport=viewport, locale="fr-FR")
                page_fr = ctx_fr.new_page()
                page_fr.goto(f"{base}/", wait_until="domcontentloaded")
                page_fr.wait_for_timeout(150)
                assert page_fr.evaluate("() => document.documentElement.lang") == "en"
                assert "Physicist, data scientist" in page_fr.locator("h1").inner_text()
                ctx_fr.close()

                print(f"{vp_name} OK")
            browser.close()
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    run_suite()
