"""Refresh the real corpus slice baked into the landing page.

    python scripts/refresh-corpus.py          # needs the backend on :8000

Writes src/data/corpus-slice.json.

Why curated rather than "take the first N": the backend's keyword categoriser
mislabels some articles (a drug-acquittal story matched "court" -> Sports), and
a marketing page should not lead with a visibly wrong tag. So each pick is
sanity-checked against the category it was given, and anything implausible is
skipped in favour of the next candidate.
"""
import json
import re
from pathlib import Path

import requests

BASE = "http://127.0.0.1:8000"
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "corpus-slice.json"

# Words that make a given category believable. A pick is only used if its
# headline supports the label the backend assigned it.
PLAUSIBLE = {
    "Sports": r"cricket|hockey|football|fifa|messi|olympic|match|tournament|league|کرکٹ|فٹبال",
    "Health": r"ebola|outbreak|medical|hospital|health|virus|disease|patient|صحت|ہسپتال",
    "Technology": r"\bai\b|tech|software|cyber|digital|app|robot|space|satellite|rover|ٹیکنالوجی|سائبر",
    "Entertainment": r"film|movie|trailer|music|song|eurovision|actor|singer|فلم|گانا|اداکار",
    "Business": r"econom|trade|market|business|invest|bank|tariff|export|معیشت|تجارت|مارکیٹ",
    "Politics": r"vote|voting|election|president|minister|parliament|senat|court|policy|govern|"
                r"ووٹ|انتخاب|وزیر|صدر|حکومت|سیاس",
    "World": r"war|military|attack|border|foreign|nuclear|un\b|summit|killed|strike|"
             r"جنگ|فوجی|حملہ|بین الاقوامی|ایران|اسرائیل",
    "General": r".",  # no constraint
}


# Real news carries a lot of tragedy, but this page is a portfolio piece that
# gets shared on social media. Distressing headlines are filtered out so the
# showcase does not lead with a suicide or assault story - an editorial choice
# about THIS page, not a claim about what the corpus contains.
SENSITIVE = re.compile(
    r"suicide|sexual assault|rape|acid attack|martyr|beheaded|massacre|"
    r"child abuse|self-harm|executed|execution|خودکش|زیادتی|تیزاب|شہید",
    re.IGNORECASE,
)


def tasteful(article) -> bool:
    return not SENSITIVE.search(
        f"{article.get('title','')} {article.get('summary','')}"
    )


def plausible(article) -> bool:
    cat = article.get("category") or "General"
    pattern = PLAUSIBLE.get(cat)
    if not pattern:
        return True
    text = f"{article.get('title','')} {article.get('summary','')}".lower()
    return re.search(pattern, text, re.IGNORECASE) is not None


def clean(a):
    return {
        "title": (a.get("title") or "").strip(),
        "source": a.get("source") or "",
        "domain": a.get("domain") or "",
        "category": a.get("category") or "General",
        "language": a.get("language") or "en",
        "publishedAt": a.get("publishedAt") or "",
    }


items = requests.get(f"{BASE}/trending?limit=100", timeout=60).json()["items"]
print(f"fetched {len(items)}")


def usable(a, lo=28, hi=100):
    t = (a.get("title") or "").strip()
    return lo <= len(t) <= hi


# Lead: an English story with a strong, self-explanatory headline.
# Category preference is ORDERED, not a set: a set picks whatever happens to
# appear first in the feed, which once made a celebrity profile the lead story.
def pick_lead():
    for cat in ("Technology", "World", "Business", "Politics"):
        for a in items:
            if (
                a.get("category") == cat
                and a.get("language") == "en"
                and usable(a, 30, 82)
                and plausible(a)
                and tasteful(a)
            ):
                return a
    return next(a for a in items if usable(a) and tasteful(a))


lead = pick_lead()

picked = [clean(lead)]
used_titles = {picked[0]["title"]}
per_source = {picked[0]["source"]: 1}
per_cat = {picked[0]["category"]: 1}

# Then spread across categories, sources and both languages.
for a in items:
    if len(picked) >= 9:
        break
    t = (a.get("title") or "").strip()
    cat, src = a.get("category") or "General", a.get("source") or ""
    if t in used_titles or not usable(a) or not plausible(a) or not tasteful(a):
        continue
    if per_source.get(src, 0) >= 2 or per_cat.get(cat, 0) >= 2:
        continue
    picked.append(clean(a))
    used_titles.add(t)
    per_source[src] = per_source.get(src, 0) + 1
    per_cat[cat] = per_cat.get(cat, 0) + 1

ticker = []
for a in items:
    t = (a.get("title") or "").strip()
    if 30 <= len(t) <= 85 and tasteful(a) and all(x["title"] != t for x in ticker):
        ticker.append(clean(a))
    if len(ticker) >= 10:
        break

out = {
    "cards": picked,
    "ticker": ticker,
    "sources": sorted({a.get("source") for a in items if a.get("source")}),
    "categories": sorted({a.get("category") for a in items if a.get("category")}),
}
OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")

print(f"\nwrote {OUT}")
for p in picked:
    print(f"  [{p['category']:13}] {p['source']:12} {p['language']}  {p['title'][:70]}")
