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
    "Champion_Fragment": "championFragments",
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
            self.cell = {"text": "", "icons": [], "cards": []}
            self.row.append(self.cell)
        elif self.cell is not None and tag == "img":
            match = re.search(r"/(PoC_\w+_icon|[PIR]\d+)\.png\b", attrs.get("src", ""))
            if match:
                self.cell["icons"].append(match[1])

        if self.cell is not None and "data-param" in attrs:
            self.cell["cards"].extend(re.findall(r"\b\d{2}[A-Z]{2}\d{3}(?:T\d+)?\b", attrs["data-param"]))

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["text"] += data

    def handle_endtag(self, tag):
        if tag in ("td", "th"):
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None


def table_nodes(rows):
    result = []
    for row in rows:
        if len(row) not in (3, 4) or not row[1]["icons"]:
            continue
        cell = row[1]
        currencies = [CURRENCY[icon[4:-5]] for icon in cell["icons"]]
        amounts = [int(n.strip()) for n in cell["text"].split("+")]
        if (len(amounts) != len(currencies) or len(set(currencies)) != len(currencies)
                or any(n <= 0 for n in amounts)):
            raise ValueError(f"Invalid cost: {cell}")
        title = " ".join(row[0]["text"].split())
        if len(row) == 4:
            icon = row[2]["icons"][0]
            title = "Rune Star" if icon == "PoC_Rune_Star_icon" else icon
            if title != "Rune Star" and not re.fullmatch(r"P\d+", title):
                raise ValueError(title)
        result.append(dict(title=title, cost=dict(zip(currencies, amounts)),
                           text=" ".join(row[-1]["text"].split()), icons=row[-1]["icons"],
                           cards=row[-1]["cards"]))
    return result


def parse_constellation(html, details=False):
    page = WikiPage()
    page.feed(html)
    page.close()
    chart = next((m for m in page.maps if "Constellation" in m["mapImage"]), None)
    rows = table_nodes(page.rows)
    powers = [r["title"] for r in rows if re.fullmatch(r"P\d+", r["title"])]
    if not powers or len(set(powers)) != len(powers):
        raise ValueError("Invalid star powers")
    image = None
    width, height = 2048, 1024
    # Only reuse a legacy map if every marker matches a current power by ID.
    legacy = (chart and len(powers) > 3 and len(chart["markers"]) == 3
              and {m["categoryId"] for m in chart["markers"]} == {"Power1", "Power2", "Power3"})
    if chart and (legacy or len(chart["markers"]) == len(rows)):
        if chart["coordinateOrder"] != "xy" or chart["mapBounds"][0] != [0, 0]:
            raise ValueError("Unsupported map coordinates")
        height, width = chart["mapBounds"][1]
        name = chart["mapImage"].split("?")[0].replace(" ", "_")
        if "/" in name or not name.endswith(".png"):
            raise ValueError(name)
        image = WIKI+"images/"+quote(name)
        icons = {item["id"]: item.get("icon") for item in chart["categories"]}
        markers = list(chart["markers"])
        if legacy:
            if any(not m["position"] for m in markers):
                raise ValueError("Missing legacy position")
            markers.sort(key=lambda m: m["categoryId"])
    else:
        markers = []
    if not image or legacy:
        mapped = set(powers[:3]) if legacy else set()
        markers.extend(dict(categoryId="Power"+str(powers.index(r["title"])+1)
                        if r["title"] in powers else
                        "Celestial" if r["title"].startswith("Celestial") else "Bonus",
                        popup=dict(title=r["title"]), position=None) for r in rows if r["title"] not in mapped)
    nodes, bonuses, extra = {}, {}, {}
    for marker in markers:
        category = marker["categoryId"]
        pos = marker["position"]
        if pos and not (0 <= pos[0] <= width and 0 <= pos[1] <= height):
            raise ValueError(pos)
        title = marker["popup"]["title"]
        if category.startswith("Power"):
            title = powers[int(category[5:])-1]
            if pos and Path(icons[category]).stem != title:
                raise ValueError((category, title, icons[category]))
        candidates = [r for r in rows if r["title"] == title]
        if not candidates:
            raise ValueError(title)
        if len(candidates) > 1 and pos:
            # Identically named bonus stars may grant different items or cost different amounts.
            desc = marker["popup"]["description"]
            def score(row):
                return (sum(i in desc for i in row["icons"]),
                        len(set(re.findall(r"\w+",desc.lower())) &
                            set(re.findall(r"\w+",row["text"].lower()))))
            candidates.sort(key=score, reverse=True)
            if score(candidates[0]) == score(candidates[1]):
                raise ValueError("Ambiguous star: "+title)
        row = candidates[0]
        rows.remove(row)
        key = title
        suffix = 1
        while key in nodes:
            suffix += 1
            key = f"{title} #{suffix}"
        if title not in powers:
            bonuses[key] = category
            extra[key] = row
        nodes[key] = dict(position=pos, cost=row["cost"])
    if rows:
        raise ValueError("Unmatched costs")
    result = dict(image=image, width=width, height=height, powerIds=powers,
                  bonuses=bonuses, nodes=nodes)
    return (result, extra) if details else result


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
    image = fetch(chart["image"]) if chart["image"] else None
    if image and (not image.startswith(b"\x89PNG\r\n\x1a\n") or
            struct.unpack(">II", image[16:24]) != (chart["width"], chart["height"])):
        raise ValueError(f"Unexpected image for {slug}")
    folder = ROOT / "content/guides" / slug
    result = "// Generated by scripts/constellations.py\nexport default " + json.dumps(
        {"source": url+"#Stars_List", **chart}, indent=2, ensure_ascii=False) + " as const;\n"
    print(slug, len(chart["nodes"]), "nodes", chart["image"])
    files = {folder / "constellation.generated.ts": result.encode()}
    if image:
        files[ROOT / "public/lor/constellations" / (slug+".png")] = image
    return files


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
