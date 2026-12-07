#!/usr/bin/env python3
"""Dependency-free checks for the HardVpn static site and Pages deployment."""
from html.parser import HTMLParser
from pathlib import Path
import hashlib
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SITE_ROOTS = ("assets", "download", "privacy", "terms")
ROUTES = ("android", "windows", "ios", "macos")


class LocalReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []
        self.logo_count = 0
        self.language_options = set()
        self.language_labels = set()
        self.current_option = None

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        for key in ("href", "src", "data-src"):
            value = attributes.get(key, "")
            if value and not value.startswith(("#", "//", "http:", "https:", "mailto:", "data:", "javascript:")):
                self.references.append(value)
        if tag == "img" and "assets/images/hardvpn-mark.svg" in attributes.get("src", ""):
            self.logo_count += 1
        language = attributes.get("data-language")
        if tag == "button" and language in {"en", "fa"}:
            self.language_options.add(language)
            self.current_option = language

    def handle_data(self, data):
        if self.current_option and data.strip() in {"English", "پارسی"}:
            self.language_labels.add(data.strip())

    def handle_endtag(self, tag):
        if tag == "button" and self.current_option:
            self.current_option = None


def fail(message):
    print(f"FAIL: {message}", file=sys.stderr)
    raise SystemExit(1)


def site_files(root):
    files = {Path("index.html"), Path(".nojekyll")}
    for folder in SITE_ROOTS:
        files.update(path.relative_to(root) for path in (root / folder).rglob("*") if path.is_file())
    return files


def resolve_reference(page, reference, root):
    clean = reference.split("#", 1)[0].split("?", 1)[0]
    target = (page.parent / clean).resolve()
    if target.is_dir():
        target /= "index.html"
    if not target.is_file():
        fail(f"broken local reference in {page.relative_to(root)}: {reference}")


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
        if (ROOT / relative).read_bytes() != (production / relative).read_bytes():
            fail(f"production copy is out of date: {relative}")

    html_pages = sorted(production.rglob("*.html"))
    if len(html_pages) != 7:
        fail(f"expected exactly seven HTML pages; found {len(html_pages)}")
    for page in html_pages:
        parser = LocalReferences()
        parser.feed(page.read_text(encoding="utf-8"))
        for reference in parser.references:
            resolve_reference(page, reference, production)
        expected_marks = 3 if page == production / "index.html" else 2
        if parser.logo_count != expected_marks:
            fail(f"{page.relative_to(production)} must use the supplied H mark in every brand position")
        if parser.language_options != {"en", "fa"} or parser.language_labels != {"English", "پارسی"}:
            fail(f"{page.relative_to(production)} must include readable English and Persian options")
        markup = page.read_text(encoding="utf-8")
        if "iran-flag-a0b5b8ecf0c50467.svg" not in markup or "assets/img/flags/iran-lion-sun.svg" in markup:
            fail(f"{page.relative_to(production)} must use the exact owner-supplied local Lion and Sun flag")
        for dropdown_marker in ('class="language-trigger"', 'aria-haspopup="listbox"', 'class="language-menu"', 'class="language-option"', 'viewBox="0 0 24 16"'):
            if dropdown_marker not in markup:
                fail(f"{page.relative_to(production)} is missing accessible language dropdown markup: {dropdown_marker}")
    homepage = (production / "index.html").read_text(encoding="utf-8")
    if 'src="assets/images/hardvpn-mark.svg"' not in homepage or 'class="community-heart"' not in homepage:
        fail("homepage must use the supplied H emblem and retain the separate community heart")
    if 'class="hero-logo-mobile hero-logo-mobile-fa"' not in homepage or 'data-src="assets/images/hardvpn-original-logo.svg"' not in homepage:
        fail("mobile Persian hero must preserve its supplied HardVpn logo")
    if 'class="hero-logo-mobile hero-logo-mobile-en"' not in homepage or 'data-src="assets/images/hardvpn-mark.svg"' not in homepage:
        fail("English mobile hero must use the existing standalone H emblem beside its headline")
    if 'class="map-center">H</div>' in homepage:
        fail("community illustration must keep its heart separate from the HardVpn H emblem")
    if "Even in the Hardest Conditions." in homepage or "Even in the Hardest Conditions." in (ROOT / "assets/js/app.js").read_text(encoding="utf-8"):
        fail("obsolete desktop hero sentence must be removed from the HTML and translations")
    if 'Freedom to Connect.' not in homepage or 'Google Play icon for Android downloads' not in homepage or 'src="assets/images/google-play-simple.svg"' not in homepage:
        fail("homepage must use the exact English hero heading and rounded Google Play Android card icon")
    expected_copy = "A resilient, community-minded connection project built around a simple idea: an open internet should be within everyone's reach."
    if expected_copy not in homepage or expected_copy not in (ROOT / "assets/js/app.js").read_text(encoding="utf-8"):
        fail("English desktop and mobile hero descriptions must retain the exact approved wording")
    if 'classList.add("language-pending")' not in homepage:
        fail("persisted Persian language must be set before the initial render")
    if homepage.count('class="network-link primary-link ') != 9 or homepage.count('class="network-node node-') != 9 or homepage.count('class="community-heart"') != 1:
        fail("community graphic must keep its central heart connected through nine curved links to nine outer nodes")
    if homepage.count('اتصال آزاد، حتی در سخت‌ترین شرایط اینترنت') != 1 or 'class="hero-persian"' not in homepage:
        fail("mobile hero must show the single approved Persian tagline in both language modes")

    for route in ROUTES:
        if not (production / "download" / route / "index.html").is_file():
            fail(f"missing platform page: {route}")

    css = (production / "assets/css/styles.css").read_text(encoding="utf-8")
    app = (production / "assets/js/app.js").read_text(encoding="utf-8")
    for floating_rule in (".floating-header{position:fixed", ".floating-header.is-visible", "border-radius:999px", "@media(max-width:820px)", "@media(max-width:720px)", "prefers-reduced-motion:reduce"):
        if floating_rule not in css:
            fail(f"floating navigation style is missing {floating_rule!r}")
    for floating_behavior in ("createFloatingNavigation", "window.scrollY > 120", "requestAnimationFrame", "{ passive: true }", "aria-hidden", "floating.inert = !visible"):
        if floating_behavior not in app:
            fail(f"floating navigation behavior is missing {floating_behavior!r}")
    for style_rule in (
        "HardVpn Inter", "HardVpn Vazirmatn", "font-weight: 100 900", "focus-visible",
        ".language-control:focus-within", ".button:active", ".platform-card:hover",
        ".language-control.is-open .language-menu", ".language-option[aria-selected=\"true\"]",
        ".platform-icon img", ".detail-platform-icon", ".hardvpn-mark-hero", ".hero-logo-mobile", ".community-heart", ".community-network-svg", ".network-link", "@keyframes network-ripple-expand", "html.language-pending body",
        ".copy-mobile", "@media(max-width:350px)", "prefers-reduced-motion:reduce",
        "@media(max-width:950px)", "@media(max-width:720px)", "@media(max-width:390px)",
    ):
        if style_rule not in css:
            fail(f"typography/control/responsive styles are missing {style_rule!r}")
    for match in re.findall(r"url\((?:\"|')?([^\"')]+)", css):
        if match.startswith(("#", "data:", "http:", "https:", "//")):
            continue
        resolve_reference(production / "assets/css/styles.css", match, production)

    for behavior in (
        "openLanguageControl", "closeLanguageControl", "ArrowDown", "ArrowUp",
        "event.key === 'Escape'", "matchMedia('(hover: hover) and (pointer: fine)')",
        "dataset.language", "hardvpn-language",
    ):
        if behavior not in app:
            fail(f"language dropdown behavior is missing {behavior!r}")
    platform_art = (
        "assets/images/android.svg",
        "assets/images/windows.svg",
        "assets/images/apple.svg",
        "assets/images/finder.svg",
        "assets/images/google-play.svg",
        "assets/images/google-play-simple.svg",
        "assets/images/app-store.svg",
    )
    for relative in ("assets/images/hardvpn-mark.svg", "assets/images/hardvpn-original-logo.svg", "assets/images/hardvpn-mobile-logo.svg", "assets/images/iran-flag-a0b5b8ecf0c50467.svg", *platform_art):
        try:
            root = ET.parse(production / relative).getroot()
        except (ET.ParseError, OSError) as error:
            fail(f"invalid or missing SVG asset {relative}: {error}")
        if root.tag.rsplit("}", 1)[-1] != "svg":
            fail(f"asset is not an SVG document: {relative}")
    hardvpn_mark = (production / "assets/images/hardvpn-mark.svg").read_text(encoding="utf-8")
    if 'viewBox="0 0 512 512"' not in hardvpn_mark or any(color not in hardvpn_mark for color in ("#075BFF", "#08D8F2")):
        fail("supplied HardVpn H SVG must retain its original viewbox and blue/cyan gradients")
    iran_flag_path = production / "assets/images/iran-flag-a0b5b8ecf0c50467.svg"
    iran_flag = iran_flag_path.read_text(encoding="utf-8")
    iran_flag_hash = hashlib.sha256(iran_flag_path.read_bytes()).hexdigest()
    if 'viewBox="0 0 36 36"' not in iran_flag or iran_flag_hash != "a0b5b8ecf0c50467e3e40b768bc2d2d1e0b017e40c71593154f53612e54ab8a9":
        fail("Persian selector must use the exact supplied X/Twitter flag SVG with its original proportions")
    flag_notes = production / "assets/images/ATTRIBUTION.md"
    if not flag_notes.is_file() or "exact X/Twitter flag SVG supplied for the language selector" not in flag_notes.read_text(encoding="utf-8"):
        fail("Persian flag artwork provenance must identify the supplied exact X/Twitter SVG")
    logo_art = (production / "assets/images/hardvpn-original-logo.svg").read_text(encoding="utf-8")
    if "data:image/webp;base64," not in logo_art or "width=\"1254\" height=\"1254\"" not in logo_art:
        fail("original logo SVG must preserve the supplied artwork in its original 1:1 proportions")
    app_art = production / "assets/js/app.js"
    app_text = app_art.read_text(encoding="utf-8")
    if "selectedName.textContent = lang === 'fa' ? 'پارسی' : 'English'" not in app_text:
        fail("the dynamically selected Persian language label must read پارسی")
    for mapping in ("google-play-simple.svg", "apple.svg", "windows.svg", "finder.svg"):
        if mapping not in app_text:
            fail(f"platform detail pages do not map the supplied local artwork {mapping}")
    for asset in ("google-play.svg", "app-store.svg"):
        if asset not in app_text and asset not in homepage:
            if not (production / "assets/images" / asset).is_file():
                fail(f"missing supplied store badge SVG: {asset}")
    for copy_key in ("heroTitleMobile", "introTitleMobile", "downloadCopyMobile", "supportTitleMobile", "communityTitleMobile"):
        if copy_key not in app_text:
            fail(f"mobile-first bilingual copy is missing {copy_key}")
    artwork_notes = production / "assets/images/ATTRIBUTION.md"
    artwork_text = artwork_notes.read_text(encoding="utf-8") if artwork_notes.is_file() else ""
    if "owner-supplied SVG" not in artwork_text or "not currently displayed" not in artwork_text:
        fail("supplied SVG artwork provenance and unused store badge status must be documented")
    for relative in platform_art:
        if not (production / relative).is_file():
            fail(f"missing local platform artwork: {relative}")
    for glyph in ("◉", "⊞", "◌", "⌘"):
        if glyph in homepage:
            fail(f"generic platform glyph remains in the download cards: {glyph}")

    required_assets = (
        "assets/images/hardvpn-mark.svg",
        "assets/images/hardvpn-original-logo.svg",
        "assets/images/hardvpn-mobile-logo.svg",
        "assets/images/google-play-simple.svg",
        "assets/images/iran-flag-a0b5b8ecf0c50467.svg",
        "assets/images/ATTRIBUTION.md",
        *platform_art,
        "assets/fonts/inter-latin-variable.woff2",
        "assets/fonts/vazirmatn-arabic-variable.woff2",
        "assets/fonts/Inter-OFL.txt",
        "assets/fonts/Vazirmatn-OFL.txt",
    )
    for asset in required_assets:
        if not (production / asset).is_file():
            fail(f"missing local asset or font license: {asset}")
    for license_file in ("Inter-OFL.txt", "Vazirmatn-OFL.txt"):
        if "SIL OPEN FONT LICENSE Version 1.1" not in (production / "assets/fonts" / license_file).read_text(encoding="utf-8"):
            fail(f"missing OFL attribution in {license_file}")


def validate_workflows():
    deploy = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    validate = (ROOT / ".github/workflows/validate.yml").read_text(encoding="utf-8")
    required_deploy = (
        "push:", "- main", "workflow_dispatch:", "if: github.ref == 'refs/heads/main'", "name: github-pages", "contents: read",
        "pages: write", "id-token: write", "path: production", "name: github-pages", "needs: build", "artifact_name: github-pages", "actions/deploy-pages@v5",
    )
    for marker in required_deploy:
        if marker not in deploy:
            fail(f"Pages deployment workflow is missing {marker!r}")
    if "pull_request:" in deploy or "arena/00571745-sitevpnhard" in deploy:
        fail("production workflow must not deploy pull requests or Arena feature branches")
    if deploy.count("if: github.ref == 'refs/heads/main'") != 2:
        fail("push and manual Pages deployments must be restricted to main")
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
    print("PASS: all seven pages use the supplied H mark, bilingual language control, and local X/Twitter flag.")
    print("PASS: local font files, licenses, and CSS font references resolve.")
    print("PASS: all HTML routes and local assets resolve.")
    print("PASS: Pages deploy on main push or manual dispatch; PR validation is separate.")


if __name__ == "__main__":
    main()
