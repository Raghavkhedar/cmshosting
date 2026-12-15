# Reads the little route map from the Vietnam design's Jude section and writes public/jude-map-vietnam.svg
# Run from the project folder: python3 -I scripts/make-vietnam-jude-map.py "<folder with VN-D2.dc.html>"
import re, sys, pathlib

page = (pathlib.Path(sys.argv[1]) / "VN-D2.dc.html").read_text()
sec = page[page.index('<section id="jude"'):]
sec = sec[: sec.index("</section>")]
svg = re.search(r'<svg viewBox="0 0 420 644".*?</svg>', sec, re.S)[0]
svg = re.sub(r"<svg [^>]*>", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 644">', svg, count=1)
svg = svg.replace(' class="rline"', "")
assert "{{" not in svg
pathlib.Path("public/jude-map-vietnam.svg").write_text(svg)
print(len(svg), "bytes")
