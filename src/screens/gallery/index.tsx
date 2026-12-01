import { Text } from "@seed-design/react";
import data from "../../../design/04-build/gallery.json";
import { has, t } from "../../lib/content";
import { requiredStates } from "../../lib/spec";
import { PrimaryBtn } from "../../ui/btn";

// 화면 묶음의 순서 · 화면 id 만 gallery.json 에서(글자는 모두 content.json 의 gallery.* 키)
const GROUPS = (data as unknown as { groups: { ids: string[] }[] }).groups;
const GROUP_KEYS = ["start", "home", "work", "schedule", "my"];
const HOW = ["how-1", "how-2", "how-3"];

/** 팀 공유용 화면 모음 — 앱 흐름 순서로 묶어 화면 → 상태(?state=)를 바로 연다. 글자는 화면 모음 전용 데이터 파일(gallery.json) · 화면 이름은 screens.json */
export function Gallery() {
  return (
    <div className="g-wrap">
      <header className="g-head">
        <img className="g-logo" src="/assets/opk-master-logo.svg" alt={t("screens.login.splash.brand-logo")} />
      </header>
      <section className="g-how b-in">
        <Text as="h1" textStyle="t8Bold" className="g-how-h">{t("gallery.how-title")}</Text>
        <ul className="g-how-list">
          {HOW.map((k) => <li key={k}><Text as="span" textStyle="t5Regular" color="fg.neutralMuted">{t(`gallery.${k}`)}</Text></li>)}
        </ul>
        <PrimaryBtn testId="start-as-app" onClick={() => window.location.assign("/login?state=splash")}>{t("gallery.start-button")}</PrimaryBtn>
      </section>
      {GROUPS.map((grp, gi) => (
        <div key={GROUP_KEYS[gi]}>
          <div className="g-band" aria-hidden="true" />
          <section className="g-group">
            <Text as="h2" textStyle="t7Bold" className="g-group-h">{t(`gallery.group.${GROUP_KEYS[gi]}`)}</Text>
            {grp.ids.map((id) => {
              const sts = requiredStates(id);
              return (
                <article key={id} className="g-sec" data-testid={`gallery-${id}`}>
                  <div className="g-name-row">
                    <Text as="h3" textStyle="t6Bold" className="g-name">{t(`gallery.name.${id}`)}</Text>
                    <Text as="span" textStyle="t4Regular" color="fg.neutralMuted" className="num">{t("gallery.state-count", { n: sts.length })}</Text>
                  </div>
                  <Text as="p" textStyle="t5Regular" color="fg.neutralMuted" className="g-purpose">{t(`gallery.intro.${id}`)}</Text>
                  <div className="g-states">
                    {sts.map((s) => (
                      <a key={s} className="g-chip" href={`/${id}?state=${s}`}>
                        <span className="g-ko">{has(`gallery.state.${s}`) ? t(`gallery.state.${s}`) : s}</span>
                        <span className="g-id">{s}</span>
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      ))}
    </div>
  );
}
