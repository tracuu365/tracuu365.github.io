"""Full catalog acceptance: compare every generated guide to its source record."""
import json, re, unicodedata, xml.etree.ElementTree as ET, importlib.util
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
ROOT=Path(__file__).resolve().parents[1]
BASE="https://tracuu365.github.io/"
spec=importlib.util.spec_from_file_location("guide_builder",ROOT/"scripts/build-search-index.py")
builder=importlib.util.module_from_spec(spec);spec.loader.exec_module(builder)
assert builder.guide_key_mode({"key":"Ctrl + Z","steps":["Nhấn Ctrl+Z."]})=="none"
assert builder.guide_key_mode({"key":"Ctrl + Z","steps":["Hoàn tác."]})=="text"
assert builder.guide_key_mode({"key":"=SUM(A1:A3)","steps":["Nhập =SUM(A1:A3)."]})=="copy"
assert not builder.guide_show_example({"when":"Cộng số.","steps":["Nhập công thức."],"example":"Cộng số."})
# Exercise the gallery with a temporary local test asset, never a public placeholder.
import tempfile
from shutil import copyfile
with tempfile.TemporaryDirectory() as directory:
    original_root = builder.ROOT
    try:
        builder.ROOT = Path(directory)
        asset_dir = builder.ROOT / "assets/steps/test"
        asset_dir.mkdir(parents=True)
        images = []
        for step in (1, 2, 3):
            name = f"step-{step}.png"
            copyfile(ROOT / "assets/share.png", asset_dir / name)
            images.append({"step":step,"src":"assets/steps/test/"+name,"alt":f"Ảnh thử {step}","caption":f"Thao tác {step}","version":"Test","rights":"Test fixture only"})
        sample = {"id":"test","steps":["A","B","C"],"stepImages":images}
        gallery = builder.guide_step_gallery(sample)
        assert gallery.count('loading="lazy"') == 3
        assert re.findall(r'data-step="(\d+)"', gallery) == ["1","2","3"]
        assert all(f"Bước {step}" in gallery for step in (1,2,3))
        assert builder.guide_step_gallery({"id":"test","steps":["A"]}) == ""
        for invalid in ([images[1],images[0]], [{**images[0],"src":"https://example.com/img.png"}], [{**images[0],"rights":""}], [{**images[0],"creditRequired":True}]):
            try:
                builder.guide_step_gallery({**sample,"stepImages":invalid})
            except ValueError:
                pass
            else:
                raise AssertionError("Invalid gallery accepted")
    finally:
        builder.ROOT = original_root
# Actionable note links: local guide or verified Microsoft support route.
note_sample={"id":"test","noteLinks":[{"label":"Sửa lỗi","href":"fix.html"}]}
assert 'href="fix.html"' in builder.guide_note_links(note_sample,[{"id":"test"},{"id":"fix"}])
for href in ("missing.html","test.html","javascript:alert(1)","https://example.com/foo"):
    try:
        builder.guide_note_links({"id":"test","noteLinks":[{"label":"Sửa lỗi","href":href}]},[{"id":"test"}])
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid note link accepted")
def slug(s):
    return re.sub(r"[^a-z0-9]+","-",unicodedata.normalize("NFD",s.lower().replace("đ","d")).encode("ascii","ignore").decode()).strip("-")
class Page(HTMLParser):
    def __init__(self, content):
        super().__init__(convert_charrefs=True)
        self.links=[]; self.canon=[]; self.text=[]; self.capture=None; self.buf=[]; self.h1=[]; self.steps=[]; self.in_ol=False; self.keys=[]; self.ids=[]
        self.feed(content)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a:self.ids.append(a["id"])
        if tag=="a" and "href" in a:self.links.append(a["href"])
        if tag=="link" and a.get("rel")=="canonical":self.canon.append(a.get("href"))
        if tag=="ol":self.in_ol=True
        if tag=="h1" or (tag=="li" and self.in_ol) or a.get("id")=="guideKey":
            self.capture=tag;self.buf=[]
    def handle_data(self,d):
        self.text.append(d)
        if self.capture:self.buf.append(d)
    def handle_endtag(self,tag):
        if tag==self.capture:
            v="".join(self.buf)
            if tag=="h1":self.h1.append(v)
            elif tag=="li":self.steps.append(v)
            else:self.keys.append(v)
            self.capture=None
        if tag=="ol":self.in_ol=False
def page(path):return Page((ROOT/path).read_text(encoding="utf-8"))
def internal(p, path):
    for href in p.links:
        u=urlsplit(href)
        if u.scheme or u.netloc or not u.path:continue
        target=(ROOT/path).parent/unquote(u.path)
        assert target.exists(), (path,href)
raw=(ROOT/"data/office-guides.js").read_text(encoding="utf-8")
guides,_=json.JSONDecoder().raw_decode(raw[raw.index("const guides=")+13:])
index=json.loads((ROOT/"data/search-index.json").read_text())
indexed={x["id"]:x for x in index}
urls={el.text for el in ET.parse(ROOT/"sitemap.xml").getroot().iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
assert len(guides)>=791
assert len({x["id"] for x in guides})==len(guides)
assert len({(x["cat"],slug(x["title"])) for x in guides})==len(guides)
assert len([x for x in index if x["domain"]=="tin-hoc"])==len(guides)
steps=0
for g in guides:
    path=g["id"]+".html";p=page(path)
    html=(ROOT/path).read_text(encoding="utf-8")
    # VLOOKUP v4 is intentionally authored, not emitted from the generic template.
    # Verify its richer contract instead of requiring the generic page's exact prose.
    if g["id"] == "excel-tra-cuu-du-lieu-bang-vlookup":
        assert "<!-- custom-guide:vlookup-v4 -->" in html, path
        assert len(p.h1)==1 and "VLOOKUP" in p.h1[0], path
        formula = re.search(r'<code[^>]*id="heroFormula"[^>]*>([^<]+)</code>', html)
        assert formula and re.sub(r"\s+", "", formula.group(1)) == re.sub(r"\s+", "", g["key"]), path
        assert {"lookupInput","lookupType","colInput","modeSelect","sepSelect","datasetSelect","colAType","sampleBody","liveValue","copyBtn","copyLiveBtn","resetBtn","saveGuide"}.issubset(p.ids), path
        assert len(re.findall(r'data-preset="[^"]+"', html))==8, path
        assert "downloads/vlookup-thuc-hanh.xlsx" in p.links and (ROOT/"downloads/vlookup-thuc-hanh.xlsx").read_bytes()[:4]==b"PK\x03\x04", path
        assert g["source"].startswith("https://") and "Nguồn tham khảo chính thức" not in html and p.canon==[BASE+path] and BASE+path in urls, path
        assert indexed[g["id"]]["title"]==g["title"] and indexed[g["id"]]["category"]==g["cat"], path
        assert all(x in "".join(p.text) for x in g.get("platform",[])+g.get("versions",[])), path
        internal(p,path)
        continue
    if g["id"] == "excel-tra-cuu-xlookup":
        # Still enforce all ordinary source-record parity below.
        assert "<!-- custom-guide:xlookup-v1 -->" in html, path
        assert "<table>" in html and "Bảng dữ liệu A1:C4" in html, path
        assert "SP02" in html and "SP99" in html, path
        assert '0,-1)' in html and "Tìm sang trái" in html, path
        assert "excel-tra-cuu-index-match.html" in p.links and "excel-sua-loi-na.html" in p.links, path
    if g.get("compactPilot"):
        assert g["cat"] == "Excel" and len(g["steps"]) <= 7, path
        assert "Tóm tắt 30 giây" not in html, path
        assert "Nền tảng hướng dẫn dự kiến" not in html, path
        assert g["source"].startswith("https://support.microsoft.com/vi-vn/excel/") and g["sourceKind"] == "reference", path
        assert "Nguồn:" not in html, path
        assert len(re.findall(r'<li><a href=', html.split('<ul class="related-list">')[1].split("</ul>")[0])) <= 3, path
    assert "Tóm tắt 30 giây" not in html, path
    assert "Nền tảng hướng dẫn dự kiến" not in html, path
    assert "Nền tảng / phiên bản đã nêu:" not in html, path
    assert "Đọc khoảng" in html, path
    if not g.get("updated"): assert "Cập nhật:" not in html, path
    assert p.h1==[g["title"]],path
    assert p.steps==g["steps"],path
    gallery=builder.guide_step_gallery(g)
    assert (gallery in html if gallery else 'class="step-gallery"' not in html),path
    if gallery: assert html.index(gallery)>html.index("</ol>") and html.index(gallery)<html.index('class="article-actions"'),path
    assert g["when"] in p.text,path
    if builder.guide_show_example(g):
        assert any(g["example"] in t for t in p.text),path
    else:
        assert 'class="quality-example"' not in html,path
    assert any(g["note"] in t for t in p.text),path
    note_links=builder.guide_note_links(g,guides)
    assert (note_links in html if note_links else 'class="note-links"' not in html),path
    for link in g.get("noteLinks", []):
        assert link["href"] in p.links and link["label"] in p.text,path
    assert g["source"].startswith("https://"),path
    assert "<p>Nguồn:" not in html,path
    assert p.canon==[BASE+path],path
    assert BASE+path in urls,path
    key_mode=builder.guide_key_mode(g)
    assert p.keys==([g["key"]] if key_mode!="none" else []),path
    assert ("copyKey" in p.ids)==(key_mode=="copy"),path
    assert "saveGuide" in p.ids,path
    assert indexed[g["id"]]["title"]==g["title"],path
    assert indexed[g["id"]]["url"]==path,path
    assert indexed[g["id"]]["category"]==g["cat"],path
    assert all(x in "".join(p.text) for x in g.get("platform",[])+g.get("versions",[])),path
    internal(p,path);steps+=len(g["steps"])
cats={g["cat"] for g in guides}
for cat in cats:
    path=slug(cat)+".html";p=page(path);internal(p,path)
    expected={g["id"]+".html" for g in guides if g["cat"]==cat}
    assert expected.issubset(set(p.links)),path
    assert BASE+path in urls,path
for path in ["index.html","tracuu360.html","tin-hoc.html","category.html","article.html"]:
    internal(page(path),path)
print(json.dumps({"guide_pages":len(guides),"category_pages":len(cats),"steps_compared":steps,"examples_displayed_and_compared":sum(builder.guide_show_example(g) for g in guides if g["id"]!="excel-tra-cuu-du-lieu-bang-vlookup"),"notes_compared":len(guides)-1,"custom_guides_checked":1,"internal_reference_records":len(guides),"distinct_source_urls":len({g["source"] for g in guides}),"index_records":len(index),"sitemap_urls":len(urls),"result":"PASS"},ensure_ascii=False))
