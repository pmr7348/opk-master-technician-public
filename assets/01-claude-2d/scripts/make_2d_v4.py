# OPK 2D 디테일 강화판 — 상태 일러스트 5 · 빈 화면 8 · 문 타일 교체 (같은 파일명 덮어쓰기)
import os, shutil, sys
ROOT = sys.argv[1]
D, D2, M, L, L2, W = "#3D4143", "#2C3032", "#8B939C", "#D5DAE0", "#E9ECEF", "#FFFFFF"
NT, NT2 = "#F2F4F6", "#E6E9ED"
OR, OR2, ORD, ORT = "#F57231", "#FF9A66", "#C9480F", "#FFE9DD"
GR, GR2, GRD, GRT = "#51B95E", "#7FD08A", "#2E7D38", "#E3F4E5"
RD, RD2 = "#E0453A", "#F07167"
SAND, SAND2 = "#C9A97F", "#E2CBA8"
GL, GL2, GL3 = "#DCE6EC", "#F4F8FA", "#BFCDD6"

def save(rel, svg):
    p = os.path.join(ROOT, "assets", "01-claude-2d", "v2", rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(svg)
    q = os.path.join(ROOT, "public", "assets", "2d-v2", os.path.basename(rel)); os.makedirs(os.path.dirname(q), exist_ok=True); shutil.copy(p, q)

DEFS = (f'<defs>'
  f'<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F8FA"/><stop offset="1" stop-color="{NT2}"/></linearGradient>'
  f'<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{SAND2}"/><stop offset="1" stop-color="{SAND}"/></linearGradient>'
  f'<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{GL2}"/><stop offset=".55" stop-color="{GL}"/><stop offset="1" stop-color="{GL3}"/></linearGradient>'
  f'<linearGradient id="graph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A4F52"/><stop offset="1" stop-color="{D2}"/></linearGradient>'
  f'<linearGradient id="or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{OR2}"/><stop offset="1" stop-color="{OR}"/></linearGradient>'
  f'<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GR2}"/><stop offset="1" stop-color="{GR}"/></linearGradient>'
  f'<linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{RD2}"/><stop offset="1" stop-color="{RD}"/></linearGradient>'
  f'<linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEF1F4"/></linearGradient>'
  f'</defs>')

def scene(name, title, body, kind="state"):
    save(f"illustrations/{kind}-{name}.svg",
      f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" fill="none" role="img"><title>{title}</title>{DEFS}{body}</svg>')

def shadow(cx=100, w=60, y=136): return f'<ellipse cx="{cx}" cy="{y}" rx="{w}" ry="6" fill="#1F2933" opacity=".08"/>'
def badge(cx, cy, r, grad, sym):
    return (f'<circle cx="{cx}" cy="{cy+2}" r="{r}" fill="#1F2933" opacity=".12"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{grad})" stroke="{W}" stroke-width="3"/>'
            f'<path d="M{cx-r*0.55} {cy-r*0.45}a{r*0.9} {r*0.9} 0 0 1 {r*0.8} {-r*0.35}" stroke="{W}" stroke-width="2" stroke-linecap="round" opacity=".45"/>{sym}')
X = lambda cx, cy, s: f'<path d="M{cx-s} {cy-s}l{2*s} {2*s}M{cx+s} {cy-s}l{-2*s} {2*s}" stroke="{W}" stroke-width="4" stroke-linecap="round"/>'
CHK = lambda cx, cy, s: f'<path d="M{cx-s} {cy}l{s*0.7} {s*0.7}l{s*1.3} {-s*1.4}" stroke="{W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'

def doorway(x=62, y=24, w=76, h=104, open_=False):
    """벽 + 문틀 + 유리 문짝 + 손잡이 + 문턱"""
    s = (f'<rect x="{x-18}" y="{y-6}" width="{w+36}" height="{h+8}" rx="10" fill="url(#wall)"/>'
         f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="url(#graph)"/>'
         f'<rect x="{x+6}" y="{y+6}" width="{w-12}" height="{h-6}" fill="#C7CFD6"/>')
    if open_:
        s += (f'<path d="M{x+6} {y+6} L{x+w*0.55} {y+14} L{x+w*0.55} {y+h-6} L{x+6} {y+h}Z" fill="url(#graph)"/>'
              f'<path d="M{x+11} {y+13} L{x+w*0.5} {y+19} L{x+w*0.5} {y+h-11} L{x+11} {y+h-6}Z" fill="url(#glass)"/>')
    else:
        s += (f'<rect x="{x+9}" y="{y+9}" width="{w-18}" height="{h-12}" rx="2" fill="url(#graph)"/>'
              f'<rect x="{x+15}" y="{y+15}" width="{w-30}" height="{h-26}" rx="1.5" fill="url(#glass)"/>'
              f'<path d="M{x+20} {y+48} L{x+w*0.55} {y+20}" stroke="{W}" stroke-width="5" stroke-linecap="round" opacity=".75"/>'
              f'<path d="M{x+22} {y+62} L{x+w*0.68} {y+26}" stroke="{W}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>'
              f'<rect x="{x+w-24}" y="{y+h*0.42}" width="5" height="22" rx="2.5" fill="url(#or)"/>')
    s += f'<rect x="{x-24}" y="{y+h}" width="{w+48}" height="7" rx="3.5" fill="{L}"/>'
    return s

# ---------- 상태 일러스트 ----------
scene("offer-fail", "이 주문은 수락할 수 없어요",
  shadow(100, 62, 140) + doorway() + f'<path d="M150 30l6-6M158 40h8M148 22l2-8" stroke="{L}" stroke-width="3" stroke-linecap="round"/>'
  + badge(138, 106, 17, "rd", X(138, 106, 6)))
scene("expired", "주문 받을 시간이 지났어요",
  shadow(100, 46, 140)
  + f'<rect x="64" y="16" width="72" height="12" rx="6" fill="url(#graph)"/><rect x="64" y="122" width="72" height="12" rx="6" fill="url(#graph)"/>'
  + f'<rect x="70" y="28" width="5" height="94" rx="2.5" fill="{M}"/><rect x="125" y="28" width="5" height="94" rx="2.5" fill="{M}"/>'
  + f'<path d="M78 28h44c0 24-17 30-17 47s17 23 17 47H78c0-24 17-30 17-47S78 52 78 28z" fill="url(#glass)" stroke="{GL3}" stroke-width="2"/>'
  + f'<path d="M86 122c4-14 10-18 14-18s10 4 14 18z" fill="url(#or)"/><path d="M92 40h16c-2 8-6 11-8 13-2-2-6-5-8-13z" fill="url(#or)" opacity=".35"/>'
  + f'<path d="M100 78v22" stroke="{OR}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 5"/>'
  + f'<path d="M84 36c2 10 6 16 12 22" stroke="{W}" stroke-width="3" stroke-linecap="round" opacity=".7"/>'
  + badge(140, 46, 14, "graph", f'<path d="M140 39v8l5 3" stroke="{W}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'))
scene("locked", "아직 열 수 없어요",
  shadow(100, 44, 140)
  + f'<path d="M76 66V50a24 24 0 0 1 48 0v16" stroke="#A9B1B9" stroke-width="12" stroke-linecap="round"/><path d="M80 66V50a20 20 0 0 1 22-20" stroke="#C9D0D6" stroke-width="4" stroke-linecap="round"/>'
  + f'<rect x="60" y="62" width="80" height="70" rx="18" fill="url(#graph)"/><rect x="60" y="62" width="80" height="18" rx="9" fill="#585E62"/>'
  + f'<path d="M70 74h22" stroke="{W}" stroke-width="3" stroke-linecap="round" opacity=".25"/>'
  + f'<circle cx="100" cy="96" r="9" fill="url(#or)"/><path d="M96 100h8l2 16h-12z" fill="url(#or)"/><circle cx="97" cy="93" r="2.5" fill="{W}" opacity=".5"/>')
scene("error", "연결이 잠시 끊겼어요",
  shadow(100, 56, 140)
  + f'<path d="M56 112a26 26 0 0 1 2-52 36 36 0 0 1 70-8 28 28 0 0 1 14 60z" fill="url(#wall)" stroke="{L2}" stroke-width="2"/>'
  + f'<path d="M60 108a20 20 0 0 1 6-40" stroke="{W}" stroke-width="5" stroke-linecap="round" opacity=".9"/>'
  + f'<path d="M78 92a32 32 0 0 1 44 0M86 100a20 20 0 0 1 28 0" stroke="{D}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="110" r="5.5" fill="{D}"/>'
  + f'<path d="M72 80l56 40" stroke="{W}" stroke-width="10" stroke-linecap="round"/><path d="M72 80l56 40" stroke="{RD}" stroke-width="5" stroke-linecap="round"/>'
  + badge(146, 48, 14, "rd", f'<rect x="144" y="40" width="4" height="10" rx="2" fill="{W}"/><circle cx="146" cy="55" r="2.4" fill="{W}"/>'))
scene("camera-permission", "카메라를 쓸 수 있게 허용해 주세요",
  shadow(100, 58, 140)
  + f'<path d="M80 40l8-14h24l8 14z" fill="url(#graph)"/><rect x="44" y="38" width="112" height="86" rx="18" fill="url(#graph)"/>'
  + f'<rect x="44" y="38" width="112" height="18" rx="9" fill="#585E62"/><rect x="128" y="45" width="16" height="7" rx="3.5" fill="url(#or)"/>'
  + f'<circle cx="100" cy="82" r="30" fill="#585E62"/><circle cx="100" cy="82" r="24" fill="{L}"/><circle cx="100" cy="82" r="16" fill="{D2}"/><circle cx="100" cy="82" r="9" fill="#2F5C6E"/>'
  + f'<circle cx="106" cy="76" r="4.5" fill="{W}" opacity=".85"/><circle cx="94" cy="88" r="2" fill="{W}" opacity=".5"/>'
  + badge(150, 116, 16, "or", f'<rect x="143" y="114" width="14" height="10" rx="2.5" fill="{W}"/><path d="M146 114v-3.5a4 4 0 0 1 8 0V114" stroke="{W}" stroke-width="2.6"/>'))

# ---------- 빈 화면 ----------
def cal(x, y, w, h, head="or"):
    return (f'<rect x="{x}" y="{y+4}" width="{w}" height="{h}" rx="16" fill="#1F2933" opacity=".06"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="url(#paper)" stroke="{L2}" stroke-width="2"/>'
            f'<path d="M{x} {y+16}a16 16 0 0 1 16-16h{w-32}a16 16 0 0 1 16 16v12H{x}z" fill="url(#{head})"/>'
            f'<rect x="{x+w*0.25-5}" y="{y-10}" width="10" height="22" rx="5" fill="url(#graph)"/><rect x="{x+w*0.75-5}" y="{y-10}" width="10" height="22" rx="5" fill="url(#graph)"/>')
grid = lambda x, y, c, r, gap, s, hl=None: "".join(
    f'<rect x="{x+i*gap}" y="{y+j*gap}" width="{s}" height="{s}" rx="3.5" fill="{(OR if hl==(i,j) else L2)}"/>' for i in range(c) for j in range(r))
scene("home", "오늘은 일정이 없어요",
  shadow(100, 56) + cal(52, 28, 96, 100) + grid(66, 68, 4, 2, 19, 11)
  + f'<circle cx="138" cy="108" r="22" fill="#1F2933" opacity=".1"/><circle cx="136" cy="106" r="22" fill="#2F3A4A"/><path d="M140 92a14 14 0 1 0 8 22 11 11 0 0 1-8-22z" fill="#FFD9A8"/><circle cx="125" cy="98" r="1.8" fill="{W}"/><circle cx="148" cy="96" r="1.4" fill="{W}"/>', "empty")
scene("schedule", "잡힌 일정이 없어요",
  shadow(100, 58) + cal(46, 30, 108, 98, "graph") + grid(62, 70, 5, 2, 18, 11)
  + badge(146, 112, 17, "or", f'<path d="M146 104v16M138 112h16" stroke="{W}" stroke-width="4" stroke-linecap="round"/>'), "empty")
scene("jobs", "진행 중인 작업이 없어요",
  shadow(100, 48)
  + f'<rect x="58" y="26" width="84" height="104" rx="14" fill="#C9A97F"/><rect x="62" y="30" width="76" height="96" rx="11" fill="url(#paper)"/>'
  + f'<rect x="78" y="18" width="44" height="18" rx="7" fill="url(#graph)"/><circle cx="100" cy="24" r="3" fill="{L}"/>'
  + "".join(f'<rect x="74" y="{52+i*22}" width="12" height="12" rx="3.5" fill="{(GR if i<1 else L2)}"/>'
            f'<rect x="92" y="{54+i*22}" width="{38 if i!=2 else 24}" height="8" rx="4" fill="{L2}"/>' for i in range(3))
  + f'<path d="M77 58l3 3 5-6" stroke="{W}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', "empty")
scene("settlement", "아직 정산 내역이 없어요",
  shadow(100, 60)
  + f'<rect x="38" y="52" width="124" height="78" rx="18" fill="url(#graph)"/><rect x="38" y="52" width="124" height="22" rx="11" fill="#585E62"/>'
  + f'<path d="M50 62h40" stroke="{W}" stroke-width="3" stroke-linecap="round" opacity=".25"/>'
  + f'<rect x="120" y="84" width="42" height="28" rx="10" fill="#585E62"/><circle cx="134" cy="98" r="5" fill="{L}"/>'
  + f'<ellipse cx="76" cy="44" rx="20" ry="7" fill="{ORD}"/><rect x="56" y="34" width="40" height="10" fill="{ORD}"/><ellipse cx="76" cy="34" rx="20" ry="7" fill="url(#or)"/>'
  + f'<ellipse cx="84" cy="26" rx="20" ry="7" fill="{ORD}"/><rect x="64" y="18" width="40" height="8" fill="{ORD}"/><ellipse cx="84" cy="18" rx="20" ry="7" fill="url(#or)"/><path d="M78 16h12" stroke="{W}" stroke-width="2" stroke-linecap="round" opacity=".6"/>', "empty")
scene("notifications", "새 알림이 없어요",
  shadow(100, 44)
  + f'<path d="M100 24c-24 0-38 18-38 40v22l-10 16h96l-10-16V64c0-22-14-40-38-40z" fill="url(#graph)"/>'
  + f'<path d="M72 64c0-14 8-26 22-30" stroke="{W}" stroke-width="5" stroke-linecap="round" opacity=".18"/>'
  + f'<path d="M86 104a14 14 0 0 0 28 0z" fill="url(#or)"/><rect x="95" y="14" width="10" height="14" rx="5" fill="url(#graph)"/>'
  + f'<path d="M140 40l10-6M144 54h12M136 28l4-10" stroke="{L}" stroke-width="3.5" stroke-linecap="round"/>', "empty")
scene("training", "들을 수 있는 교육이 없어요",
  shadow(100, 58)
  + f'<rect x="34" y="34" width="120" height="86" rx="14" fill="url(#paper)" stroke="{L2}" stroke-width="2"/><rect x="42" y="42" width="104" height="70" rx="9" stroke="{L}" stroke-width="2" stroke-dasharray="4 4"/>'
  + f'<rect x="56" y="56" width="58" height="8" rx="4" fill="{L}"/><rect x="56" y="72" width="40" height="8" rx="4" fill="{L2}"/>'
  + f'<path d="M134 110l-8 26 14-8 14 8-8-26z" fill="url(#or)"/>'
  + f'<circle cx="140" cy="100" r="22" fill="url(#gr)"/><circle cx="140" cy="100" r="15" fill="{GRT}"/><path d="M133 100l5 5 9-10" stroke="{GRD}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>', "empty")
scene("inquiry", "문의한 내역이 없어요",
  shadow(100, 56)
  + f'<path d="M44 38a16 16 0 0 1 16-16h80a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H90l-26 22V98h-4a16 16 0 0 1-16-16z" fill="url(#paper)" stroke="{L2}" stroke-width="2"/>'
  + f'<circle cx="78" cy="60" r="7" fill="{M}"/><circle cx="100" cy="60" r="7" fill="{M}"/><circle cx="122" cy="60" r="7" fill="url(#or)"/>'
  + f'<path d="M126 104a12 12 0 0 1 12-12h22a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12h-4v10l-12-10h-6a12 12 0 0 1-12-12z" fill="url(#graph)"/><path d="M136 110h24" stroke="{W}" stroke-width="3" stroke-linecap="round" opacity=".5"/>', "empty")
scene("region", "활동 지역을 정해 주세요",
  shadow(100, 66, 138)
  + f'<path d="M26 46l46-16 56 16 46-16v86l-46 16-56-16-46 16z" fill="url(#paper)" stroke="{L2}" stroke-width="2"/><path d="M72 30v86l56 16V46z" fill="{L2}"/>'
  + f'<path d="M40 70c20 6 34-10 52 0s36 8 54-6" stroke="{L}" stroke-width="5" stroke-linecap="round" fill="none"/>'
  + f'<path d="M48 96h18M136 94h20" stroke="{L}" stroke-width="4" stroke-linecap="round"/>'
  + f'<ellipse cx="100" cy="112" rx="12" ry="4" fill="#1F2933" opacity=".15"/>'
  + f'<path d="M100 110s-24-21-24-38a24 24 0 0 1 48 0c0 17-24 38-24 38z" fill="url(#or)"/><circle cx="100" cy="72" r="9" fill="{W}"/><path d="M86 64a16 16 0 0 1 10-10" stroke="{W}" stroke-width="3" stroke-linecap="round" opacity=".5"/>', "empty")

# ---------- 문 타일 교체 (휴대폰처럼 읽히는 문제) ----------
save("icons/tile-door.svg",
  f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img"><title>문</title><rect width="48" height="48" rx="14" fill="{NT}"/>'
  f'<rect x="12" y="10" width="24" height="28" rx="2" fill="{L}"/>'
  f'<path d="M14 38V12h20v26" stroke="{D}" stroke-width="2.6" stroke-linejoin="round"/>'
  f'<path d="M15.5 12.5 L27 15 V37 L15.5 38 Z" fill="{D}"/><path d="M17.5 16.5 L25 18 V33 L17.5 34.5Z" fill="{GL}"/>'
  f'<circle cx="24.2" cy="26.5" r="1.4" fill="{W}"/><rect x="9" y="37.5" width="30" height="2.6" rx="1.3" fill="{M}"/></svg>')
print("ok")
