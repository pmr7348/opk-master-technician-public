# 새 화면 2D: 온보딩 3 · 앱 상태(app-gate) 4 · 빈 화면 2 · 타일 6 — v4 공통 정의만 가져옴(v4 본문은 실행하지 않음)
import os, sys
ROOT = sys.argv[1]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_2d_v4.py"), encoding="utf-8").read()
src = src.split("# ---------- 상태 일러스트")[0]
ns = {"__file__": __file__}
sys.argv = [sys.argv[0], ROOT]
exec(src, ns)
D, M, L, L2, W = ns["D"], ns["M"], ns["L"], ns["L2"], ns["W"]
OR, ORD = ns["OR"], ns["ORD"]
scene, shadow, badge, CHK, save = ns["scene"], ns["shadow"], ns["badge"], ns["CHK"], ns["save"]

# --- 온보딩 (일러스트 단계, 200x150) ---
scene("order", "주문을 받아요", shadow(100, 46, 138)
  + '<rect x="66" y="14" width="68" height="120" rx="14" fill="url(#graph)"/><rect x="71" y="22" width="58" height="104" rx="9" fill="url(#paper)"/>'
  + f'<rect x="78" y="34" width="44" height="30" rx="7" fill="url(#or)"/><path d="M92 56 L92 46 L100 40 L108 46 L108 56Z" fill="{W}"/><rect x="97" y="49" width="6" height="7" rx="1" fill="{ORD}"/>'
  + f'<rect x="78" y="72" width="36" height="6" rx="3" fill="{D}"/><rect x="78" y="84" width="26" height="5" rx="2.5" fill="{L}"/><rect x="78" y="104" width="44" height="12" rx="6" fill="url(#or)"/>'
  + badge(136, 30, 15, "or", f'<path d="M131 30a5 5 0 0 1 10 0v4h-10z" fill="{W}"/><circle cx="136" cy="37" r="1.8" fill="{W}"/>'), "onboarding")
scene("field", "현장에서 사진 · 견적을 앱으로", shadow(100, 60, 138)
  + f'<rect x="34" y="40" width="74" height="88" rx="10" fill="url(#paper)"/><rect x="34" y="40" width="74" height="16" rx="8" fill="url(#gr)"/><rect x="34" y="48" width="74" height="8" fill="url(#gr)"/>'
  + f'<rect x="44" y="66" width="40" height="6" rx="3" fill="{D}"/><rect x="44" y="80" width="54" height="5" rx="2.5" fill="{L}"/><rect x="44" y="92" width="46" height="5" rx="2.5" fill="{L}"/><rect x="62" y="108" width="36" height="9" rx="4.5" fill="url(#or)"/>'
  + f'<rect x="104" y="30" width="62" height="48" rx="12" fill="url(#graph)"/><path d="M122 30l5-8h20l5 8z" fill="url(#graph)"/><circle cx="135" cy="54" r="14" fill="{W}"/><circle cx="135" cy="54" r="9" fill="url(#or)"/><circle cx="131" cy="50" r="3" fill="{W}" opacity=".8"/>'
  + badge(150, 100, 14, "gr", CHK(149, 100.5, 5)), "onboarding")
scene("pay", "정산을 한눈에", shadow(100, 56, 138)
  + f'<rect x="40" y="26" width="120" height="96" rx="16" fill="url(#paper)"/><rect x="40.5" y="26.5" width="119" height="95" rx="15.5" stroke="#E1E5EA"/>'
  + f'<rect x="54" y="40" width="44" height="7" rx="3.5" fill="{L}"/><rect x="54" y="54" width="70" height="12" rx="6" fill="{D}"/>'
  + f'<rect x="54" y="78" width="92" height="9" rx="4.5" fill="{L2}"/><rect x="54" y="78" width="60" height="9" rx="4.5" fill="url(#gr)"/>'
  + f'<rect x="58" y="96" width="14" height="16" rx="3" fill="url(#gr)"/><rect x="78" y="90" width="14" height="22" rx="3" fill="url(#gr)"/><rect x="98" y="100" width="14" height="12" rx="3" fill="{L}"/><rect x="118" y="86" width="14" height="26" rx="3" fill="url(#or)"/>'
  + badge(152, 30, 15, "or", f'<path d="M145 26l2.5 9 2.5-6 2.5 6 2.5-9M144 30h16" stroke="{W}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'), "onboarding")

# --- 앱 상태 (app-gate) ---
scene("update", "새 버전으로 업데이트해 주세요", shadow(100, 40, 138)
  + '<rect x="70" y="16" width="60" height="114" rx="13" fill="url(#graph)"/><rect x="75" y="24" width="50" height="98" rx="8" fill="url(#paper)"/>'
  + f'<circle cx="100" cy="72" r="20" fill="url(#or)"/><path d="M100 62v18M92 73l8 8 8-8" stroke="{W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')
scene("maintenance", "지금은 점검 중이에요", shadow(100, 58, 138)
  + f'<rect x="44" y="30" width="112" height="78" rx="12" fill="url(#paper)"/><rect x="44.5" y="30.5" width="111" height="77" rx="11.5" stroke="#E1E5EA"/>'
  + f'<rect x="44" y="96" width="112" height="12" fill="url(#or)"/><path d="M52 96l10 12M72 96l10 12M92 96l10 12M112 96l10 12M132 96l10 12" stroke="{W}" stroke-width="5"/>'
  + f'<path d="M86 58a14 14 0 1 1 20 12l14 14-6 6-14-14a14 14 0 0 1-14-18z" fill="url(#graph)"/><circle cx="96" cy="60" r="5" fill="{W}"/>'
  + f'<rect x="64" y="108" width="8" height="22" rx="3" fill="{D}"/><rect x="128" y="108" width="8" height="22" rx="3" fill="{D}"/>')
scene("session", "다시 로그인해 주세요", shadow(100, 44, 138)
  + f'<circle cx="100" cy="70" r="44" fill="url(#paper)"/><circle cx="100" cy="70" r="44" stroke="#E1E5EA"/><circle cx="100" cy="70" r="34" stroke="{L}" stroke-width="5"/>'
  + f'<path d="M100 48v22l14 9" stroke="{D}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="70" r="4" fill="{D}"/>'
  + badge(138, 104, 15, "or", f'<path d="M133 104h10M139 99l5 5-5 5" stroke="{W}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'))
scene("suspended", "지금은 주문을 받을 수 없어요", shadow(100, 48, 138)
  + f'<rect x="56" y="28" width="88" height="100" rx="12" fill="url(#paper)"/><rect x="56.5" y="28.5" width="87" height="99" rx="11.5" stroke="#E1E5EA"/>'
  + f'<circle cx="84" cy="60" r="12" fill="{L}"/><path d="M68 92a16 14 0 0 1 32 0z" fill="{L}"/><rect x="108" y="52" width="26" height="6" rx="3" fill="{D}"/><rect x="108" y="64" width="20" height="5" rx="2.5" fill="{L}"/>'
  + badge(138, 110, 16, "rd", f'<path d="M131 110h14" stroke="{W}" stroke-width="3.6" stroke-linecap="round"/>'))

# --- 빈 화면 ---
scene("notices", "새 공지가 없어요", shadow(100, 48, 138)
  + f'<path d="M58 60 L118 34 V114 L58 88Z" fill="url(#or)"/><rect x="40" y="58" width="22" height="32" rx="6" fill="url(#graph)"/><path d="M64 88 L72 118 h12 l-6 -28" fill="url(#graph)"/>'
  + f'<rect x="116" y="30" width="10" height="88" rx="5" fill="url(#graph)"/><path d="M136 60h14M134 44l10-6M134 76l10 6" stroke="{L}" stroke-width="4" stroke-linecap="round"/>', "empty")
scene("chat", "아직 나눈 대화가 없어요", shadow(100, 54, 138)
  + f'<rect x="38" y="30" width="82" height="58" rx="18" fill="url(#paper)"/><rect x="38.5" y="30.5" width="81" height="57" rx="17.5" stroke="#E1E5EA"/><path d="M54 86l-4 16 18-14" fill="url(#paper)"/>'
  + f'<rect x="54" y="48" width="44" height="6" rx="3" fill="{L}"/><rect x="54" y="62" width="30" height="6" rx="3" fill="{L}"/>'
  + f'<rect x="90" y="68" width="74" height="50" rx="16" fill="url(#or)"/><path d="M148 116l6 14-18-12" fill="url(#or)"/><circle cx="112" cy="93" r="4" fill="{W}"/><circle cx="127" cy="93" r="4" fill="{W}"/><circle cx="142" cy="93" r="4" fill="{W}"/>', "empty")

# --- 타일 (원형 틴트 그릇 · 단색 계열 2톤 + 흰 디테일) ---
def tile(n, title, bowl, glyph):
    save(f"icons/tile-{n}.svg", f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img"><title>{title}</title><circle cx="24" cy="24" r="24" fill="{bowl}"/>{glyph}</svg>')
OB, GB, NB = "#FFDCC9", "#CDEFD4", "#E6E9EC"
NM, GM, GD = "#4E5968", "#3FA650", "#2E7D38"
tile("bell", "알림", OB, f'<path d="M24 11c-5.5 0-9 4-9 9v6l-3 5h24l-3-5v-6c0-5-3.5-9-9-9z" fill="{OR}"/><circle cx="24" cy="34.5" r="3" fill="{ORD}"/><path d="M19 19a5 5 0 0 1 4-4" stroke="{W}" stroke-width="2" stroke-linecap="round"/>')
tile("notice", "공지", OB, f'<path d="M15 21 L30 14 V34 L15 27Z" fill="{OR}"/><rect x="11" y="20" width="6" height="8" rx="2" fill="{ORD}"/><rect x="29" y="13" width="4" height="22" rx="2" fill="{ORD}"/><path d="M16 27l2 8h4l-2-7" fill="{ORD}"/>')
tile("chat", "채팅", GB, f'<rect x="11" y="13" width="26" height="19" rx="8" fill="{GM}"/><path d="M17 31l-2 6 7-5" fill="{GM}"/><circle cx="18" cy="22.5" r="2" fill="{W}"/><circle cx="24" cy="22.5" r="2" fill="{W}"/><circle cx="30" cy="22.5" r="2" fill="{W}"/>')
tile("support", "문의", NB, f'<path d="M14 26v-3a10 10 0 0 1 20 0v3" stroke="{NM}" stroke-width="3" stroke-linecap="round"/><rect x="11" y="24" width="7" height="10" rx="3" fill="{NM}"/><rect x="30" y="24" width="7" height="10" rx="3" fill="{NM}"/><path d="M33 34c0 3-3 4-7 4" stroke="{NM}" stroke-width="2.4" stroke-linecap="round"/><circle cx="25" cy="38" r="2" fill="{OR}"/>')
tile("settings", "설정", NB, f'<circle cx="24" cy="24" r="9" fill="{NM}"/>' + "".join(f'<rect x="22" y="10" width="4" height="7" rx="2" fill="{NM}" transform="rotate({a} 24 24)"/>' for a in range(0, 360, 45)) + f'<circle cx="24" cy="24" r="3.5" fill="{W}"/>')
tile("doc", "문서", GB, f'<path d="M15 11h13l6 6v20a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2z" fill="{GM}"/><path d="M28 11v6h6" fill="{GD}"/><rect x="17" y="22" width="12" height="2.4" rx="1.2" fill="{W}"/><rect x="17" y="27" width="14" height="2.4" rx="1.2" fill="{W}"/><rect x="17" y="32" width="9" height="2.4" rx="1.2" fill="{W}"/>')
print("v7 ok")

# --- 4차 묶음 추가 타일 (2026-11-10) ---
tile("album", "사진첩", OB, f'<rect x="15" y="12" width="22" height="18" rx="3" fill="{ORD}"/><rect x="11" y="17" width="24" height="19" rx="3.5" fill="{OR}"/><path d="M14 33l6-7 4 4 3-3 5 6z" fill="{W}"/><circle cx="28" cy="22.5" r="2.2" fill="{W}"/>')
tile("qr", "QR", NB, "".join(f'<rect x="{x}" y="{y}" width="9" height="9" rx="2" fill="{NM}"/><rect x="{x+2.8}" y="{y+2.8}" width="3.4" height="3.4" rx=".8" fill="#E6E9EC"/>' for x, y in [(12, 12), (27, 12), (12, 27)]) + f'<rect x="27" y="27" width="4" height="4" rx="1" fill="{OR}"/><rect x="33" y="27" width="3" height="3" rx="1" fill="{NM}"/><rect x="27" y="33" width="3" height="3" rx="1" fill="{NM}"/><rect x="32" y="32" width="4" height="4" rx="1" fill="{OR}"/>')
tile("sign", "서명", GB, f'<path d="M15 11h13l6 6v20a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2z" fill="{GM}"/><path d="M28 11v6h6" fill="{GD}"/><rect x="17" y="20" width="12" height="2.4" rx="1.2" fill="{W}"/><path d="M17 32c2-3 3.5-3 4.5 0s2.5 2 4-1 3 0 4.5 1" stroke="{W}" stroke-width="2" stroke-linecap="round"/>')
tile("video", "영상", OB, f'<rect x="10" y="15" width="21" height="18" rx="4" fill="{OR}"/><path d="M31 21l7-4v14l-7-4z" fill="{ORD}"/><path d="M18 20v8l6-4z" fill="{W}"/>')
tile("mask-fail", "가림 실패", NB, f'<rect x="11" y="14" width="22" height="20" rx="4" fill="{NM}"/><rect x="15" y="20" width="14" height="5" rx="2.5" fill="#B9C1CA"/><circle cx="33" cy="32" r="7" fill="#E0453A" stroke="{W}" stroke-width="2"/><path d="M30.5 29.5l5 5M35.5 29.5l-5 5" stroke="{W}" stroke-width="2" stroke-linecap="round"/>')
tile("reason", "사유", NB, f'<rect x="12" y="12" width="24" height="24" rx="6" fill="{NM}"/><path d="M19 20h10M19 25h10M19 30h6" stroke="{W}" stroke-width="2.2" stroke-linecap="round"/>')
tile("help", "도움", OB, f'<circle cx="24" cy="24" r="12" fill="{OR}"/><path d="M20.5 21a3.6 3.6 0 1 1 5 3.3c-1 .5-1.5 1.2-1.5 2.4" stroke="{W}" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="30.5" r="1.6" fill="{W}"/>')
print("v7 extra ok")

# --- 회차 16 pv-98: 큰 그림 자리용 일러스트 단계 (평면 타일 확대 대체) ---
def shield(cx, cy, s, grad):
    return (f'<path d="M{cx} {cy-s} L{cx+s*0.82} {cy-s*0.66} V{cy-s*0.05} C{cx+s*0.82} {cy+s*0.55} {cx+s*0.45} {cy+s*0.88} {cx} {cy+s} C{cx-s*0.45} {cy+s*0.88} {cx-s*0.82} {cy+s*0.55} {cx-s*0.82} {cy-s*0.05} V{cy-s*0.66}Z" fill="url(#{grad})"/>'
            f'<path d="M{cx} {cy-s} L{cx+s*0.82} {cy-s*0.66} V{cy-s*0.05} C{cx+s*0.82} {cy+s*0.55} {cx+s*0.45} {cy+s*0.88} {cx} {cy+s}Z" fill="#FFFFFF" opacity=".16"/>')
scene("consent", "촬영 동의를 받았어요", shadow(100, 50, 138)
  + f'<rect x="46" y="34" width="64" height="86" rx="10" fill="url(#paper)"/><rect x="46.5" y="34.5" width="63" height="85" rx="9.5" stroke="#E1E5EA"/>'
  + f'<rect x="56" y="48" width="36" height="6" rx="3" fill="{D}"/><rect x="56" y="62" width="44" height="5" rx="2.5" fill="{L}"/><rect x="56" y="74" width="38" height="5" rx="2.5" fill="{L}"/><path d="M58 102c4-6 7-6 9 0s5 4 8-2 6 0 9 2" stroke="{OR}" stroke-width="3" stroke-linecap="round"/>'
  + shield(128, 74, 32, "gr") + CHK(127, 75, 10))
scene("consent-partial", "일부만 동의했어요", shadow(100, 50, 138)
  + f'<rect x="46" y="34" width="64" height="86" rx="10" fill="url(#paper)"/><rect x="46.5" y="34.5" width="63" height="85" rx="9.5" stroke="#E1E5EA"/>'
  + f'<rect x="56" y="48" width="36" height="6" rx="3" fill="{D}"/><rect x="56" y="62" width="44" height="5" rx="2.5" fill="{L}"/><rect x="56" y="74" width="38" height="5" rx="2.5" fill="{L}"/>'
  + shield(128, 74, 32, "or") + f'<path d="M128 60v18" stroke="{W}" stroke-width="5" stroke-linecap="round"/><circle cx="128" cy="88" r="3.2" fill="{W}"/>')
scene("mask-fail", "자동으로 가리지 못했어요", shadow(100, 56, 138)
  + f'<rect x="40" y="30" width="112" height="84" rx="12" fill="url(#graph)"/><rect x="47" y="37" width="98" height="70" rx="7" fill="url(#glass)"/>'
  + f'<circle cx="80" cy="64" r="11" fill="{L}"/><path d="M60 98a20 16 0 0 1 40 0z" fill="{L}"/><rect x="66" y="56" width="30" height="14" rx="4" fill="{M}" opacity=".55" stroke="{W}" stroke-width="2" stroke-dasharray="4 3"/>'
  + f'<rect x="106" y="54" width="30" height="6" rx="3" fill="{M}"/><rect x="106" y="66" width="22" height="5" rx="2.5" fill="{L}"/>'
  + badge(148, 108, 16, "rd", f'<path d="M142 102l12 12M154 102l-12 12" stroke="{W}" stroke-width="3.6" stroke-linecap="round"/>'))
scene("doc", "약관을 확인해 주세요", shadow(100, 46, 138)
  + f'<rect x="62" y="22" width="72" height="104" rx="10" fill="url(#paper)"/><rect x="62.5" y="22.5" width="71" height="103" rx="9.5" stroke="#E1E5EA"/>'
  + f'<rect x="74" y="38" width="40" height="7" rx="3.5" fill="{D}"/>' + "".join(f'<rect x="74" y="{54+i*11}" width="{48 if i%3!=2 else 32}" height="5" rx="2.5" fill="{L}"/>' for i in range(5))
  + f'<rect x="74" y="110" width="26" height="8" rx="4" fill="url(#gr)"/>' + badge(132, 104, 15, "gr", CHK(131, 104.5, 5)))
scene("company", "회사 소속 기사님이에요", shadow(100, 56, 138)
  + f'<rect x="56" y="26" width="58" height="104" rx="8" fill="url(#graph)"/><rect x="112" y="60" width="40" height="70" rx="6" fill="url(#gr)"/>'
  + "".join(f'<rect x="{66+c*16}" y="{38+r*16}" width="9" height="9" rx="2" fill="{L}"/>' for r in range(5) for c in range(3))
  + "".join(f'<rect x="{120+c*14}" y="{72+r*16}" width="8" height="8" rx="2" fill="#FFFFFF" opacity=".75"/>' for r in range(3) for c in range(2))
  + f'<rect x="76" y="112" width="18" height="18" rx="3" fill="url(#or)"/>')
print("v7 pv98 ok")
scene("consent-declined", "촬영 동의를 받지 못했어요", shadow(100, 50, 138)
  + f'<rect x="46" y="34" width="64" height="86" rx="10" fill="url(#paper)"/><rect x="46.5" y="34.5" width="63" height="85" rx="9.5" stroke="#E1E5EA"/>'
  + f'<rect x="56" y="48" width="36" height="6" rx="3" fill="{D}"/><rect x="56" y="62" width="44" height="5" rx="2.5" fill="{L}"/><rect x="56" y="74" width="38" height="5" rx="2.5" fill="{L}"/>'
  + shield(128, 74, 32, "rd") + f'<path d="M120 66l16 16M136 66l-16 16" stroke="{W}" stroke-width="5" stroke-linecap="round"/>')
print("v7 declined ok")
