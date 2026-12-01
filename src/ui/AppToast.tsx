import { useEffect, useState } from "react";
import { ToastPill } from "../components/custom/ToastPill";
import { t } from "../lib/content";
import { TOAST_EVENT, type ToastKey } from "../lib/toast";

/** 앱 전체 토스트 — lib/toast 의 showToast 가 부르면 common.toast.{키} 를 3초 보여 준다 (자동으로 사라지는 시간은 다른 토스트와 같은 3초) */
export function AppToast() {
  const [key, setKey] = useState<ToastKey | null>(null);
  useEffect(() => {
    let timer = 0;
    const on = (e: Event) => {
      setKey((e as CustomEvent<ToastKey>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setKey(null), 3000);
    };
    window.addEventListener(TOAST_EVENT, on);
    return () => { window.removeEventListener(TOAST_EVENT, on); window.clearTimeout(timer); };
  }, []);
  return key ? <ToastPill message={t(`common.toast.${key}`)} testId="app-toast" /> : null;
}
