#!/usr/bin/env python3
"""
Update RK realtor contact details (and domain) across every page in one step.

Usage (run from the website folder):
    python3 tools/set_contact.py --phone "+91 98765 43210" --email "hello@rkrealtor.in"
    python3 tools/set_contact.py --whatsapp "+91 98765 43210"        # only if WhatsApp differs from phone
    python3 tools/set_contact.py --domain "www.rkrealtor.in"           # updates sitemap.xml and robots.txt

The script remembers the current values in tools/contact.json, so you can run it again later.
"""
import argparse, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = os.path.join(ROOT, "tools", "contact.json")
FILES = [f for f in os.listdir(ROOT) if f.endswith((".html", ".xml", ".txt"))]


def digits(s):
    return re.sub(r"\D", "", s)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--phone", help='Display format, e.g. "+91 98765 43210"')
    ap.add_argument("--whatsapp", help="WhatsApp number if different from phone (any format, with country code)")
    ap.add_argument("--email")
    ap.add_argument("--domain", help='e.g. "www.rkrealtor.in" (no https://)')
    a = ap.parse_args()
    if not any([a.phone, a.whatsapp, a.email, a.domain]):
        ap.print_help(); sys.exit(1)

    cur = json.load(open(CFG, encoding="utf-8"))
    new = dict(cur)
    if a.phone:
        if not a.phone.strip().startswith("+"):
            sys.exit("Please include the country code, e.g. +91 98765 43210")
        new["phone_display"] = a.phone.strip()
        new["phone_tel"] = "+" + digits(a.phone)
        if not a.whatsapp:
            new["whatsapp"] = digits(a.phone)
    if a.whatsapp:
        new["whatsapp"] = digits(a.whatsapp)
    if a.email:
        if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", a.email.strip()):
            sys.exit("That e-mail address doesn't look right.")
        new["email"] = a.email.strip()
    if a.domain:
        new["domain"] = a.domain.strip().replace("https://", "").replace("http://", "").strip("/")

    # Order matters: replace the longer/most specific tokens first.
    pairs = [
        ("wa.me/" + cur["whatsapp"], "wa.me/" + new["whatsapp"]),
        ("tel:" + cur["phone_tel"], "tel:" + new["phone_tel"]),
        ('"telephone":"' + cur["phone_tel"], '"telephone":"' + new["phone_tel"]),
        (cur["phone_display"], new["phone_display"]),
        (cur["email"], new["email"]),
        ("https://" + cur["domain"], "https://" + new["domain"]),
    ]
    changed = 0
    for f in FILES:
        p = os.path.join(ROOT, f)
        s = open(p, encoding="utf-8").read()
        o = s
        for old, nw in pairs:
            if old != nw:
                s = s.replace(old, nw)
        if s != o:
            open(p, "w", encoding="utf-8").write(s)
            changed += 1
    json.dump(new, open(CFG, "w", encoding="utf-8"), indent=2)
    print(f"Updated {changed} file(s).")
    print(json.dumps(new, indent=2))


if __name__ == "__main__":
    main()
