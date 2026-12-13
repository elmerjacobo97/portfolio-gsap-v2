#!/usr/bin/env python3
"""Render content/resources/<slug>.html to PDF, preview PNGs and check the layout.

Usage (from the repo root):
    python3 .claude/skills/resource-pdf/scripts/render.py <slug> --out <preview-dir>
    python3 .claude/skills/resource-pdf/scripts/render.py <slug> --out <preview-dir> --publish

Exits 1 when the layout is broken. --publish copies the PDF to public/resources/
only when every check passes.
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

# .page hides overflow, so clipped content is invisible in the page count. Measure it in the DOM.
PROBE = """
<script>
document.fonts.ready.then(() => {
  const mm = 96 / 25.4, problems = [], free = [];
  const pages = [...document.querySelectorAll(".page")];
  pages.forEach((page, i) => {
    const footer = page.querySelector("footer");
    if (!footer) { problems.push(`page ${i + 1}: no <footer>`); return; }
    const limit = footer.getBoundingClientRect().top;
    page.querySelectorAll(".col").forEach((col, j) => {
      const where = `page ${i + 1}, column ${j + 1}`;
      let bottom = col.getBoundingClientRect().top;
      col.querySelectorAll("*").forEach((el) => {
        const box = el.getBoundingClientRect();
        bottom = Math.max(bottom, box.bottom);
        if (box.right > col.getBoundingClientRect().right + 1)
          problems.push(`${where}: too wide: "${el.textContent.trim().slice(0, 40)}"`);
      });
      // A tip anchored to the bottom reaches the footer and hides the empty space above it.
      col.querySelectorAll(":scope > section + .tip").forEach((tip) => {
        const gap = (tip.getBoundingClientRect().top - tip.previousElementSibling.getBoundingClientRect().bottom) / mm;
        if (gap > 20) free.push(`${where}: ${gap.toFixed(1)}mm hole above the tip`);
      });
      if (bottom > limit + 1) problems.push(`${where}: overflows by ${((bottom - limit) / mm).toFixed(1)}mm`);
      else free.push(`${where}: ${((limit - bottom) / mm).toFixed(1)}mm free`);
    });
    page.querySelectorAll(".row:not(.wide) > .key:not(.text)").forEach((key) => {
      if (key.getClientRects().length && key.offsetHeight > parseFloat(getComputedStyle(key).fontSize) * 2.2)
        problems.push(`page ${i + 1}: key wraps, make its row "wide": "${key.textContent}"`);
    });
  });
  for (const font of ["Sora", "Geist Mono"])
    if (![...document.fonts].some((f) => f.family.replaceAll('"', "") === font && f.status === "loaded"))
      problems.push(`font not loaded: ${font}`);
  const out = document.createElement("pre");
  out.id = "probe";
  out.textContent = btoa(unescape(encodeURIComponent(JSON.stringify({ pages: pages.length, problems, free }))));
  document.body.append(out);
});
</script>
"""


def chrome(*args):
    return subprocess.run(
        [CHROME, "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
         "--virtual-time-budget=4000", *args],
        check=True, capture_output=True, text=True,
    ).stdout


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("slug", help="file name in content/resources without .html")
    parser.add_argument("--out", required=True, type=Path, help="directory for the PDF and previews")
    parser.add_argument("--publish", action="store_true", help="copy the PDF to public/resources/")
    args = parser.parse_args()

    root = Path.cwd()
    source = root / "content/resources" / f"{args.slug}.html"
    if not source.is_file():
        sys.exit(f"not found: {source} (run from the repo root)")
    args.out.mkdir(parents=True, exist_ok=True)
    out = args.out.resolve()

    probe = out / f"{args.slug}.probe.html"
    base = f'<base href="{source.parent.as_uri()}/">'
    html = source.read_text(encoding="utf-8")
    html = html.replace("<head>", f"<head>{base}", 1).replace("</body>", f"{PROBE}</body>", 1)
    probe.write_text(html, encoding="utf-8")
    dom = chrome("--window-size=1200,1700", "--dump-dom", probe.as_uri())
    found = re.search(r'<pre id="probe">([^<]+)</pre>', dom)
    probe.unlink()
    if not found:
        sys.exit("layout probe did not run (check that the HTML has <head> and </body>)")
    import base64
    report = json.loads(base64.b64decode(found.group(1)))

    pdf = out / f"{args.slug}.pdf"
    chrome("--no-pdf-header-footer", f"--print-to-pdf={pdf}", source.as_uri())
    info = subprocess.run(["pdfinfo", pdf], check=True, capture_output=True, text=True).stdout
    pages = int(re.search(r"^Pages:\s+(\d+)", info, re.M).group(1))
    if pages != report["pages"]:
        report["problems"].append(f"PDF has {pages} pages but the HTML has {report['pages']} .page blocks")

    for old in out.glob(f"{args.slug}-page*.png"):
        old.unlink()
    subprocess.run(["pdftoppm", "-r", "90", "-png", pdf, out / f"{args.slug}-page"], check=True)

    print(f"pages: {pages}\nsizeKb: {(pdf.stat().st_size + 512) // 1024}\npdf: {pdf}")
    for png in sorted(out.glob(f"{args.slug}-page*.png")):
        print(f"preview: {png}")
    for line in report["free"]:
        print(f"  {line}")
    if report["problems"]:
        print("PROBLEMS:")
        for line in dict.fromkeys(report["problems"]):
            print(f"  - {line}")
        sys.exit(1)
    print("layout: OK")
    if args.publish:
        target = root / "public/resources" / pdf.name
        shutil.copyfile(pdf, target)
        print(f"published: {target.relative_to(root)}")


if __name__ == "__main__":
    main()
