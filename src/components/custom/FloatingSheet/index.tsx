import type { ReactNode } from "react";
import {
  BottomSheetBackdrop, BottomSheetBody, BottomSheetContent, BottomSheetDescription, BottomSheetFooter,
  BottomSheetHeader, BottomSheetPositioner, BottomSheetRoot, BottomSheetTitle,
} from "@seed-design/react";

type Props = { open: boolean; onClose: () => void; title: string; description?: string; children?: ReactNode; footer?: ReactNode; testId: string };

/** 떠 있는 시트 — 좌우·아래 여백 + 사방 라운드 + 그림자. 질문 문장 제목 + 선택 행 + 하단 주 버튼 · 글자 닫기 (정본 시안 kit.tsx Sheet) */
export function FloatingSheet({ open, onClose, title, description, children, footer, testId }: Props) {
  return (
    <BottomSheetRoot open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <BottomSheetBackdrop className="b-backdrop" />
      <BottomSheetPositioner>
        <BottomSheetContent className="b-sheet" data-testid={testId}>
          <span className="b-handle" aria-hidden="true" />
          <BottomSheetHeader className="b-sheet-head">
            <BottomSheetTitle>{title}</BottomSheetTitle>
            {description ? <BottomSheetDescription>{description}</BottomSheetDescription> : null}
          </BottomSheetHeader>
          {children ? <BottomSheetBody><div className="b-sheet-days">{children}</div></BottomSheetBody> : null}
          {footer ? <BottomSheetFooter className="b-sheet-foot">{footer}</BottomSheetFooter> : null}
        </BottomSheetContent>
      </BottomSheetPositioner>
    </BottomSheetRoot>
  );
}
