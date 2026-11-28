"""
Automated E2E Browser Test Suite for Munaaf's 3D Case File Portfolio.
Tests cover opening, scroll-lock on interior pages, click/arrow/tab page turns,
flip latency, project dossier modal, contact copy button, back cover reset,
and mobile responsive layout.

Enforces a strict <= 45s timeout on browser launch and operations.
"""

import sys
import time
from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeoutError

URL = "http://127.0.0.1:5173"
MAX_WAIT_MS = 15000  # Per-action timeout well under 45s


def launch_browser(p):
    """Try installed Edge or Chrome first (fast, no download), else default Chromium."""
    for channel in ("msedge", "chrome", None):
        try:
            kwargs = {"headless": False, "timeout": 30000}
            if channel:
                kwargs["channel"] = channel
            browser = p.chromium.launch(**kwargs)
            print(f"[INFO] Launched browser (channel={channel or 'chromium'})")
            return browser
        except Exception:
            continue
    raise RuntimeError("Could not launch any Chromium/Edge/Chrome browser.")


def run_tests():
    errors = []
    with sync_playwright() as p:
        browser = launch_browser(p)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(MAX_WAIT_MS)

        page.on("pageerror", lambda err: errors.append(f"PageError: {err}"))
        page.on(
            "console",
            lambda msg: errors.append(f"ConsoleError: {msg.text}")
            if msg.type == "error" and "404 (Not Found)" not in msg.text
            else None,
        )

        # 0. Verify page-flip-01a.mp3 is served cleanly with 200 OK
        audio_res = page.request.get(f"{URL}/assets/page-flip-01a.mp3")
        assert audio_res.status == 200, f"page-flip-01a.mp3 failed to load: {audio_res.status}"
        print("[PASS] /assets/page-flip-01a.mp3 served with 200 OK.")

        # 1. Load Page & Verify Closed Cover (Step 0)
        print("[TEST 1] Loading portfolio & verifying closed cover...")
        page.goto(URL, wait_until="domcontentloaded", timeout=30000)
        page.get_by_text("PORTFOLIO / CASE FILE No. 2026").first.wait_for(state="visible")
        page.get_by_text("SCROLL DOWN TO UNVEIL").wait_for(state="visible")
        assert page.get_by_text("SPREAD 01 / 04").count() == 0, "Spread should not be open yet"
        print("[PASS] Closed cover rendered cleanly.")

        spread = page.get_by_test_id("active-spread")

        # 2. Scroll Down Opens Cover & Scrolling Further Turns Pages Smoothly (Horizontal Pinned Book)
        print("[TEST 2] Testing smooth scroll-driven horizontal page turns...")
        page.mouse.wheel(0, 150)
        page.get_by_text("SPREAD 01 / 04").wait_for(state="visible")
        spread.get_by_text("employee record").wait_for(state="visible")
        spread.get_by_text("case dossiers").wait_for(state="visible")

        # Verify horizontal book remains pinned at top of viewport while scrolling
        box_before = spread.bounding_box()
        time.sleep(1.35)
        page.mouse.wheel(0, 150)
        page.get_by_text("SPREAD 02 / 04").wait_for(state="visible")
        box_after = spread.bounding_box()
        assert abs(box_before["y"] - box_after["y"]) < 5, "Book should stay pinned horizontally, not scroll vertically!"

        # Scroll back to Spread 01 for modal test
        time.sleep(0.55)
        page.mouse.wheel(0, -150)
        page.get_by_text("SPREAD 01 / 04").wait_for(state="visible")
        print("[PASS] Smooth scroll-driven horizontal page turns verified.")

        # 3. Project Dossier Modal Interaction
        print("[TEST 3] Opening & closing MindEase project dossier modal...")
        spread.locator("button", has_text="MindEase").click()
        page.get_by_text("Executive Briefing").wait_for(state="visible")
        page.get_by_label("Close briefing").click()
        page.get_by_text("Executive Briefing").wait_for(state="hidden")
        print("[PASS] Project modal opened and closed.")

        # 4. Turn Pages Forward via ArrowRight & Measure Latency
        print("[TEST 4] Turning to Spread 02 via ArrowRight & checking flip speed...")
        t0 = time.perf_counter()
        page.keyboard.press("ArrowRight")
        page.get_by_text("SPREAD 02 / 04").wait_for(state="visible")
        elapsed = time.perf_counter() - t0
        assert elapsed < 2.0, f"Page flip took too long: {elapsed:.2f}s"
        spread.get_by_text("technical architecture // apps").wait_for(state="visible")
        print(f"[PASS] Spread 02 reached in {elapsed:.2f}s.")

        # 5. Turn to Spread 03 & Spread 04, Test Copy Email Button
        print("[TEST 5] Turning to Spread 03 & Spread 04...")
        page.keyboard.press("ArrowRight")
        page.get_by_text("SPREAD 03 / 04").wait_for(state="visible")
        spread.get_by_text("service history & clearance").wait_for(state="visible")

        page.keyboard.press("ArrowRight")
        page.get_by_text("SPREAD 04 / 04").wait_for(state="visible")
        spread.get_by_text("communications directory").wait_for(state="visible")
        spread.get_by_role("button", name="COPY").click()
        spread.get_by_text("COPIED").wait_for(state="visible")

        page.route(
            "**/formsubmit.co/**",
            lambda route: route.fulfill(
                status=200,
                content_type="application/json",
                body='{"success":"true"}',
            ),
        )
        spread.get_by_placeholder("e.g. Recruiter / Engineering Lead").fill("Test Recruiter")
        spread.get_by_placeholder("you@company.com").fill("recruiter@example.com")
        spread.get_by_placeholder("Write your brief or inquiry...").fill("Testing dispatch form.")
        spread.get_by_role("button", name="SEND DISPATCH").click()
        spread.get_by_text("DISPATCHED", exact=True).wait_for(state="visible")
        print("[PASS] Spread 03, Spread 04, email copy, and dispatch form verified.")

        # 6. Multi-Sheet Index Tab Jumping (01 PROFILE -> 04 CONTACT)
        print("[TEST 6] Testing Index Tab multi-sheet jump...")
        page.get_by_title("Jump to 01 PROFILE").click()
        page.get_by_text("SPREAD 01 / 04").wait_for(state="visible")
        page.get_by_title("Jump to 04 CONTACT").click()
        page.get_by_text("SPREAD 04 / 04").wait_for(state="visible")
        print("[PASS] Multi-sheet index tab jumping verified.")

        # 7. Closed Back Cover & Back to Front Cover Button
        print("[TEST 7] Testing Closed Back Cover & Back to Front Cover reset...")
        page.get_by_role("button", name="Close", exact=True).click()
        page.get_by_text("CASE FILE CLOSED").wait_for(state="visible")
        page.get_by_role("button", name="Back to Front Cover").click()
        page.get_by_text("SCROLL DOWN TO UNVEIL").wait_for(state="visible")
        print("[PASS] Back Cover & reset to Front Cover verified.")

        # 8. Mobile Responsive Fallback
        print("[TEST 8] Verifying mobile (< 900px) responsive layout...")
        page.set_viewport_size({"width": 390, "height": 844})
        page.get_by_text("SCROLL TO INSPECT PAGES").wait_for(state="visible")
        print("[PASS] Mobile vertical layout verified.")

        browser.close()

    if errors:
        print("\n[FAIL] Console/Page errors detected:")
        for e in errors:
            print("  -", e)
        sys.exit(1)

    print("\n[ALL TESTS PASSED] Every portfolio interaction verified cleanly!")


if __name__ == "__main__":
    try:
        run_tests()
    except PlaywrightTimeoutError as exc:
        print(f"[TIMEOUT FAIL] Operation exceeded limit: {exc}")
        sys.exit(1)
    except Exception as exc:
        print(f"[FAIL] {exc}")
        sys.exit(1)
