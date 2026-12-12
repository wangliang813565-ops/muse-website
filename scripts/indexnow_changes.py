"""Print IndexNow payload URLs from two Hugo builds, in both languages."""
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree as ET

def inventory(directory):
    root = Path(directory).resolve()
    pages = {}
    for lang in ("en", "ar"):
        # Image sitemap extensions have nested image:loc entries, not HTML pages.
        for item in ET.parse(root / lang / "sitemap.xml").iterfind("./{*}url/{*}loc"):
            url = item.text
            parsed = urlsplit(url)
            if parsed.scheme != "https" or parsed.netloc != "toys.aimuse.ae":
                raise ValueError("unexpected host")
            path = (root / unquote(parsed.path).strip("/") / "index.html").resolve()
            if not path.is_relative_to(root):
                raise ValueError("invalid path")
            # Hugo can choose different spacing/case for equivalent taxonomy labels.
            pages[url] = re.sub(rb'<meta property="article:tag" content="[^"]*">',
                                lambda m: m.group().replace(b"-", b" ").lower(),
                                path.read_bytes().replace(b"\r\n", b"\n"))
    return pages

if __name__ == "__main__":
    old, new = map(inventory, sys.argv[1:3])
    changed = sorted(u for u in old.keys() | new.keys() if old.get(u) != new.get(u))
    if len(changed) > 10000:
        raise ValueError("batch limit exceeded")
    print(json.dumps(changed, ensure_ascii=True, separators=(",", ":")))
