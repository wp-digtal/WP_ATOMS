#!/usr/bin/env python3
"""Look up component keys and old-to-new mapping without scanning Figma.

Usage:
  python3 -I tools/find-component.py "form item"        # search new libraries by name
  python3 -I tools/find-component.py --old "tag"        # legacy component -> replacement
  python3 -I tools/find-component.py --key 0c33a938     # which component has this key
  python3 -I tools/find-component.py "button" --variants
"""
import json, sys
from pathlib import Path

CATALOG = Path(__file__).resolve().parent.parent / "knowledge/design-system/migration-catalog.json"


def show(lib, c, variants):
    print(f"[{lib}] {c['n']}  ({c['t']})  key={c['k']}  node={c['id']}" + (f"  page={c['p']}" if c.get("p") else ""))
    if variants:
        for name, key in (c.get("v") or {}).items():
            print(f"      {name}  ->  {key}")
        if c.get("dv"):
            print(f"      default: {c['dv'][0]} -> {c['dv'][1]}")
        for name, values in (c.get("props") or {}).items():
            print(f"      prop {name}: {values}")


def main(argv):
    args = [a for a in argv if not a.startswith("--")]
    if not args:
        print(__doc__)
        return 1
    term = args[0].lower()
    cat = json.loads(CATALOG.read_text())
    if "--old" in argv:
        for e in cat["legacyToNew"]:
            if term in e["old"].lower() or e["oldKey"].startswith(term):
                t = e["target"]
                new = f"{t['name']} [{t['library']}] key={t['key']}" if t else "-"
                print(f"{e['old']} ({e['oldKey'][:8]}) => {new}\n      method={e['method']}  {e['note']}")
        return 0
    libs = (("ATOM BC", cat["atomBusiness"]), ("COMPASS", cat["compass"]))
    for lib, items in libs:
        for c in items:
            if "--key" in argv:
                hit = c["k"].startswith(term) or any(k.startswith(term) for k in (c.get("v") or {}).values())
            else:
                hit = term in c["n"].lower()
            if hit:
                show(lib, c, "--variants" in argv)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
