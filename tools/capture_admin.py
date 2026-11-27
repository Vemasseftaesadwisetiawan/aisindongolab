"""Tangkap 8 layar modul pengelola setelah login.

Cara pakai (setelah login di sesi browser "mgr"):
    browser_exec(code=open("/Users/mac/Documents/AISINDO/video/tools/capture_admin.py").read(), session="mgr")
"""
import base64, os, time

OUT = "/Users/mac/Documents/AISINDO/video/public/shots"
os.makedirs(OUT, exist_ok=True)

cdp("Emulation.setDeviceMetricsOverride", width=1920, height=1080, deviceScaleFactor=2, mobile=False)
time.sleep(1)


def shot(name):
    r = cdp("Page.captureScreenshot", format="png")
    p = os.path.join(OUT, name + ".png")
    open(p, "wb").write(base64.b64decode(r["data"]))
    print("saved", name, os.path.getsize(p))


def click(label):
    import json
    pos = js("""(() => {
      const t = %r;
      const els = [...document.querySelectorAll('a,button,div,span')]
        .filter(e => (e.innerText || '').trim().toLowerCase() === t.toLowerCase() && e.children.length <= 2);
      if (!els.length) return 'nf';
      const el = els[els.length - 1];
      const r = el.getBoundingClientRect();
      return JSON.stringify({x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2)});
    })()""" % label)
    if pos == "nf":
        print("tidak ketemu:", label)
        return False
    import json as _j
    d = _j.loads(pos)
    click_at_xy(d["x"], d["y"])
    time.sleep(2.2)
    return True


# urutan sesuai kebutuhan video
TARGETS = [
    ("a01-dashboard", "Dashboard"),
    ("a02-kds", "KDS"),
    ("a03-pos", "POS"),
    ("a04-menu", "Menu"),
    ("a05-stok", "Stok"),
    ("a06-smarttag", "Smart Tag"),
    ("a07-peta", "Peta Area"),
    ("a08-laporan", "Laporan"),
]

print("URL:", page_info()["url"])
print(js("document.body.innerText.slice(0, 500)"))
for name, label in TARGETS:
    if click(label):
        shot(name)
