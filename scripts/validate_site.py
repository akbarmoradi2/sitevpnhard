#!/usr/bin/env python3
"""Dependency-free checks for the HardVpn static site and Pages deployment."""
from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
SITE_ROOTS = ("assets", "download", "privacy", "terms")
ROUTES = ("android", "windows", "ios", "macos")


class LocalReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        for key in ("href", "src"):
            value = attributes.get(key, "")
            if value and not value.startswith(("#", "//", "http:", "https:", "mailto:", "data:", "javascript:")):
                self.references.append(value)


def fail(message):
    print(f"FAIL: {message}", file=sys.stderr)
    raise SystemExit(1)


def site_files(root):
    files = {Path("index.html"), Path(".nojekyll")}
    for folder in SITE_ROOTS:
        files.update(path.relative_to(root) for path in (root / folder).rglob("*") if path.is_file())
    return files


def validate_bundle():
    source_files = site_files(ROOT)
    production = ROOT / "production"
    if not production.is_dir():
        fail("production/ folder is missing")
    production_files = site_files(production)
    if source_files != production_files:
        missing = sorted(map(str, source_files - production_files))
        extra = sorted(map(str, production_files - source_files))
        fail(f"production bundle file list differs (missing={missing}, extra={extra})")
    for relative in sorted(source_files):
        source = ROOT / relative
        published = production / relative
        if source.read_bytes() != published.read_bytes():
            fail(f"production copy is out of date: {relative}")

    html_pages = sorted(production.rglob("*.html"))
    if len(html_pages) < 7:
        fail(f"expected homepage, four platform pages, privacy and terms; found {len(html_pages)} HTML pages")
    for page in html_pages:
        parser = LocalReferences()
        parser.feed(page.read_text(encoding="utf-8"))
        for reference in parser.references:
            clean = reference.split("#", 1)[0].split("?", 1)[0]
            target = (page.parent / clean).resolve()
            if target.is_dir():
                target /= "index.html"
            if not target.is_file():
                fail(f"broken local reference in {page.relative_to(production)}: {reference}")

    for route in ROUTES:
        if not (production / "download" / route / "index.html").is_file():
            fail(f"missing platform page: {route}")


def validate_workflows():
    deploy = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    validate = (ROOT / ".github/workflows/validate.yml").read_text(encoding="utf-8")
    required_deploy = (
        "push:",
        "- main",
        "name: github-pages",
        "contents: read",
        "pages: write",
        "id-token: write",
        "path: production",
        "actions/deploy-pages@v4",
    )
    for marker in required_deploy:
        if marker not in deploy:
            fail(f"Pages deployment workflow is missing {marker!r}")
    if "pull_request:" in deploy or "workflow_dispatch:" in deploy or "arena/00571745-sitevpnhard" in deploy:
        fail("production workflow must deploy only on push to main")
    if "branches:\n      - main" not in deploy:
        fail("production workflow must explicitly target only main")
    if "pull_request:" not in validate or "scripts/validate_site.py" not in validate:
        fail("PR validation workflow is missing its PR trigger or static-site checks")
    if "actions/deploy-pages" in validate or "pages: write" in validate or "id-token: write" in validate:
        fail("PR validation workflow must not request Pages deployment permissions")


def main():
    validate_bundle()
    validate_workflows()
    print("PASS: production bundle matches source files.")
    print("PASS: all HTML routes and relative assets resolve.")
    print("PASS: deployment is main-push-only; PR validation is separate.")


if __name__ == "__main__":
    main()
