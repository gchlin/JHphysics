"""Add the shared issue-report link to every Git-tracked HTML page."""

from pathlib import Path
import re
import subprocess


ROOT = Path(__file__).resolve().parents[1]
paths = subprocess.check_output(
    ["git", "ls-files", "-z", "*.html", "*.htm"], cwd=ROOT
).decode("utf-8").split("\0")

for name in filter(None, paths):
    path = ROOT / name
    data = path.read_bytes()
    # Reinsert the tag so this also repairs pages with a closing tag on one line.
    data = re.sub(
        rb"[ \t]*<script src=\"[^\"]*assets/js/feedback-link\.js\"></script>\r?\n?",
        b"",
        data,
    )
    relative = "../" * (len(Path(name).parts) - 1)
    tag = f'<script src="{relative}assets/js/feedback-link.js"></script>'.encode()
    closing = list(re.finditer(rb"</body\s*>", data, re.IGNORECASE))
    if len(closing) != 1:
        raise ValueError(f"Expected one closing body tag: {name}")
    at = closing[0].start()
    before = data[:at]
    if not before.endswith(b"\n"):
        before += b"\n"
    data = before + b"  " + tag + b"\n" + data[at:]
    if name == "index.html":
        data = data.replace(b"chaher@gmail.com", b"chaherlin@gmail.com")
    path.write_bytes(data)

print(f"Checked {len(paths) - 1} tracked HTML pages")
