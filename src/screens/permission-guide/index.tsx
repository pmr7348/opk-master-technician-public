import type { ScreenResponse } from "../../mocks/data";
import { showToast } from "../../lib/toast";
import { setVars, t } from "../../lib/content";
import { go } from "../../lib/nav";
import { useOverlays } from "../../ui/overlay";
import { Shell } from "../../ui/Shell";
import { PrimaryBtn, TextBtn } from "../../ui/btn";
import { StatusPill } from "../../components/custom/StatusPill";
import { Dialog, HeroLead, InfoRow, TopLine } from "../../ui/b4";

type D = { on: string[]; items: string[] };
const TILE: Record<string, string> = { notification: "tile-bell", camera: "tile-photo", location: "tile-place" };

/** 권한 안내 — 알림 · 카메라 · 위치가 왜 필요한지 + 허용하기 / 나중에 (default · denied + 나중에 경고 창). 정본 시안 NewB Permission 을 그대로 옮김 */
export function PermissionGuide({ view, data }: { view: string; data: ScreenResponse }) {
  setVars(data.vars);
  const d = data.data as unknown as D;
  const T = (k: string) => t(`screens.permission-guide.${view}.${k}`);
  const ov = useOverlays("permission-guide", view);
  const denied = view === "denied";
  return (
    <Shell top={<TopLine />}
      bar={<div className="b4-stack">
        <PrimaryBtn testId={denied ? "open-device-settings" : "allow-permissions"} onClick={denied ? () => showToast("device-settings") : () => go("home")}>{denied ? T("open-device-settings") : T("allow-permissions")}</PrimaryBtn>
        <TextBtn testId="skip-permission-button" onClick={() => ov.open("skip-permission-button")}>{T("skip-permission")}</TextBtn>
      </div>}>
      <HeroLead title={T("title")} desc={T("description")} />
      <section className="s-sec b-in b4-perm" style={{ ["--i" as string]: 1 }}>
        <ul className="s-list">
          {d.items.map((k) => (
            <InfoRow key={k} tile={TILE[k]} title={T(`item.${k}.title`)} meta={T(`item.${k}.description`)}
              end={denied ? (d.on.includes(k) ? <StatusPill tone="positive">{T("item.state.on")}</StatusPill> : <StatusPill tone="warning" warn>{T("item.state.off")}</StatusPill>) : undefined} />
          ))}
        </ul>
      </section>
      {ov.active?.id === "skip-warning-dialog" ? (
        <Dialog testId={ov.active.open.waitFor} title={T("skip-warning-dialog.title")} desc={T("skip-warning-dialog.description")}
          left={{ label: T("skip-warning-dialog.confirm"), testId: "skip-confirm-button", onClick: () => go("home") }}
          right={{ label: T("skip-warning-dialog.cancel"), testId: "skip-cancel-button", onClick: ov.close }} />
      ) : null}
    </Shell>
  );
}
