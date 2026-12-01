# 2D 컬러감 후처리 (멱등) — 생성 스크립트를 다시 돌린 뒤 항상 마지막에 실행
import glob, os, shutil, sys
ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
P = os.path.join(ROOT, "public/assets/2d-v2/")
OT, GT = "#FFE6D8", "#DDF2E0"
tint = {"empty-home":OT,"empty-inquiry":GT,"empty-jobs":GT,"empty-notifications":OT,"empty-region":GT,"empty-schedule":GT,
        "empty-settlement":OT,"empty-training":GT,"state-camera-permission":OT,"state-error":OT,"state-expired":OT,
        "state-locked":OT,"state-offer-fail":OT,"done-accept":GT,"done-quote":GT,"done-install":GT,"done-review":GT,"onboarding-order":OT,"onboarding-field":GT,"onboarding-pay":OT,"state-update":OT,"state-maintenance":OT,"state-session":OT,"state-suspended":OT,"empty-notices":OT,"empty-chat":GT,"state-consent":GT,"state-consent-partial":OT,"state-consent-declined":OT,"state-mask-fail":OT,"state-doc":GT,"state-company":GT,
        **{n:OT for n in ["door-swing","door-center-pivot","door-double-sliding","door-bi-parting-sliding","door-perfect-sliding","door-folding","door-pocket","door-hanger-hidden","door-unknown"]}}
recolor = {"empty-notifications":[('V64c0-22-14-40-38-40z" fill="url(#graph)"','V64c0-22-14-40-38-40z" fill="url(#or)"')],
           "empty-settlement":[('fill="url(#graph)"','fill="url(#gr)"')],
           "empty-schedule":[('fill="url(#graph)"','fill="url(#gr)"')]}
for n, t in tint.items():
    f = P + n + ".svg"
    if not os.path.exists(f): print("없음", n); continue
    s = open(f, encoding="utf-8").read()
    if 'data-bg="1"' not in s:
        if 'viewBox="0 0 96 96"' in s:
            blob = f'<circle data-bg="1" cx="46" cy="48" r="44" fill="{t}"/><circle cx="86" cy="14" r="4" fill="{t}"/>'
        else:
            blob = f'<circle data-bg="1" cx="100" cy="72" r="66" fill="{t}"/><circle cx="160" cy="28" r="7" fill="{t}"/><circle cx="34" cy="112" r="5" fill="{t}"/>'
        s = s.replace("</defs>", "</defs>" + blob, 1)
    for a, b in recolor.get(n, []):
        s = s.replace(a, b, 1)
    open(f, "w", encoding="utf-8").write(s)
    d = "assets/01-claude-2d/v2/icons/" if n.startswith("door-") else "assets/01-claude-2d/v2/illustrations/"
    shutil.copy(f, os.path.join(ROOT, d, n + ".svg"))
print("post_color ok")
