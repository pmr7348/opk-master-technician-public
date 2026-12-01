# assets/ — 그래픽 소스 원본 · 작업 폴더

디자인 구현 중 SEED 컴포넌트·토큰만으로 채울 수 없는 그래픽을 만드는 곳이다.
**여기는 원본 · 작업 파일**이고, 앱이 실제로 쓰는 최종 파일은 `public/assets/` 에 내보낸다.

## 생성 분담

| 폴더 | 담당 | 만드는 것 | 원본 형식 | 내보내기 → `public/assets/` |
|---|---|---|---|---|
| `01-claude-2d/` | **Claude** | 2D 일러스트 · 아이콘(SEED에 없는 것) · 배경 패턴 · 2D 모션(CSS · SVG · Lottie) | `.svg` · `.json`(Lottie) · `.css` | `2d/` · `motion/` |
| `02-gpt-3d-photo/` | **GPT / Codex** (플랜 B: **Figma**) | 3D 아이콘 · 실사 이미지(현장 · 제품 · 사람) | `.png`(투명 배경) · `.jpg` · 프롬프트 기록 | `3d-icons/` · `photos/` |
| `03-blender-3d/` | **Blender** | 고퀄리티 3D 모델 · 3D 모션(회전 · 조립 · 설치 과정 등) | `.blend` · 텍스처 | `3d/`(`.glb`) · `motion/`(`.webm` · `.mp4`) |

### 하위 폴더

```
01-claude-2d/     illustrations/ · icons/ · patterns/ · motion/
02-gpt-3d-photo/  3d-icons/ · photos/ · prompts/(쓴 프롬프트 · 시드 · 버전) · figma-planb/(GPT 결과가 안 맞을 때 Figma로 만든 것)
03-blender-3d/    models/(.blend) · textures/ · renders/(정지 렌더) · motion/(애니메이션 렌더 · 원본 프레임)
```

## 참고 소스 (읽기 전용)

이전 OPK MASTER 소비자 앱의 소스: `~\Downloads\Opk Master B2C\assets-source\`
같은 서비스로 보이도록 **스타일 기준(3D 아이콘 조명·재질, 로고, 도어 유형 그림, 프롬프트)** 으로 참고한다. 원본 폴더는 고치지 않는다.
그대로 다시 쓸 파일은 이 프로젝트 담당 폴더로 복사하고 `requests.md` 메모에 `B2C 재사용: <원본 경로>` 를 적는다.

## 흐름

1. **요청** — 화면에 그래픽이 필요해지면 `requests.md` 에 한 줄 적는다 (화면 · 용도 · 담당 · 크기 · 상태).
2. **등록** — SEED 밖 요소이므로 `design/03-rules/custom-registry.json` 에 먼저 등록한다 (프로젝트 헌법 원칙 4).
3. **제작** — 담당 폴더에 원본을 둔다. GPT 결과물은 `prompts/` 에 프롬프트를 같이 남긴다.
4. **내보내기** — 최적화한 최종 파일을 `public/assets/<종류>/` 에 둔다. 코드는 이 경로만 참조한다.
5. **상태 갱신** — `requests.md` 상태를 `완료` 로 바꾼다.

## 파일 이름

`<화면id>-<용도>-<변형>@<배율>.<확장자>` · 소문자 · 하이픈
예: `order-list-empty-illust.svg` · `install-step-3d-icon-drill@2x.png` · `onboarding-hero-model.glb`

## 품질 · 용량 기준

- 래스터(PNG/JPG)는 `@2x` · `@3x` 를 함께 낸다. 사진은 WebP/AVIF 도 같이 낸다.
- 3D 아이콘은 같은 세트끼리 조명 방향 · 카메라 각도 · 재질 · 색 온도를 맞춘다 (`prompts/` 에 공통 스타일 프롬프트를 한 벌 둔다).
- `.glb` 는 Draco 압축 · 텍스처 2K 이하 · 화면당 3MB 이하. 모션 영상은 루프 이음새가 보이지 않게 한다.
- 2D 모션은 `prefers-reduced-motion` 에서 멈추거나 정지 프레임으로 바뀌어야 한다.
- 2D 생성 스크립트를 다시 돌린 뒤에는 항상 `python assets/01-claude-2d/scripts/post_color.py <프로젝트 경로>` 를 마지막에 실행한다(틴트 원 · 컬러 후처리, 멱등).
