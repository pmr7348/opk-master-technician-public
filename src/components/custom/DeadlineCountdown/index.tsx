import { useEffect, useRef, useState } from "react";
import { Text } from "@seed-design/react";
import { OpkIcon } from "../OpkIcon";

const R = 11;
const CIRC = 2 * Math.PI * R;
export const URGENT_SEC = 180;

/** 남은 초 — 1초마다 줄어든다. 캡처 모드에서는 멈춘다 */
export function useSeconds(start: number) {
  const [sec, setSec] = useState(start);
  const ref = useRef(start);
  useEffect(() => { ref.current = start; setSec(start); }, [start]);
  useEffect(() => {
    if ((window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__) return;
    const id = setInterval(() => { ref.current = Math.max(0, ref.current - 1); setSec(ref.current); }, 1000);
    return () => clearInterval(id);
  }, [start]);
  return sec;
}

type Props = { seconds: number; total?: number; timeText: string; suffix: string; label?: string };

/** 상단 고정 줄 오른쪽 — 링 + 남은 시간 글자 (알약 · 스낵바 모양 금지). 3분 이하 = ▲(노랑 면) + 노랑 칩 + 진한 글자, 넘어가는 순간 링 한 번 맥박 (DR-6 · pv-48) */
export function DeadlineCountdown({ seconds, total = 1800, timeText, suffix, label }: Props) {
  const urgent = seconds <= URGENT_SEC;
  const wasUrgent = useRef(urgent);
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    if (urgent && !wasUrgent.current) {
      setPulse(true);
      const id = setTimeout(() => setPulse(false), 900);
      return () => clearTimeout(id);
    }
    wasUrgent.current = urgent;
  }, [urgent]);
  return (
    <span className={`b-timer${urgent ? " is-urgent" : ""}${pulse ? " is-pulse" : ""}`} role="timer" aria-label={label} data-testid="deadline-header">
      <svg className="b-ring" viewBox="0 0 28 28" aria-hidden="true">
        <circle className="track" cx="14" cy="14" r={R} />
        <circle className="bar" cx="14" cy="14" r={R} strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - Math.min(1, seconds / total))} />
      </svg>
      {urgent ? <OpkIcon className="b-warn-ico" name="alert" size={20} /> : null}
      <Text className="num" textStyle="t5Bold" color="inherit">{timeText}</Text>
      <Text textStyle="t5Regular" color="inherit">{suffix}</Text>
    </span>
  );
}
