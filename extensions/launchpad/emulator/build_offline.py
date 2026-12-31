#!/usr/bin/env python3
"""Build a single-file offline copy of the Launchpad emulator.

Inlines style.css and app.js into launchpad-emulator-offline.html so the page
works from file:// on a computer or phone with no network or extra files.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "launchpad-emulator-offline.html"


def main() -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    js = (ROOT / "app.js").read_text(encoding="utf-8").replace("</script", "<\\/script")

    link = '<link rel="stylesheet" href="style.css">'
    script = '<script src="app.js"></script>'
    if link not in html or script not in html:
        raise SystemExit("index.html is missing the style.css link or app.js script tag")

    html = html.replace(link, f"<style>\n{css}\n</style>", 1)
    html = html.replace(script, f"<script>\n{js}\n</script>", 1)

    # Guard against accidental external dependencies in the offline build.
    for marker in ("href=\"style.css\"", "src=\"app.js\"", "http://", "https://"):
        if marker in html:
            raise SystemExit(f"offline build still contains external reference: {marker}")

    OUT.write_text(html, encoding="utf-8")
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
