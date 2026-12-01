// QA 2단계(SEED 교체) — 화면이 쓰는 SEED 부품 조립 한 곳.
// 입력칸 · 고르는 칸 · 체크 · 라디오 · 칩 · 확인 창 · 배너 · 배지 · 탭 · 아이콘 버튼 · 목록 줄을 SEED 컴포넌트로만 그린다.
// '고름' 표시는 한 가지 — 브랜드(주황): 표시(체크 네모 · 라디오 동그라미)는 SEED tone="brand", 줄은 주황 선 + 연한 주황 면(DR-76 ④).
import type { ReactNode } from "react";
import {
  ActionButton, Icon, CheckboxControl, CheckboxHiddenInput, CheckboxIndicator, CheckboxLabel, CheckboxRoot, ChipLabel, ChipRoot,
  DialogBackdrop, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogPositioner, DialogRoot, DialogTitle,
  FieldButtonButton, FieldButtonControl, FieldButtonLabel, FieldButtonPlaceholder, FieldButtonRoot, FieldButtonSuffixIcon, FieldButtonValue,
  FieldLabel, FieldRoot, HelpBubbleArrow, HelpBubbleArrowTip, HelpBubbleBody, HelpBubbleCloseButton, HelpBubbleContent, HelpBubbleDescription, HelpBubblePositioner, HelpBubbleRoot, HelpBubbleTitle, HelpBubbleTrigger, NotificationBadge, PageBannerContent, PageBannerDescription, PageBannerRoot, PageBannerTitle,
  RadioGroupFieldRoot, RadioGroupItem, RadioGroupItemControl, RadioGroupItemHiddenInput, RadioGroupItemIndicator, RadioGroupItemLabel,
  TabsIndicator, TabsList, TabsRoot, TabsTrigger, TextFieldInput, TextFieldRoot, TextFieldTextarea, Text,
} from "@seed-design/react";
import { OpkIcon, type OpkIconName } from "../components/custom/OpkIcon";
import { useBackClose } from "../lib/nav";
import { t } from "../lib/content";

const CheckSvg = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const DashSvg = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden="true"><path d="M6 12h12" /></svg>;
const ChevDownSvg = <OpkIcon name="chevron-down" />;

/* ───────── 입력칸 (fq-seed-01 · 18) ───────── */

/** 한 줄 글자 입력 — SEED FieldRoot + TextFieldRoot. readonly = 읽기 전용(SEED 가 회색 면) */
export function TextInput({ label, value, onChange, placeholder, inputMode, readOnly, testId, ariaLabel, invalid, hint }: { hint?: string; label: string; value: string; onChange?: (v: string) => void; placeholder?: string; inputMode?: "numeric" | "text" | "tel"; readOnly?: boolean; testId?: string; ariaLabel?: string; invalid?: boolean }) {
  return (
    <FieldRoot className="k-field" readOnly={readOnly} invalid={invalid}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <TextFieldRoot size="large" value={value} onValueChange={(v) => onChange?.(v)} readOnly={readOnly}>
        <TextFieldInput className="num" placeholder={placeholder} inputMode={inputMode} data-testid={testId} aria-label={ariaLabel ?? (label || undefined)} />
      </TextFieldRoot>
      {hint ? <Text as="p" textStyle="t4Regular" color="fg.critical" className="k-field-hint">{hint}</Text> : null}
    </FieldRoot>
  );
}

/** 여러 줄 글자 입력 — SEED TextFieldTextarea */
export function TextAreaInput({ label, value, onChange, placeholder, testId }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; testId?: string }) {
  return (
    <FieldRoot className="k-field">
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <TextFieldRoot size="large" value={value} onValueChange={onChange}>
        <TextFieldTextarea placeholder={placeholder} data-testid={testId} aria-label={label || undefined} />
      </TextFieldRoot>
    </FieldRoot>
  );
}

/** 눌러서 고르는 칸 — SEED FieldButton. 값이 없으면 안내 글자(placeholder) */
export function PickField({ label, value, placeholder, onClick, testId, ariaLabel, active }: { label: string; value?: string; placeholder?: string; onClick?: () => void; testId?: string; ariaLabel?: string; active?: boolean }) {
  return (
    <FieldButtonRoot className="k-field" size="large">
      <FieldButtonLabel>{label}</FieldButtonLabel>
      <FieldButtonControl>
        <FieldButtonButton type="button" onClick={onClick} data-testid={testId} aria-label={ariaLabel ?? label} aria-pressed={active} />
        {value ? <FieldButtonValue className="num">{value}</FieldButtonValue> : <FieldButtonPlaceholder>{placeholder}</FieldButtonPlaceholder>}
        <FieldButtonSuffixIcon svg={ChevDownSvg} />
      </FieldButtonControl>
    </FieldButtonRoot>
  );
}

/* ───────── 라디오 (fq-seed-04) ───────── */

/** 하나만 고르는 목록 — SEED RadioGroupFieldRoot */
export function RadioList({ value, onValueChange, label, children, className = "" }: { value: string; onValueChange: (v: string) => void; label?: string; children: ReactNode; className?: string }) {
  return <RadioGroupFieldRoot value={value} onValueChange={onValueChange} aria-label={label} className={`k-radios ${className}`}>{children}</RadioGroupFieldRoot>;
}

/** 라디오 줄 — SEED RadioGroupItem(동그라미 · brand). 고른 줄 = 주황 선 + 연한 주황 면. 이유 줄(reason)은 고른 줄 안에서 펼쳐진다 */
export function RadioRow({ value, title, meta, trailing, reason, disabled, locked, testId, slot, textStyle = "t6Bold", onPick }: { onPick?: () => void; value: string; title: ReactNode; meta?: ReactNode; trailing?: ReactNode; reason?: ReactNode; disabled?: boolean; locked?: boolean; testId?: string; slot?: string; textStyle?: "t5Bold" | "t6Bold" }) {
  return (
    <div className={`k-pick-wrap${locked ? " is-locked" : ""}`} data-slot={slot}>
      <RadioGroupItem value={value} size="large" tone="brand" disabled={disabled} className="k-pick" data-testid={testId}>
        <RadioGroupItemHiddenInput onClick={onPick} />
        <RadioGroupItemControl><RadioGroupItemIndicator /></RadioGroupItemControl>
        <RadioGroupItemLabel className="k-pick-text">
          <Text as="span" textStyle={textStyle} className="num">{title}</Text>
          {meta ? <Text as="span" textStyle="t5Regular" color="fg.neutralMuted" className="num">{meta}</Text> : null}
        </RadioGroupItemLabel>
        {trailing}
      </RadioGroupItem>
      {reason ? <div className="k-pick-reason"><Text as="p" textStyle="t5Regular" color="fg.neutralMuted">{reason}</Text></div> : null}
    </div>
  );
}

/* ───────── 체크박스 (fq-seed-03) ───────── */

/** 체크 줄 — SEED Checkbox(네모 · brand). row = 줄 전체를 고름 면으로(확인 묶음 · 모두 동의), 아니면 글자만 */
export function CheckRow({ checked, onCheckedChange, children, row, testId, weight = "regular", indeterminate }: { checked: boolean; onCheckedChange: (v: boolean) => void; children: ReactNode; row?: boolean; testId?: string; weight?: "regular" | "bold"; indeterminate?: boolean }) {
  return (
    <CheckboxRoot size="large" weight={weight} tone="brand" checked={checked} indeterminate={indeterminate} onCheckedChange={onCheckedChange} className={`k-check${row ? " is-row" : ""}`} data-testid={testId}>
      <CheckboxHiddenInput />
      <CheckboxControl><CheckboxIndicator checked={CheckSvg} indeterminate={DashSvg} /></CheckboxControl>
      <CheckboxLabel className="k-check-text">{children}</CheckboxLabel>
    </CheckboxRoot>
  );
}

/* ───────── 칩 (fq-seed-05 · 06) ───────── */

/** 거르기 · 고르기 칩 — SEED Chip. 고름 = 브랜드 한 가지(주황 선 + 연한 주황 면) */
export function PickChip({ on, children, onClick, testId, ariaLabel, suffix }: { on: boolean; children: ReactNode; onClick?: () => void; testId?: string; ariaLabel?: string; suffix?: ReactNode }) {
  return (
    <ChipRoot type="button" size="medium" variant="outlineStrong" className="k-chip" aria-pressed={on} data-checked={on ? "" : undefined} data-testid={testId} aria-label={ariaLabel} onClick={onClick}>
      <ChipLabel>{children}</ChipLabel>
      {suffix}
    </ChipRoot>
  );
}

/* ───────── 확인 창 (fq-seed-08) ───────── */

/** 확인 창 — SEED Dialog(role=alertdialog · 포커스 가두기 · Esc · 바깥 · 기기 뒤로가 닫기). 버튼은 children(footer) */
export function AlertDialog({ title, desc, testId, onClose, children, outside = true, stack, media, role = "alertdialog", className = "" }: { title: string; desc?: string; testId?: string; onClose?: () => void; children: ReactNode; outside?: boolean; stack?: boolean; media?: ReactNode; role?: "alertdialog" | "dialog"; className?: string }) {
  useBackClose(true, () => onClose?.());
  return (
    <DialogRoot open role={role} closeOnInteractOutside={outside && !!onClose} closeOnEscape={!!onClose} onOpenChange={(o) => { if (!o) onClose?.(); }}>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent className={`k-dlg ${className}`} data-testid={testId}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {desc ? <DialogDescription>{desc}</DialogDescription> : null}
          </DialogHeader>
          {media}
          <DialogFooter className={stack ? "k-dlg-stack" : "k-dlg-btns"}>{children}</DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}

/* ───────── 안내 배너 (fq-seed-10) ───────── */

type BannerTone = "warning" | "critical" | "informative" | "neutral";

/** 안내 배너 — SEED PageBanner. 오류 = critical(빨강) · 끊김 = warning(노랑) · 정보 = informative */
export function Banner({ tone, title, children, testId, role }: { tone: BannerTone; title?: string; children?: ReactNode; testId?: string; role?: "status" | "alert" }) {
  return (
    <PageBannerRoot tone={tone} variant="weak" className="k-banner" role={role ?? (tone === "critical" ? "alert" : "status")} data-testid={testId}>
      <PageBannerContent>
        {title ? <PageBannerTitle>{title}</PageBannerTitle> : null}
        {children ? <PageBannerDescription>{children}</PageBannerDescription> : null}
      </PageBannerContent>
    </PageBannerRoot>
  );
}

/* ───────── 배지 · 알림 점 · 아이콘 버튼 · 탭 ───────── */

export { StatusPill as StateBadge } from "../components/custom/StatusPill";

/** 알림 점 — SEED NotificationBadge */
export function Dot() {
  return <NotificationBadge size="small" className="b-dot" />;
}

/** 아이콘 버튼 — SEED ActionButton(ghost · iconOnly) + SEED Icon. 이름은 aria-label. icon = 아이콘 이름 · svg = 직접 그린 svg · extra = 모서리에 얹는 것(알림 점) */
export function IconBtn({ icon, svg, label, onClick, testId, className = "", extra, pressed }: { icon?: OpkIconName; svg?: ReactNode; label: string; onClick?: () => void; testId?: string; className?: string; extra?: ReactNode; pressed?: boolean }) {
  return (
    <ActionButton type="button" variant="ghost" size="medium" layout="iconOnly" className={`k-iconbtn ${className}`} aria-label={label} aria-pressed={pressed} data-testid={testId} onClick={onClick}>
      <Icon svg={svg ?? <OpkIcon name={icon ?? "back"} />} />
      {extra}
    </ActionButton>
  );
}

/** 탭 — SEED Tabs(밑줄 · fill). 이름 옆 개수는 trigger 안 글자 */
export function TabBarSeed({ value, onValueChange, label, items }: { value: string; onValueChange: (v: string) => void; label: string; items: { id: string; label: ReactNode; testId?: string }[] }) {
  return (
    <TabsRoot value={value} onValueChange={onValueChange} triggerLayout="fill" size="medium" className="k-tabs">
      <TabsList aria-label={label}>
        {items.map((x) => <TabsTrigger key={x.id} value={x.id} data-testid={x.testId}>{x.label}</TabsTrigger>)}
        <TabsIndicator />
      </TabsList>
    </TabsRoot>
  );
}

/* ───────── 말풍선 (fq-seed-09) ───────── */

/** 설명 말풍선 — SEED HelpBubble. 누른 ⓘ 버튼 곁에 뜨고 바깥 · Esc · 닫기로 닫힌다. 행동이 있는 안내(전화 걸기)는 시트(CallSheet)로 */
export function InfoBubble({ open, onOpenChange, label, triggerTestId, testId, title, desc, children }: { open: boolean; onOpenChange: (v: boolean) => void; label: string; triggerTestId: string; testId: string; title: string; desc: string; children?: ReactNode }) {
  return (
    <HelpBubbleRoot open={open} onOpenChange={onOpenChange} placement="bottom-start">
      <HelpBubbleTrigger asChild>
        <ActionButton type="button" variant="ghost" size="small" layout="iconOnly" className="k-iconbtn s-infobtn" aria-label={label} aria-haspopup="dialog" data-testid={triggerTestId}>
          <Icon svg={<OpkIcon name="info" />} />
        </ActionButton>
      </HelpBubbleTrigger>
      <HelpBubblePositioner>
        <HelpBubbleContent data-testid={testId} role="dialog" aria-label={title}>
          <HelpBubbleArrow><HelpBubbleArrowTip /></HelpBubbleArrow>
          <HelpBubbleBody>
            <HelpBubbleTitle>{title}</HelpBubbleTitle>
            <HelpBubbleDescription>{desc}</HelpBubbleDescription>
            {children}
          </HelpBubbleBody>
          <HelpBubbleCloseButton aria-label={t("common.button.close")} />
        </HelpBubbleContent>
      </HelpBubblePositioner>
    </HelpBubbleRoot>
  );
}
