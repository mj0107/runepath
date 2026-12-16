"""Load LoR wiki maps and join them to the cost tables. No wiki effect text is published."""
import argparse
import json
import re
import struct
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
WIKI = "https://wiki.leagueoflegends.com/en-us/"
CURRENCY = {
    "Wild_Fragment": "fragments",
    "Star_Crystal": "starCrystals",
    "Nova_Crystal": "novaCrystals",
    "Gemstone": "gemstones",
}


class WikiPage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.maps = []
        self.rows = []
        self.section = False
        self.row = None
        self.cell = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "data-json" in attrs and "mapImage" in attrs["data-json"]:
            self.maps.append(json.loads(attrs["data-json"]))
        if attrs.get("id") == "Stars_List":
            self.section = True
        elif tag == "h2":
            self.section = False
        if not self.section:
            return
        if tag == "tr":
            self.row = []
        elif self.row is not None and tag in ("td", "th"):
            self.cell = {"text": "", "icons": []}
            self.row.append(self.cell)
        elif self.cell is not None and tag == "img":
            match = re.search(r"/(PoC_\w+_icon|P\d+)\.png\b", attrs.get("src", ""))
            if match:
                self.cell["icons"].append(match[1])

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["text"] += data

    def handle_endtag(self, tag):
        if tag in ("td", "th"):
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None


def costs_by_key(rows):
    costs = {}
    for row in rows:
        if len(row) not in (3, 4):
            continue
        cell = row[1]
        if not any(icon.startswith("PoC_") for icon in cell["icons"]):
            continue
        key = (next(icon for icon in row[2]["icons"] if re.fullmatch(r"P\d+", icon))
               if len(row) == 4 else " ".join(row[0]["text"].split()))
        amounts = [int(n.strip()) for n in cell["text"].split("+")]
        currencies = [CURRENCY[icon[4:-5]] for icon in cell["icons"]]
        if (len(amounts) != len(currencies) or len(set(currencies)) != len(currencies)
                or key in costs or any(n <= 0 for n in amounts)):
            raise ValueError(f"Invalid cost for {key}: {cell}")
        costs[key] = dict(zip(currencies, amounts))
    return costs


def parse_constellation(html):
    page = WikiPage()
    page.feed(html)
    page.close()
    chart, = [m for m in page.maps if "Constellation" in m["mapImage"]]
    if chart["coordinateOrder"] != "xy" or chart["mapBounds"][0] != [0, 0]:
        raise ValueError("Unsupported map coordinates")
    height, width = chart["mapBounds"][1]
    costs = costs_by_key(page.rows)
    icons = {item["id"]: item.get("icon") for item in chart["categories"]}
    powers, bonuses = {}, {}
    for marker in chart["markers"]:
        category = marker["categoryId"]
        x, y = marker["position"]
        if not (0 <= x <= width and 0 <= y <= height):
            raise ValueError(f"Invalid marker {x}, {y}")
        if re.fullmatch(r"Power\d+", category):
            rank = int(category[5:])
            key = Path(icons[category]).stem
            if rank in powers or not re.fullmatch(r"P\d+", key):
                raise ValueError(f"Invalid power {category}")
            powers[rank] = key
        elif category in ("Bonus", "Celestial"):
            key = marker["popup"]["title"]
            bonuses[key] = category
        else:
            raise ValueError(category)
        marker["key"] = key
    if sorted(powers) != list(range(1, len(powers)+1)) or not powers:
        raise ValueError("Missing power rank")
    nodes = {m["key"]: {"position": m["position"], "cost": costs[m["key"]]}
             for m in chart["markers"]}
    if len(nodes) != len(chart["markers"]) or set(nodes) != set(costs):
        raise ValueError("Map and cost table do not match")
    name = chart["mapImage"].replace(" ", "_")
    if "/" in name or not name.endswith(".png"):
        raise ValueError(name)
    return dict(image=WIKI+"images/"+quote(name), width=width, height=height,
                powerIds=[powers[i] for i in sorted(powers)], bonuses=bonuses, nodes=nodes)


def fetch(url):
    return subprocess.check_output(["curl", "-fsSL", "--retry", "2", "--max-time", "45", url])


def prepare(slug):
    if not re.fullmatch("[a-z0-9-]+", slug):
        raise ValueError(slug)
    source = ROOT / "content/sources/wiki" / (slug+".json")
    url = json.loads(source.read_text())["url"].split("#")[0]
    if not url.startswith(WIKI+"LoR:") or not urlsplit(url).path.endswith("/PoC"):
        raise ValueError(url)
    chart = parse_constellation(fetch(url).decode())
    image = fetch(chart["image"])
    if (not image.startswith(b"\x89PNG\r\n\x1a\n") or
            struct.unpack(">II", image[16:24]) != (chart["width"], chart["height"])):
        raise ValueError(f"Unexpected image for {slug}")
    folder = ROOT / "content/guides" / slug
    result = "// Generated by scripts/constellations.py\nexport default " + json.dumps(
        {"source": url+"#Stars_List", **chart}, indent=2, ensure_ascii=False) + " as const;\n"
    print(slug, len(chart["nodes"]), "nodes", chart["image"])
    return {folder / "constellation.generated.ts": result.encode(),
            ROOT / "public/lor/constellations" / (slug+".png"): image}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("slugs", nargs="*")
    slugs = parser.parse_args().slugs or sorted(
        path.stem for path in (ROOT / "content/sources/wiki").glob("*.json")
        if (ROOT / "content/guides" / path.stem).is_dir()
        and urlsplit(json.loads(path.read_text())["url"]).path.endswith("/PoC")
    )
    if not slugs:
        parser.error("No champion wiki sources found")
    files = {}
    for slug in slugs:
        files.update(prepare(slug))
    # Validate all pages and PNGs before replacing the last successful snapshots.
    for path, content in files.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix(path.suffix+".tmp")
        tmp.write_bytes(content)
        tmp.replace(path)
