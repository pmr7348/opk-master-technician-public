import { Text } from "@seed-design/react";
import { OpkIcon } from "../OpkIcon";

type Props = {
  name: string; stateText: string; status: "done" | "next" | "empty"; photo?: string; icon: string; ariaLabel: string; onClick?: () => void; testId?: string;
};

/** 사진 줄 — 썸네일 48 · 이름 · 상태 문장 · 줄 높이 64 이상 (DR-41) */
export function PhotoSlotRow({ name, stateText, status, photo, icon, ariaLabel, onClick, testId }: Props) {
  return (
    <li className={`b-row${status === "next" ? " is-next" : ""}`}>
      <button type="button" className="b-row-btn press" aria-label={ariaLabel} onClick={onClick} data-testid={testId}>
        <span className="b-row-thumb">
          <span className="b-row-img">{status === "done" && photo ? <img className="ph" src={photo} alt={""} /> : <img className="ic" src={icon} alt={""} />}</span>
          {status === "done" ? <span className="b-row-ok"><OpkIcon name="check" size={16} /></span> : null}
        </span>
        <span className="b-row-text">
          <Text textStyle="t6Bold">{name}</Text>
          {status === "next" ? <Text className="b-row-pill" textStyle="t4Bold">{stateText}</Text> : <Text textStyle="t5Regular" color="fg.neutralMuted">{stateText}</Text>}
        </span>
        {status === "done" ? <OpkIcon className="b-chev" name="chevron-right" size={20} /> : null}
      </button>
    </li>
  );
}
