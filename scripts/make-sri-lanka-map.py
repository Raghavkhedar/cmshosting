
import re, sys, json, pathlib
page = sys.stdin.read()
sec = page[page.index('<section id="map"'):]
sec = sec[:sec.index("</section>")]
svg = re.search(r'<svg class="mapsvg".*?</svg>', sec, re.S)[0]
keys = ["West", "Tri", "Kandy", "Hill", "South", "Wild", "East", "North"]
W, H = 560, 889

paths = [re.search(r'<path class="slz" d="([^"]+)"[^>]*\{\{r' + k + r'\.', svg)[1] for k in keys]

def inside(x, y, ring):
    hit = False
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            hit = not hit
    return hit

# where the number goes: the point deepest inside the largest part of each area
def middle(d):
    rings = [[(float(a), float(b)) for a, b in re.findall(r"(-?[\d.]+)[ ,](-?[\d.]+)", part)] for part in d.split("M") if part]
    ring = max(rings, key=lambda r: abs(sum(a * d - c * b for (a, b), (c, d) in zip(r, r[1:] + r[:1]))))
    xs, ys = [p[0] for p in ring], [p[1] for p in ring]
    spots = [(x, y) for x in range(int(min(xs)), int(max(xs)), 4) for y in range(int(min(ys)), int(max(ys)), 4) if inside(x, y, ring)]
    return max(spots, key=lambda s: min((s[0] - a) ** 2 + (s[1] - b) ** 2 for a, b in ring))

zones = []
for key, path in zip(keys, paths):
    found = re.findall(r'<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*\{\{r' + key + r'\.mk\}\}[^>]*>\s*(?:</circle>)?\s*<text[^>]*text-anchor="(\w+)"[^>]*>([^<]+)</text>', svg)
    towns = [{"name": n.strip(), "x": round(float(x) / W * 100, 2), "y": round(float(y) / H * 100, 2), "left": a == "end"} for x, y, a, n in found]
    x, y = middle(path)
    zones.append({"path": path, "x": round(x / W * 100, 2), "y": round(y / H * 100, 2), "towns": towns})

# Sigiriya's label goes left to clear Polonnaruwa, and number 2 moves down out of its way
zones[1]["y"] = 54.5
next(t for t in zones[1]["towns"] if t["name"] == "Sigiriya")["left"] = True

# the background map: the drawing without the town markers, with the areas lightly tinted
base = re.sub(r'<circle[^>]*\{\{[^>]*>(\s*</circle>)?', "", svg)
base = re.sub(r"<text[^>]*\{\{[^>]*>[^<]*</text>", "", base)
base = re.sub(r"\{\{r\w+\.op\}\}", "0.16", base)
base = re.sub(r"\{\{r\w+\.st\}\}", "rgba(35,31,32,0.3)", base)
base = re.sub(r"\{\{r\w+\.sw\}\}", "0.8", base)
base = re.sub(r"\{\{r\w+\.da\}\}", "3 3", base)
base = re.sub(r"<svg [^>]*>", f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="sans-serif">', base, count=1)
sea = 'font-size="12" font-weight="600" letter-spacing="1.6" fill="#1F6B7A"'
base = base.replace("</svg>", f'<text x="10" y="872" {sea}>INDIAN OCEAN</text><text transform="translate(540 130) rotate(90)" {sea}>BAY OF BENGAL</text></svg>')
base = re.sub(r' (onClick|class)="[^"]*"', "", base)
assert "{{" not in base
pathlib.Path("public/maps/sri-lanka.svg").write_text(base, encoding="utf-8")
data = "// Generated from the Sri Lanka design. Zone order matches the areas in the CMS.\nexport const sriLanka = " + json.dumps({"base": "/maps/sri-lanka.svg", "zones": zones}, indent=2, ensure_ascii=False) + "\n"
pathlib.Path("src/blocks/DestinationMap/srilanka.ts").write_text(data, encoding="utf-8")
print(len(zones), "zones,", sum(len(z["towns"]) for z in zones), "towns")
