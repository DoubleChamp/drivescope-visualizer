# DriveScope 진행 상황

마지막 갱신: 2026-12-30

## 현재 위치

- 현재 Phase: Phase 7 — 실제 데이터와 결과물 진행 중
- 현재 작업: `useThreeViewer`의 React 연결과 Three.js 리소스 관리를 분리하고 가상 급제동 데모에서 검증했다. 다음 기능으로 넘어가기 전에 런타임 재생성과 센서별 갱신의 차이를 확인한다. Worker 선택 설정은 뒤로 미룬다.
- 다음 한 단계: 사용자에게 실제 50ms 시계가 각 센서 최신 과거 timestamp를 선택하며 점군 누적/보간과 다르다는 점을 설명하고 이해를 확인한다. 앞선 Worker/cursor 이해 확인도 남아 있으며 구현 승인을 이해 완료로 기록하지 않는다. main에 commit하고 push는 사용자가 직접 수행한다. 공개 sweep 업로드/URL 교체는 별도 단계다.
- 아직 구현하지 않은 것: 센서·ego pose·사진의 보간, 공개 sweep 데이터 업로드/URL 전환, 실제 scene 선택 목록과 다중 카메라.
- 배포 후 개선: 로더 계측·Worker·탐색과 sweeps의 시간 해상도/밀도/전송/캐시/객체 잔상 비교를 마쳤다. 원본·한계·재현은 PERFORMANCE에 기록한다. 현재 데이터에서 sweep 개별 재생의 이점과 누적의 비용을 확인했으며 인터넷/모바일 성능을 localhost 결과로 보장하지 않는다.

## Viewer의 React와 Three.js 책임 분리 (2026-12-30)

- `use-three-viewer.ts`는 런타임 ref 하나와 센서별 effect를 관리한다. `_three` 아래에서 장면 조립과 렌더 루프, 센서 도형, 바운딩 박스, 카메라를 나눴다. 표시 버퍼의 용량과 실제 그릴 개수, 좌표계, 해제 순서를 주석으로 설명했다.
- `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/next/dist/bin/next build`, `node scripts/verify-camera-follow.mjs`, `node scripts/verify-frame-selection.mjs` 통과. 프레임 선택 3,910개를 비교했다.
- 일회성 Three.js 검사에서 가상 LiDAR 31개 프레임 역순 갱신, 경로·충돌 구간, 차량 위치·크기, 보행자 선택과 숨김, 추종·정지·고정 시점 전환, Geometry·Material 9개의 개별 dispose 1회를 확인했다.
- 프로덕션 서버와 기존 `scripts/lib/chrome-page.mjs`를 사용한 일회성 Edge 검사에서 가상 재생·정지·시간 이동·모드 왕복을 확인했다. 12초 시점 WebGL의 점 21개, 경로 정점 3개, 충돌 선분 정점 2개를 확인했고 0초로 돌아오면 점은 15개였다. 런타임 예외 0건. 실제 센서 로그 전체 재생 및 성능 비교는 이번 검사 범위에 포함하지 않았다.

## GitHub 링크 복원과 프로젝트 소개 UI 정리 (2026-10-07)

- 사용자가 `/project`의 GitHub 링크를 이전처럼 복원하고 토스 UI를 떠올리는 간결한 디자인으로 수정하도록 요청했다. GitHub Desktop 내장 Git의 읽기 전용 원격 조회에서 origin/main은 `6cbb1b9`, 로컬 main은 `d475a0a`로 2개 commit 앞섰다. 기존 playback-controls.tsx 변경을 보존했다. 설치된 Next.js CSS Modules·Server/Client Components 가이드를 확인했다.
- 소개의 GitHub 저장소·구조·측정·검증·로드맵 링크 6개를 복원했다. 헤더 장식 마크·섹션 번호·미리보기 장식·상단 숫자 요약을 제거하고 중앙 소개 문장과 최대 960px 실제 화면을 배치했다. hero 이미지 sizes도 새 표시 폭에 맞췄다. 문제 해결은 카드 대신 제목/설명의 행으로 정리하고 문장과 제목의 반복을 줄였다.
- home.module.css를 현재 사용 클래스 중심으로 정리했다. 흰 배경·큰 제목·100px desktop/60px mobile 섹션 여백·중립적인 회색·주요 동작과 선택 상태의 파란색을 사용한다. 본문 18px/mobile 17px와 1.8배 줄 간격, 키보드 focus·모바일 영상 여백을 유지했다. Viewer 표기는 영어로 유지하며 센서 처리·재생 코드는 수정하지 않았다.
- `pnpm.cmd build` 컴파일·TypeScript·정적 페이지 생성 통과. `node node_modules/.cache/drivescope-browser-check/check-project-simple-ui.mjs` production Chrome 10개 묶음 통과·runtime exception 0. GitHub 링크 6개·문서 대상 4개 확인, 320/390/768/1024px 가로 넘침 없음, Frame 예시 방향키·60초 영상/35초 seek·실제/가상 Viewer 왕복·루트 색상 복귀를 확인했다. desktop·390px 소개와 문제 해결 화면 스크린샷을 직접 확인했다.
- 모바일에서 줄바꿈을 숨길 때 문장 사이 공백이 유지되도록 다듬었다. `node node_modules/.cache/drivescope-browser-check/check-simple-ui-dev.mjs`로 사용자의 기존 localhost:3000 개발 서버에서도 링크·흰 배경·desktop 제목 64px·1440/390/320px 가로 넘침 없음·문장 공백·runtime exception 0을 확인했다. 처음 개발 서버 실행 시 이미 실행 중인 서버를 발견해 기존 서버로 확인했다. 임시 검사와 결과는 Git 제외 캐시에 둔다.
- README·PROJECT_BRIEF·ARCHITECTURE·ROADMAP·LEARNING_NOTES를 현재 화면에 맞춰 갱신했다. 기존 사용자 변경은 commit에서 제외하고 main에 commit까지만 진행한다. 공개 반영은 사용자 push와 새 Vercel build 뒤 확인한다. 새 기능 구현과 사용자의 원리 이해 확인은 진행하지 않았다.

## 공개 화면의 GitHub 링크 제거와 Viewer 표기 통일 (2026-10-07)

- 사용자가 포트폴리오 공개 화면에서 GitHub로 이동하는 버튼 제거와 Viewer 영어 표기를 요청했다. GitHub Desktop 내장 Git의 원격 조회에서 origin/main은 `6cbb1b9`, 로컬 main은 `8f94ffa`로 직전 commit 1개 앞섰으며 기존 playback-controls.tsx 변경을 보존했다. 설치된 Next.js Server/Client Components·Link 가이드를 읽었다.
- project/page.tsx와 소개의 architecture·results·demo 컴포넌트에서 저장소·구조·측정·검증·로드맵 링크 6개를 제거하고 로드맵 이동 안내 문장을 정리했다. 홈 버튼·페이지 제목/OG 제목/설명·소개 부제·Viewer 통계와 Canvas 접근성 이름을 Viewer로 통일했다. 핵심 변경은 외부 a 요소 제거와 표시 문자열 수정이다.
- `pnpm.cmd build` 컴파일·TypeScript·정적 페이지 생성 통과. `node node_modules/.cache/drivescope-browser-check/check-project-links.mjs`로 production Chrome 검사 10개 묶음 통과·runtime exception 0. 소개의 GitHub 링크 0개, 모든 app 소스의 github.com·한글 뷰어 문자열 0개를 확인했다.
- 320/390/768/1024px 가로 넘침 없음, 390px 소개 스크린샷 확인. Frame 예시 방향키·60초 영상 재생/35초 seek·실제/가상 Viewer·홈/소개 왕복·색상 복귀를 검증했다. 최초 검사에서는 제한된 서버가 저장소 밖 센서 파일을 읽지 못해 EPERM이 발생했으며 기존 센서 데이터 읽기가 허용된 서버 실행에서 재검사했다. 임시 스크립트와 결과는 Git 제외 캐시에 둔다.
- README·PROJECT_BRIEF·ARCHITECTURE를 현재 공개 링크 구성에 맞췄다. 기존 사용자 변경은 commit에서 제외하며 main에 commit까지만 한다. 공개 반영은 사용자의 push와 새 Vercel build 뒤 확인한다. 다음 기능 구현과 사용자 원리 이해 확인은 진행하지 않았다.

## Viewer 재생/정지 아이콘과 버튼 여백 (2026-10-06)

- 사용자가 정지 아이콘과 큰 좌우 여백 수정을 요청했다. GitHub Desktop 내장 Git의 읽기 전용 원격 조회에서 main과 원격 main이 `6cbb1b9`로 일치했다. 설치된 Next.js CSS Modules·use-client 가이드를 확인하고 기존 표시 컴포넌트와 CSS만 수정했다.
- playback-controls.tsx의 로마 숫자 `Ⅱ`와 문자 `▶`를 currentColor SVG의 두 막대/삼각형으로 교체했다. 아이콘은 aria-hidden이며 버튼의 재생/정지 텍스트와 aria-pressed를 유지한다. 기존 미커밋 form·autoComplete 변경은 보존하고 이번 commit에서 제외한다.
- viewer-canvas.module.css의 최소 폭을 112→88px, 좌우 패딩을 16→12px, 아이콘과 글자 간격을 10→6px로 줄였다. 최소 높이 44px를 유지하며 600px 이하에서도 전체 폭 대신 내용에 맞는 버튼을 표시한다.
- `pnpm.cmd build`의 컴파일·TypeScript 검사 통과. `node node_modules/.cache/drivescope-browser-check/check-playback-button.mjs`로 production Chrome의 실제/가상 × 1440/390/320px 여섯 조합을 통과했다. 버튼 폭 88px·높이 44px 이상·SVG 상태 전환·Space 키 재생/정지·정지 후 시간 유지·가로 넘침 없음·runtime exception 0을 확인했다. 390px 스크린샷도 직접 확인했다. 검증 스크립트와 결과는 Git 제외 캐시에 둔다.
- `git diff --check` 통과. 이번 수정과 검증 기록만 main에 commit하며 push는 사용자가 GitHub Desktop에서 수행한다. 다음 기능 구현이나 사용자 원리 이해 확인을 완료한 것으로 기록하지 않는다.

## 프로젝트 설명 가독성과 문구 개선 (2026-10-05)

- 사용자가 설명 페이지의 텍스트/디자인을 먼저 개선하고 핵심 코드 영역을 제거하도록 요청했다. 모든 Viewer 링크를 “Viewer 열기”로 통일하고 코드 펼치기·코드 데이터·파일별 링크와 관련 CSS를 제거했다. GitHub와 구조·측정·검증 문서는 유지한다. Worker 설정과 Viewer 센서/파싱 동작은 변경하지 않았다.
- 전처리·시간/좌표·CPU 캐시·GPU 버퍼·이미지 준비를 쉬운 문장으로 설명한다. 처리 흐름은 다섯 단계의 번호 행, 문제 해결은 문제·해결 방법·확인한 결과를 담은 세 카드로 정리했다. 성능 기준선과 측정 범위는 유지하며 표의 이름을 짧게 다듬었다.
- home.module.css의 본문은 desktop 18px·mobile 17px, 줄 간격 약 1.9배이며 본문 폭·제목 대비·문단 간격을 조정했다. 보조 텍스트와 표도 키웠고, 320px에서 표의 숫자와 제목이 읽히도록 정리했다. 밝은 소개·어두운 홈/Viewer 경계와 네이티브 영상의 모바일 여백을 유지한다.
- pnpm.cmd build·TypeScript 통과. node node_modules/.cache/drivescope-browser-check/check-project-readability.mjs production Chrome 검사 10개 묶음 통과·runtime exception 0. 코드/파일별 링크 0·세 설명 카드·Viewer 문구·desktop 본문 18px를 확인했다.
- 320/390/768/1024px에서 document/본문 가로 넘침 0. 최종 desktop·390px 소개와 320px 측정 표·동기화 예시·모바일 영상 스크린샷을 직접 확인했다. 방향키 Frame 선택, 영상 60초 재생/35초 seek·텍스트 설명, 실제/가상 Viewer와 홈/소개 왕복·루트 색상 복귀도 통과했다. 센서/MP4 초기 요청은 0이다.
- 문서와 README를 설명 중심 구성에 맞췄다. 원래 playback-controls.tsx의 미커밋 변경은 보존하고 이번 커밋에서 제외한다. main에 commit까지만 하며 push는 사용자가 수행한다. 설명 검토와 사용자 원리 이해 확인은 다음에 남겨 둔다.

## 홈 카드와 프로젝트 소개 분리 (2026-10-05)

- 사용자가 이전의 간단한 네모 카드 홈과 두 버튼 구성을 요청했다. 이전 Git 버전의 카드 스타일을 별도 landing.module.css로 복원하고 app/page.tsx에 뷰어 열기·프로젝트 개요 링크를 둔다. 두 링크는 prefetch를 끈다.
- 기존 소개를 app/project/page.tsx로 이동하고 기존 표시 컴포넌트·밝은 CSS·영상·Frame 선택 예시를 재사용한다. 소개 헤더의 브랜드는 홈으로 돌아가며 경로별 제목·OG URL을 구분한다. 완료된 Worker/P95 측정을 미래 계획으로 표시하던 하단 문구도 현재 기록으로 맞췄다.
- pnpm.cmd build·TypeScript 통과: /, /project, /viewer 정적 페이지. node node_modules/.cache/drivescope-browser-check/check-separated-home.mjs의 production Chrome 검사 10개 묶음 통과, runtime exception 0. 홈 320/390/768/1024px 버튼/가로 넘침·스크린샷과 desktop 카드를 확인했다.
- 초기 홈에서 센서·이미지·영상·다른 두 페이지의 미리 요청 0. 프로젝트 설명의 네 섹션·코드/문서 링크·방향키 예시·Enter 코드 펼치기·320~1024px·60초 영상 재생/35초 seek를 확인했다. 홈의 두 버튼 키보드 이동, 실제/가상 Viewer·홈·소개 왕복, 밝은/어두운 루트 색상 복귀와 예시 초기화도 통과했다.
- 문서 검사에서 8개 문서의 내부 링크 144개·앵커 15개·Mermaid 2개·코드 블록 짝을 확인했다. README 내부 링크 43개와 코드 블록, git diff --check도 통과했다. README·개요·아키텍처·로드맵·학습 기록을 새 경로에 맞췄다. 기존 playback-controls.tsx 미커밋 변경은 보존하고 이번 커밋에 포함하지 않는다. main에 commit까지만 진행하며 공개 반영은 사용자 push와 새 배포 이후 확인한다. 사용자 원리 이해 확인은 아직 남아 있다.

## 개별 sweep의 실제 Viewer 적용 (2026-10-05)

- 사용자에게 앞선 비교/변환과 화면 연결의 차이를 설명한 뒤 이번 실제 연결 승인을 받았다. 기존 keyframe 출력과 원본을 보존하며 별도 sweep 출력에 변환하고 Git에서 제외된 로컬 데이터 루트를 전환했다. 개발 3000·production 3100 manifest가 실제 LiDAR 382개·Camera 224개를 응답한다. 공개 Blob/배포 설정은 바꾸지 않았다.
- usePlayback에 stepMs를 전달하며 실제 데이터 연결 시 50ms, 가상/fallback은 100ms를 쓴다. 실제 경과 시간·끝 제한·정지/seek·모드 cleanup을 유지한다. 타임라인 step도 전달하고 19185ms처럼 배수가 아닌 종료 시각을 마지막 입력 위치에서 선택한다.
- 실제 production에서 interval/데이터 교체 주입 없이 10초 × 3회 검사했다. LiDAR 표시 200/200/199개, Camera 각 117개(초기 포함), LiDAR 표시 간격 평균 50.38ms·P95 54.60ms, FPS 평균 74.9·P95 75·최저 72, Long Tasks 0이었다. 빈 사진/점군·표시 역행·사진 DOM 교체 0, 308px 유지. [원본](./benchmarks/sweep-playback-2026-10-05.json)
- 실제 50ms interval/seek와 가상 100ms, 정지 유지·첫 LiDAR 이전 빈 상태·마지막 timestamp 도달·끝에서 play 재시작·모드 전환의 interval 제거/0초 초기화를 확인했다. 모든 표시 LiDAR timestamp가 원본 목록에 있음을 검증했다. 일부 관측의 건너뜀을 없는 중간 Frame 생성으로 채우지 않는다.
- 추가 sweep 회귀 634개 rAF에서 빈 사진/점군·사진 역행·활성 src 교체·DOM 교체 0. 320/390/768/1024/1440/2236px의 정상/로딩/빈 상태 높이 유지·가로 넘침 없음, JPEG 650ms 지연/늦은 완료·LiDAR 유지/실패/retry·소스 전환 통과. build·실제 manifest 파일 검사·3910개 Frame 선택·Camera 추종 단위 검증도 통과했다.
- playback-controls.tsx의 원래 form/autocomplete 변경은 그대로 보존하고 새 step/끝 seek 부분만 커밋한다. 원본 데이터와 로컬 환경변수는 Git에 넣지 않는다. README는 개별 sweep 변환/실행을 기본 재현 예시로 안내한다.

## P.S. 6: sweeps 비교와 포함 결정 (2026-10-05, 실제 적용 전 기록)

- 요청한 같은 scene-0061에서 기본 keyframe, LiDAR·CAM_FRONT 개별 sweep, 현재와 과거 4개 LiDAR 누적을 변환했다. 각각 자신의 calibration/ego pose를 적용해 첫 LiDAR ego 기준으로 옮기며 미래/scene 이전 sweep을 제외한다. 같은 원본 keyframe의 좌표 바이트가 개별 변환과 기존 HTTP 데이터 모두에서 같았다.
- 변환기 기본 동작·v3 계약은 유지하며 `--include-sweeps`, `--lidar-sweeps`를 추가했다. 새 sweep 산출물의 `conversion.json`은 객체 이동 보정/포인트별 시각 저장이 없음을 기록한다. 기존 출력은 덮어쓰지 않는다. 실험 데이터 약 1GB는 node_modules/.cache에만 두며 Git에 넣지 않는다.
- LiDAR는 39→382개, Camera는 39→224개다. LiDAR 평균 간격 504→50ms, 공통 38개 시점의 고정 ROI 밀도는 개별 12.77→누적 63.87점/m²다. 0.25m voxel 점유는 7585→16213으로 늘어 5배 점 수를 5배 공간 정보로 해석하지 않는다.
- 15개 browser trial·5657개 rAF 관찰에서 빈 사진/점군·시각 역행·이미지 DOM 교체 0, 패널 308px 유지, FPS 표본 전부 75, Long Tasks 0이었다. 100ms에서 개별 sweep 약 50장/5초, 비교용 50ms에서 약 100장/5초를 표시했다. 100ms에서도 prefetch가 약 99~100개를 읽어 5초 LiDAR 본문 약 41MB를 요청했다. 5개 누적은 약 208MB였다.
- 움직이는 box의 과거 점이 현재 box(+0.25m) 밖에 남는 proxy는 8741/43378점(20.15%), center trail P95 1.25m·최대 2.26m였다. 과거 box는 devkit 보간이므로 semantic ghost 정답이 아니다. [측정 원본·그림·검증·한계](./PERFORMANCE.md#sweeps-비교와-포함-결정-ps-6)
- 개별 sweep 변환을 분석용 명시적 옵션으로 채택한다. 누적 5개를 기본값으로 채택하지 않으며 공개 Viewer/환경변수/재생 코드를 바꾸지 않았다. 50ms interval은 격리 브라우저 주입만 실행했다. 기존 playback-controls.tsx의 미커밋 변경도 보존한다.

## 다른 컴퓨터에서 이어서 시작하기

1. GitHub Desktop에서 `main`의 원격 변경을 먼저 확인하고 pull한다.
2. `pnpm validate:manifest`와 `pnpm build`로 현재 기준선을 확인한다.
3. 현재 개별 sweep 출력의 `scene-0061` 디렉터리 전체를 개인 저장장치로 다른 컴퓨터에 복사하면 원본 다운로드/변환을 반복할 필요가 없다. manifest의 LiDAR 382개·Camera 224개를 확인한다. 기존 keyframe 출력(각 39개)을 복사하면 중간 관측이 빠진다. 로더는 schemaVersion 3만 허용하며 이전 v2 버전 숫자만 바꾸면 안 된다.
4. 산출물을 복사하지 않을 때만 nuScenes mini 원본과 [DATA_FORMAT.md](./DATA_FORMAT.md)의 `--include-sweeps` 명령으로 새 출력 루트에 변환한다. 기존 원본을 다시 다운로드할 필요는 없다. `.venv`는 Git에 없으므로 필요하면 새로 만들고 의존성을 설치한다.
5. Python 변환기는 브라우저 런타임이나 API 요청마다 실행하지 않는다. 개발 시 원본 로그를 한 번 전처리해 `manifest.json`, `camera/*`, `lidar/*.bin`을 만드는 축소된 ingestion pipeline이다.
6. 로컬에서는 산출물 scene 디렉터리를 `.env.local`의 `DRIVESCOPE_DATA_ROOT`로 지정한다. 절대 경로는 Git과 브라우저 bundle에 포함되지 않는다.
7. 브라우저 실제 로더는 작은 manifest를 먼저 읽고 현재 Frame과 주변 Frame만 비동기로 가져와 기존 Promise 공유·prefetch·최대 5개 LRU 캐시 뒤에 연결한다. 모든 바이너리를 처음부터 JS bundle이나 메모리에 넣지 않는다.
8. 현재 Route Handler는 로컬 개발용이다. 배포에서는 로컬 C 드라이브를 읽을 수 없으므로 같은 scene 디렉터리를 정적 파일 서버·CDN·오브젝트 스토리지에 올리고 로더의 기준 URL을 바꿔야 한다.
9. 실제 센서 연결·오류 처리·Viewer 디자인·README 재현과 아키텍처를 정리했다. 공개 실제 연결과 데모 선택 UI 반영·전환도 검증했다. DEMO_SCRIPT의 촬영 순서·대본·코드 연결을 따라 1분 영상으로 기술 선택과 문제 해결 흐름을 보여준다.

### P.S. 5: 실제 탐색 비용·cursor/이진 탐색 (2026-10-05)

- `71e72cd` 뒤 구현 전에 실제 scene-0061의 세 목록 각 39개로 기존 TS 선형 선택 비용을 기록했다. Node CPU 평균 순차/seek 약 0.123µs였으며 큰 FPS 병목으로 해석하지 않았다. 전후 timestamp 해시·193개 순차/seek 입력과 checksum을 확인하고 `docs/benchmarks/frame-selection-before-2026-10-05.json`, `frame-selection-after-2026-10-05.json`에 공유했다.
- `findLatestFrameAtOrBefore`는 이진 탐색, `frame-selector.ts`는 목록별 정렬 timestamp snapshot·cursor·같은 시각 결과 재사용·역행/seek 이진 탐색을 담당한다. `useTimestampedFrame`으로 실제 3종·가상 활성 센서들을 연결하고, 소스 목록 참조 변경은 초기화한다. mock exact 로딩·prefetch 인덱스도 선형 조회를 제거하고 GPU 용량 계산은 소스 memo로 옮겼다.
- 같은 after 프로세스의 선형 기준/selector 순차 평균 0.124/0.016µs, 임의 seek 0.126/0.119µs다. selector seek는 snapshot·상태 관리·Frame 반환을 포함해 순수 이진 helper(0.074µs)와 구분한다. 다섯 큰 묶음 평균이며 브라우저 개별 지연·FPS 향상 수치로 표현하지 않는다. 최초 snapshot 구성은 측정 구간 밖이다.
- `verify:frame-selection`: 3910개 시각에서 선형 기준과 같은 참조, 경계·중복 첫 항목·NaN/무한·순차/반복/역행·가상 5종·소스 초기화·mock exact/복사·합성 100,000개 탐색 상한 통과. `benchmark:frame-selection`, build·TypeScript, `verify:lidar-worker`, `verify:camera-follow`, `verify:lidar-timings` 통과.
- 최종 production 표시 회귀는 실제 재생 635개 중 빈 Camera·사진 역행·빈 LiDAR·활성 src 변경·DOM 교체 0, panel 308px 유지, 여섯 너비·지연/실패/retry·늦은 완료·모드 전환 통과. 첫 회귀의 오류 상태 직후 GPU count 캡처는 다음 rAF 전의 draw를 읽어 실패했으므로 GPU의 빈 draw까지 기다리도록 관찰기를 고친 뒤 재검증했다. 제품 오류 경로는 바꾸지 않았다. Camera 행렬 표본 632개 최대 이동 0.5088m 유지·정지/seek/가상 시점 검사와 홈 8개 기능/네 너비/SPA 검사도 통과했다.
- 기존 `playback-controls.tsx` diff는 보존·commit 제외한다. 사용자 2~5 연속 승인 범위는 여기까지 완료하며 sweeps·scene 추가·센서 보간으로 이어가지 않는다. push는 사용자가 수행하고 사용자 원리 이해 확인은 아직 남아 있다.
- 문서 내부 링크/fence·`git diff --check`, README 링크 42개와 실제 자산 39/39/39 검증도 통과했다. README의 실제 manifest 검사는 sandbox 읽기 제한 뒤 읽기 권한으로 재실행했다. 같은 구현의 검사 성공 기록이며 데이터 경로나 환경 파일은 바꾸지 않았다.

### P.S. 4: main/Worker 교대 비교·유지 결정 (2026-10-05)

- `benchmark:lidar-parsers`를 추가해 같은 production build에서 main→worker, worker→main, main→worker로 교대 실행했다. 1~19초 홀수 초 열 번 seek·주변 prefetch·hit·준비 2.2초 뒤 10초 재생이며 앞의 다섯 seek 기준선과 향상률을 계산하지 않는다. 다른 기능 검증 Chrome을 닫고 측정했다.
- 각 current 30개 전체 평균/P95 main 9.23/13.00ms, Worker 10.49/25.10ms; 첫 current 이후 좌표 준비 27개 평균 main 0.01ms, Worker 왕복 0.57ms였다. 최초 Worker 준비는 16.10~28.90ms, Worker 내부 compute는 clock 해상도 근처였다. HTTP/prefetch 변동은 파싱 개선으로 해석하지 않았다.
- 각 FPS 30개 모두 75, seek/재생 Long Tasks 각각 0개, 재생 rAF P95 모두 13.50ms였다. 타이머 지연 P95 main 4.90ms·Worker 5.00ms. current 종류·목표 포인트 수·prefetch 뒤 현재 값 유지·hit 3/3회와 runtime exception 0개를 확인했다. `docs/benchmarks/lidar-parser-comparison-2026-10-05.json`에 원본을 공유한다.
- 기본 main을 유지하고 Worker는 학습·비교용 opt-in만 유지한다. 현재 전처리 xyz의 view 생성은 옮길 CPU 부하가 작고 Worker로 FPS/정지 감소를 확인하지 못했다. 더 무거운 CPU 준비가 추가되면 재측정한다. `pnpm.cmd benchmark:lidar-parsers`, JS 구문·문서 링크·공백 검사 통과. 제품 변경이 없어 3번 최종 build를 그대로 사용했다.

### P.S. 3: transferable Worker 구현·검증 (2026-10-05)

- 원래 endian 해석을 `prepare-lidar-positions.ts`로 분리해 main/Worker가 공유한다. HTTP·본문 읽기는 같은 로더, Worker는 좌표 준비만 담당하며 DOM·Three.js·GPU를 다루지 않는다. 기본 `/viewer`는 main이며 학습/측정은 `?lidarParser=worker`다. Hook effect에서만 선택하고 제품 선택 UI는 추가하지 않았다.
- 첫 parse에 한 Worker를 만들고 동시 요청은 ID로 구분한다. 입력/출력 ArrayBuffer를 transfer하고 돌아온 Float32Array를 캐시에 저장한다. Hook cleanup은 HTTP abort와 parser dispose, 오류·messageerror·20초 timeout은 pending reject·timer 해제·terminate, 다음 retry는 새 Worker를 생성한다. 종료된 Worker의 늦은 오류도 새 세션을 종료하지 못한다.
- `pnpm.cmd build`, `verify:lidar-timings`, `validate:manifest`, `verify:lidar-worker` 통과. client 검사에서 역순 동시 응답·입력 detach·종료/오류/timeout·재생성·timer 정리를 확인했다. 실제 Worker 본문의 Node 실행은 양방향 buffer detach·좌표 보존·크기 오류, production Chrome은 18개 반환 전체 byte 일치·기본 미생성·한 세션 한 Worker·모드 전환·재진입·늦은 결과 차단을 확인했다. runtime exception 0개다.
- 최종 production의 기존 표시 회귀에서도 재생 634개 표본의 빈 카메라·사진 역행·빈 LiDAR·활성 src 변경·DOM 교체 0, panel 높이 308px 고정이었다. 여섯 너비·지연/실패/retry·늦은 완료·모드 전환을 통과했다. 기록 경과 시간 `preparePositionsMs`와 내부 계산 `workerComputeMs`를 중복 합산하지 않는다. Worker 성능 이득은 아직 주장하지 않는다.
- `check-architecture.mjs` 내부 링크·코드 fence와 `git diff --check` 통과. 기존 `playback-controls.tsx`는 변경·commit에 포함하지 않았다.

### P.S. 2: 평균·P95·메인 스레드 기록 (2026-10-05)

- `main` 시작 HEAD `677fad3`, 원격 읽기 전용 조회 `34f2d16`을 확인했다. 기존 미커밋 `playback-controls.tsx`는 보존하고 이번 commit에서 제외한다. 사용자가 2~5번의 연속 구현·검증을 승인했으며 단계별 원리 이해를 대신 확인한 것으로 기록하지 않는다.
- production 3100·scene-0061·1440×1400·HTTP 캐시 비활성·LRU 5·각 3회·같은 다섯 seek/10초 재생으로 측정했다. 현재 15개 평균/P95 15.65/37.30ms, prefetch 30개 12.42/23.40ms, 실제 FPS 30개 모두 75였다. 실제 seek/재생 Long Tasks 0개, 재생 타이머 지연 P95 5.20ms·rAF 간격 P95 13.50ms다. 결과는 `docs/benchmarks/main-thread-performance-2026-10-05.json`에 공유한다.
- `benchmark:viewer`에 평균·nearest-rank P95와 CDP 주입 관찰기를 추가했다. 제품 코드·렌더 루프는 바꾸지 않았다. 요청별 구간과 지연을 혼동하지 않고 두 관찰 구간을 구분했다. 의도적 90ms 타이머 Long Task 양성 대조는 실제 통계에서 제외한다. 첫 DevTools evaluate 대조는 관찰되지 않아 브라우저 타이머로 고친 뒤 전체 측정을 완료했다.
- `pnpm.cmd benchmark:viewer` 성공, 실제/가상 cache hit 각 3회와 런타임 예외 0개. 통계의 고정/100개/빈 표본·50ms 초과분 계산 검사, 새 JS 구문 검사, 문서 링크 검사와 `git diff --check` 통과. build는 제품 코드 변경이 없는 이번 단계에서 반복하지 않았다.

### Viewer: 실제 재생 중 3D 시점 추종 (2026-10-05)

- 사용자가 다음 작업과 이어서 진행을 요청해 앞서 추천한 3D 시점 개선 범위로 진행했다. main은 `34f2d16`이며 최종 원격 읽기 전용 조회에서도 같은 commit을 확인했다. 초기 원격 조회는 자동 승인 검토의 사용량 한도로 실행되지 않았지만 이후 권한 실행·검증·원격 조회가 정상 동작했다. 사용자 push로 이전 두 commit이 원격에 반영된 상태다.
- 기준 문서와 설치된 Next.js use-client·Server/Client 가이드를 확인했다. 실제 ego 39개는 400~600ms 간격, 인접 위치 변화는 최대 약 4.8m다. 기존 Camera effect의 즉시 위치 변경이 keyframe 사이의 시점 점프를 만들었다. 실제 pose·차량 박스·점군·전방 사진의 보간으로 범위를 넓히지 않았다.
- `use-three-viewer.ts`에 Camera 목표 위치·주시점·현재 주시점의 Vector3 세 개와 추종 여부를 런타임 참조로 둔다. `viewer-canvas.tsx`는 기존 isPlaying을 전달하고 effect는 기록 pose로 목표만 갱신한다. rAF는 재사용 Vector3와 `damp-follow-camera.ts`의 시간 상수 0.12초 추종으로 Camera를 움직인다. 최초 표시·정지·seek는 즉시 맞추고 가상/ego 없음은 기존 고정 시점이며 cleanup에서 참조를 끊는다. 새 GPU 리소스·매 프레임 React state는 만들지 않는다.
- 실제 production의 같은 약 8.5초·1초 시작 구간에서 POINTS의 modelViewMatrix로 시점을 읽었다. 변경 전 움직이는 렌더는 17/634, 변경 후 630/634이며 한 렌더 간 최대 위치 변화는 4.8156m→0.5088m다. 셰이더 프로그램별 uniform 캐시를 구분하지 않은 초기 진단은 다른 Mesh 행렬이 섞여 실패했으므로 보정 후 표본만 사용했다. 이는 시점 이동 관찰이며 FPS 향상률·모든 기기 보장은 아니다.
- 변경 전 production 서버는 sandbox 파일 읽기 제한이 있어 검증 브라우저에서만 기존 개발 API의 같은 자산 응답으로 전달했다. 변경 후는 읽기 권한으로 실행한 production의 실제 API를 직접 사용했다. 환경 파일·센서 파일은 바꾸지 않았다. 기존 서버가 종료된 뒤 개발 3000·production 3100을 다시 실행했으며 최종 확인용으로 유지한다.
- Chrome에서 정지 후 위치·방향, 12.4→5→19초 seek 후 위치를 기록 pose 목표와 비교했다. 정지 상태 위치 유지·가상 고정 Camera·실제 재진입 초기화를 통과했고 JS runtime exception은 0이었다. 최종 screenshot도 확인했다. 전후 진단은 `DRIVESCOPE_CAMERA_PHASE=before` 또는 `after`를 설정한 뒤 `node node_modules/.cache/drivescope-browser-check/check-camera-follow.mjs`이며 진단기·행렬 표본 JSON·이미지는 Git 제외 캐시에 둔다.
- `pnpm.cmd build`, `pnpm.cmd verify:camera-follow`, `pnpm.cmd verify:lidar-timings` 통과. 새 CPU 검증은 실제 TS 함수·Three.js Camera로 첫 렌더 점진 이동·시간 0/음수·60/75Hz/불규칙 간격의 결과 일치·목표 수렴·역행 없음을 검사한다. production `check-frame-stability.mjs` 회귀에서도 표본 634개 중 빈 카메라·사진 역행·빈 LiDAR·활성 src 변경·DOM 교체가 모두 0, 1440px 패널 높이 308px 유지였다. 여섯 너비·지연·오류·retry·늦은 완료·모드 전환도 통과했다.
- 기존 미커밋 `playback-controls.tsx`는 Firefox 새로고침 때 동적 disabled 상태 복원을 끄려는 변경이다. Firefox 157의 개발·production 각각 3회 새로고침에서 hydration 경고가 0이었다. 해당 diff는 수정·이번 3D commit에 포함하지 않는다. Camera smoothing과 Firefox 복원 방지는 다른 목적이다.
- 재생 중 3D 시점에는 표시용 추종 지연이 있고, 센서·ego pose·차량 박스·JPEG timestamp와 약 0.5초 사진 간격은 그대로다. 사용자 이해 확인·push·공개 반영은 남아 있다. 승인된 단계는 main에 commit까지만 한다.

### Viewer: Frame 동기화 높이 고정과 깜빡임 점검 (2026-10-04)

- 사용자가 동기화 패널 수정과 카메라 2슬롯·LiDAR의 전체 깜빡임 점검을 승인했다. 시작 시 main은 `a51b528`, 원격 main은 `bba2d88`이며 GitHub Desktop 내장 Git으로 원격을 읽기 전용 조회했다. 기존 `playback-controls.tsx`의 미커밋 변경은 수정·이번 commit에 포함하지 않는다. 기준 문서와 설치된 Next.js CSS Modules·use-client 가이드를 확인했다.
- 변경 전 로컬 개발 Viewer에서 1초부터 약 8.5초 동안 rAF 표본 631개를 확인했다. LiDAR POINTS draw가 없는 표본은 19개였고 동기화 패널 높이는 290~308px였다. 목표 timestamp가 바뀌면 Hook이 잠깐 null을 반환하고 Three.js가 drawRange를 0으로 설정하는 경로를 확인했다. 캐시 hit 전환에도 이 틈이 생겼다.
- `viewer-canvas.module.css`에서 `dd`의 두 줄 최소 높이 2.125rem·시간 줄의 nowrap·오차 flex 크기를 고정했다. `use-lidar-frame-cache.ts`는 같은 소스의 마지막 Frame을 목표 변경 직후와 miss 로딩 동안 유지하고 성공 뒤 교체한다. 첫 Frame 이전·소스 변경·현재 요청 실패에는 비우며 기존 늦은 완료 guard를 유지한다. 시간·포인트 수는 실제 유지 중인 Frame, 상태·로딩 측정은 목표 요청을 따른다.
- production Chrome의 같은 재생 구간에서 rAF 표본 629개 중 LiDAR 빈 렌더·빈 활성 카메라·사진 timestamp 역행·활성 img의 src 변경·img DOM 교체가 모두 0이었다. 패널 높이는 308px로 유지됐다. 카메라 슬롯은 촬영 시각이 증가하면서 번갈아 표시됐다. 두 슬롯이 과거 사진을 다시 표시하는 문제는 이 표본에서 재현되지 않았다. 실제 모든 기기·GPU의 무깜빡임을 보장하는 결과로 확대하지 않는다.
- 2236·1440·1024·768·390·320px의 정상·뒤로 seek 중 사진 유지·0초 빈 상태에서 패널 높이와 각 행 높이가 유지됐고 시간 숫자 잘림·페이지 가로 overflow가 없었다. 가상 모드도 1440·390·320px, 0·10·11·12.4초에서 객체 요약 변경에 따른 패널 높이를 확인했다. 320px 최종 스크린샷을 확인했다. 화면 너비별 설명 줄바꿈에 따른 서로 다른 패널 높이는 허용한다.
- JPEG 650ms 지연에서 이전 사진 유지·새 seek 뒤 늦은 완료 차단을 확인했다. LiDAR 650ms 지연에서는 이전 34,720포인트·원래 촬영 시각과 loading 상태가 유지됐다. 실패 시 점군 숨김·retry 복구·0초 빈 상태·늦은 LiDAR 완료 후 새 seek/가상 전환 보호·실제 재연결을 통과했다. runtime exception은 0개였다. 지연·실패는 검증 브라우저에만 주입했다.
- 검증: `pnpm.cmd build`, `pnpm.cmd verify:lidar-timings` 4개 검사, production `check-frame-stability.mjs`, 기존 `check-lidar-timings.mjs` 6개 묶음 통과. 프레임 진단 명령은 `DRIVESCOPE_STABILITY_URL=http://localhost:3100`, `DRIVESCOPE_STABILITY_PHASE=after`를 설정한 뒤 `node node_modules/.cache/drivescope-browser-check/check-frame-stability.mjs`다. 진단기·before/after JSON·스크린샷은 Git 제외 캐시에 보관한다. 초기 sandbox production 서버의 파일 읽기가 제한돼 서버를 종료하고 읽기 권한으로 다시 실행한 뒤 최종 검증했다. 개인 환경 파일은 변경하지 않았다.
- 현재 manifest의 Camera는 39장·19.185초, 첫 시각은 0·500·1050·1550ms다. 이 사진 간격과 ego keyframe마다 즉시 움직이는 3D 시점은 여전히 남는다. 카메라 prefetch·중간 sweeps·pose 보간·smoothing은 이번에 구현하지 않았다. 로더 시간 계측·기존 성능 기준선도 변경하지 않았다. 사용자 이해 확인과 push·공개 반영 확인은 남아 있다.

### 배포 후 개선 1: 실제 LiDAR 로딩 구간 분리 (2026-10-04)

- 사용자가 추천 순서의 1번인 로더 구간 측정부터 진행하도록 승인했다. 시작 시 worktree는 깨끗하고 main과 원격 main은 `bba2d88`로 같았다. 기준 문서와 설치된 Next.js Server/Client 가이드를 확인했다. Worker·P95·이진 탐색·추가 scene·카메라 구현으로 넘어가지 않았다.
- `load-drivescope-data-source.ts`에서 fetch 전·Response 수신·arrayBuffer 완료·크기 검사/좌표 해석 완료의 네 시각을 기록한다. 공통 `lidar-frame-source.ts`에 `{ frame, timings }` 계약과 요청별 측정 타입을 정의했다. 가상/연결 중 소스도 반환 계약을 맞추고 가상 HTTP 구간은 null로 둔다. 기존 전체 Promise 시간의 구간은 유지한다.
- `use-lidar-frame-cache.ts`는 실제 새 로딩을 만들 때 current/prefetch와 최초 시작 시각을 기록한다. 진행 중 Promise를 공유할 때 해당 기록도 그대로 반환한다. 센서 Frame만 LRU에 저장하고 현재 성공 측정 하나·마지막 완료 주변 묶음 최대 두 개만 표시 state에 둔다. hit·loading·failure·retry에서 과거 현재 측정을 지우며 prefetch와 늦은 완료가 현재 결과를 덮어쓰지 않도록 기존 guard를 유지한다.
- `lidar-load-details.tsx`는 실제 모드에서만 기본 접힌 세부 시간을 제공한다. 캐시 hit의 생략, 진행 중 prefetch 공유, 각 구간의 범위를 표시한다. `viewer-canvas.tsx`는 결과 전달·표시 조합만 추가했다. Three.js 루프·GPU Buffer·카메라 디코딩 코드는 수정하지 않았다. `benchmark-viewer.mjs`는 raw 측정을 읽고 최초 current 15개·prefetch 30개를 따로 집계한다.
- `pnpm.cmd build`의 compile·TypeScript·정적 페이지 생성, `pnpm.cmd validate:manifest`를 통과했다. 새 `pnpm.cmd verify:lidar-timings`는 가짜 clock·fetch로 구간 분리·좌표 보존, 미존재 Frame, HTTP 404, 잘린 바이너리의 4개 검사를 통과했다. 실제 TS를 메모리에서 실행하며 개인 데이터·네트워크를 사용하지 않는다.
- 격리 Chrome 기능 검사 `check-lidar-timings.mjs`의 6개 묶음·예외 0개를 확인했다. prefetch 완료 후 현재 값 유지, 현재/prefetch 분리, 캐시 hit에서 측정 제거, 진행 중 prefetch를 seek로 공유할 때 HTTP 한 번·종류 유지, HTTP 실패·retry의 새 값, 모드 전환 후 늦은 완료 차단을 검증했다. 인접 Frame 왕복으로 hit를 확인하며 1440/390/320px의 펼친 패널에 페이지 overflow가 없었다. 스크린샷을 확인했고 실제 모바일 기기 검증으로 확대하지 않는다.
- 기능 검증과 겹친 초기 벤치마크는 공유 수치로 쓰지 않고, 기능 Chrome 종료 뒤 `DRIVESCOPE_BENCHMARK_URL=http://localhost:3100 pnpm.cmd benchmark:viewer`를 단독 재실행했다. 각 모드 3회, 실제 current 15개·prefetch 30개, cache hit 각 3/3, FPS 각 30개 75, 예외 0개를 확인했다. 실제 current의 헤더/본문/좌표/전체 중앙값은 11.20/2.50/0.00/15.00ms, prefetch는 11.75/1.70/0.00/14.00ms다. 각 중앙값은 더하지 않는다.
- PERFORMANCE에 구간 정의·새 표본·범위·재실행을 기록하고 원본 JSON을 `docs/benchmarks/lidar-load-timings-2026-10-04.json`에 보관했다. 기존 13.9ms와 홈페이지 기준선은 덮어쓰지 않았다. 브라우저 대기와 서버 파일 읽기·메인 스레드 정지·GPU 시간을 혼동하지 않는다. 표본의 0.00ms는 clock 해상도와 view 방식에 따른 관찰이며 Worker 효과를 결론내리지 않는다.
- 기준 문서·README·학습 노트를 갱신했다. 문서 검사에서 8개 문서·내부 링크 122개·앵커 10개·Mermaid 2개·코드 블록 짝과 `git diff --check`를 통과했다. 검증 Chrome은 종료하고 3100 production 서버는 로컬 Viewer 확인용으로 유지한다. 승인된 단계는 main에 commit까지만 하며 push·공개 반영은 사용자에게 맡긴다. 개인 환경·실제 자산·영상·Vercel 설정은 변경하지 않았다. 현재 코드 설명 뒤 사용자 이해 확인은 남아 있다.

### Phase 7: 홈과 영상 자막 가독성 개선 (2026-10-04)

- 사용자가 밝은 홈으로 수정하고 영상 자막을 크게·굵게·위로 옮기도록 승인했다. 중단 뒤 이어서 요청했으므로 같은 범위를 마무리한다. 작업 시작 시 main과 원격 main은 `0d9fac9`로 같고 worktree는 깨끗했다. 작업 기준 문서와 설치된 Next.js Server/Client·영상·Image 가이드를 확인했다.
- `home.module.css`의 홈 색상 변수를 밝은 종이색·진한 본문·파란 링크로 바꾸고 글자 크기·간격을 조정했다. 반복되는 카드·장식 색상을 줄이고 최적화 설명은 세로 행의 문제·해결·코드로 배치했다. 소개 제목·섹션 제목을 구체적인 한국어로 정리하고 영상은 전체 폭으로 표시한다. Viewer의 처리·렌더 루프와 성능 기준선은 수정하지 않았다.
- 홈이 있을 때만 `html:has(.home)`으로 루트 light 설정을 적용한다. Chrome에서 홈→Viewer→홈 전환 시 Viewer의 dark 설정이 유지됨을 확인했다. 소개 Next Image 포스터는 정적 import의 해시를 사용한다. 처음 시도한 쿼리 포함 Image 문자열은 설치된 Next.js의 localPatterns 제한으로 build가 실패해 가이드를 읽고 정적 import로 고쳤다. 네이티브 MP4·포스터·다운로드는 `?v=2`를 사용한다.
- 자막 없는 기존 촬영 원본에서 MP4를 다시 출력했다. ASS Caption은 맑은 고딕 52·bold·하단 여백 140이며 기본 화면은 1440×810으로 축소해 아래 270px을 확보했다. 센서 확대 화면도 자막 영역을 피하도록 조정했다. SRT 13개의 내용·시각은 유지하고 `public/demo/drivescope-demo.ko.ass`를 스타일 원본으로 추가했다. 최종 MP4는 60.000초·H.264·yuv420p·1920×1080·30fps·1,800프레임·3,064,913바이트이고 포스터는 960×540·46,148바이트다.
- 영상 검증 `node node_modules/.cache/drivescope-browser-check/verify-demo-video.mjs`에서 전체 1,800프레임 디코딩·Chrome 시작 재생·14/30/35/40/51/58초 탐색·끝까지 재생을 통과했다. video error와 runtime exception은 0개다. 추출 화면에서 큰 굵은 자막·촬영 타임라인과의 거리·센서 정보·충돌 전후·마지막 링크를 확인했다.
- 홈 검증 `node node_modules/.cache/drivescope-browser-check/check-portfolio.mjs`에서 8개 묶음·runtime exception 0개를 확인했다. 초기 홈 센서/MP4 요청과 Canvas는 0개, 앵커·원본 링크·Frame 방향키·코드 Enter 펼치기·13.9ms 측정 범위·영상 재생/seek·Viewer 왕복을 통과했다. 320/390/768/1024px에서 페이지 가로 overflow가 없었다. 실제 모바일 기기의 결과로 확대하지 않는다.
- 네이티브 버튼이 축소된 자막을 가리는 모바일 문제를 확인해 `aspect-ratio: 5 / 4`와 `object-fit: contain`으로 여백을 만들었다. 320px의 추가 여유를 위해 마지막에 `min-height: 260px`을 보정했다. 이 보정 뒤 `pnpm.cmd build`의 compile·TypeScript·정적 페이지 생성과 Chrome 8개 검사 묶음을 다시 통과했다. 최종 320px·데스크톱 스크린샷에서 자막과 컨트롤 간격, 밝은 홈을 확인했다.
- 이전 3100 검증 서버 종료 뒤 3000 포트 상태 확인은 자동 승인 검토의 사용량 한도로 실행되지 않았다. 이어서 별도의 3100 production 서버 실행과 최종 브라우저 검증은 승인되어 완료했다. 격리 Chrome은 종료했고 3100 서버는 사용자가 로컬 홈을 확인하도록 유지한다. 개인 환경 파일·실제 자산 업로드·Vercel 계정 설정·push는 이번 범위에 포함하지 않았다.
- README·ARCHITECTURE·DEMO_SCRIPT·ROADMAP·학습 노트를 갱신했다. 문서 검사 `node node_modules/.cache/drivescope-browser-check/check-architecture.mjs`에서 문서 8개·내부 링크 116개·앵커 10개·Mermaid 2개·코드 블록 짝과 `git diff --check`를 통과했다. 승인된 변경은 main에 commit까지만 하며 공개 홈·새 영상 반영은 사용자 push와 Vercel build 뒤 확인한다.

### Phase 7: 데이터 처리·성능 측정 포트폴리오 홈 (2026-10-04)

- 사용자가 프로젝트 구조·최적화·영상으로 역량을 설명하는 페이지 제작을 승인했고, 추가 질문에서 데이터 처리·성능 측정을 선택했다. 중단 뒤 이어서 진행하도록 요청했으므로 같은 승인 범위를 완료했다. 별도 기능·scene 목록·다중 카메라·업로드·Vercel 계정 설정은 추가하지 않았다.
- 시작 시 main·원격 main이 영상 commit `1ba6475`로 같고 worktree는 깨끗했다. GitHub Desktop 내장 Git으로 원격을 확인하고 fetch해 origin/main과 일치시켰다. 작업 기준 문서와 설치된 Next.js Server/Client·use-client·Image·video·metadata·icon 가이드를 확인했다.
- `app/page.tsx`를 포트폴리오 섹션 조합으로 바꾸고 `app/_components`에 소개·구조·최적화·측정·영상 표시를 나눴다. 홈과 `/viewer`를 연결하며 title·description·Open Graph 포스터와 SVG 아이콘을 추가했다. `home.module.css`는 섹션별 주석과 선언별 줄로 정리했다. Viewer 구현과 기존 영상 파일은 수정하지 않았다.
- 구조 설명에는 Python 전처리→v3 manifest/자산→브라우저 로더→CPU LRU/Promise→GPU Buffer를 표시한다. 오른손 좌표 `[-y,z,-x]`, 바이너리 크기·little-endian 계약을 실제 코드에 연결한다. 요청 공유·최대 5개 CPU 캐시, 기존 GPU Buffer 갱신, 두 img의 decode 완료 후 교체는 문제·선택·핵심 코드·원본 링크로 설명한다.
- 측정 표는 PERFORMANCE의 가상/실제 각 3회 로컬 기준선을 그대로 사용했다. 실제 cache miss 중앙값 13.9ms의 HTTP·서버 읽기·바이너리 준비 범위와 GPU/React/이미지 제외를 명시한다. 포인트 34,752개·cache hit 관찰·FPS 75를 최적화 전후 향상률로 바꾸지 않는다. Worker·P95·세부 시간 분리는 향후 계획으로 표시한다.
- 홈에서 새 Client Component는 `FrameSelectionDemo` 하나다. 작은 시간 state와 다섯 timestamp로 Viewer의 기존 선택 함수를 재사용한다. 영상은 네이티브 controls·playsInline·preload none이며 자동 재생하지 않는다. 별도 센서 요청·Three.js 런타임·렌더 루프를 홈에 만들지 않는다.
- 검증 명령: `pnpm.cmd build`, `pnpm.cmd start --port 3100`, `node node_modules/.cache/drivescope-browser-check/check-portfolio.mjs`. 최종 build의 compile·TypeScript·정적 페이지 생성과 Chrome 검사 8개 묶음을 통과했다. 초기 홈 센서/MP4 요청 0개·Canvas 0개, 메타데이터·아이콘 HTTP 200, 모든 섹션 앵커와 원본 파일 링크를 확인했다.
- 기본 12.4초→12.0초/-400ms와 방향키 6회 뒤 13.0초→13.0초/0ms, 입력과 함께 바뀌는 설명, Enter로 핵심 코드 펼치기를 확인했다. 영상은 60초 길이·재생·35초 seek·오류 없음과 네 구간 텍스트 설명을 검사했다. 실제 Viewer 연결→가상 선택→홈 복귀 후 Canvas 해제와 예시 초기화를 확인했다. 이번 검사는 기존 전체 센서 오류 복구 회귀 검사의 반복이 아니다.
- 1440px desktop과 320·390·768·1024px viewport에서 가로 페이지 overflow가 없었다. 코드 블록은 자체 가로 스크롤을 사용한다. desktop·mobile 스크린샷을 확인하고 320px의 포인트 범위 숫자가 중간에서 끊기지 않도록 수정했다. runtime exception은 0개였으며 실제 모바일 기기·장시간 성능 검증으로 확대하지 않는다. 검증 도구·보고서·프로필·스크린샷은 Git 제외 캐시에 보관한다.
- 문서·학습 노트를 갱신하고 문서 검사에서 8개 문서·내부 링크 111개·앵커 10개·Mermaid 2개·코드 블록 짝과 `git diff --check`를 통과했다. 검증용 3100 서버와 격리 Chrome을 종료했다. 마지막에 3000 포트의 개발 서버가 없음을 확인해 `pnpm.cmd dev --port 3000`으로 실행하고 홈 HTTP 200을 확인했다. 구현·검증·문서 갱신 후 main에 commit까지만 하며 공개 소개 페이지의 배포 완료는 사용자 push 뒤 별도 확인한다. 사용자가 새 페이지의 원리를 직접 설명한 것으로 기록하지 않는다.

### Phase 7: 1분 자막 영상 촬영·편집 (2026-10-04)

- 사용자가 다음 단계 진행을 승인하고 추가 질문에서 자막 영상을 선택했다. 실제 데이터 확장·scene 목록·다중 카메라는 의견 검토만 요청했으므로 해당 기능·변환·추가 업로드를 진행하지 않았다.
- 시작 시 main은 `44ea9f8`, 원격 main은 `0dae393`으로 문서 commit 2개가 앞섰고 worktree는 깨끗했다. 원격은 읽기 전용으로 확인했다. 앱 소스·환경변수·Vercel 설정은 변경하지 않았다.
- 격리된 Chrome에서 공개 Viewer만 연속 화면 캡처했다. 실제 1초 시작·8초 재생·12.4초 탐색, 가상 10→11초 객체 선택→12초 충돌→12.4초 급제동, 센서 시각·캐시·사진 교체를 촬영했다. 촬영 중 JS runtime exception은 0개였다.
- FFmpeg 실행 파일을 Git 제외 캐시에 내려받아 배포자 SHA256과 일치함을 확인했다. 15fps 캡처 900장을 60초 영상으로 편집하고 충돌 경로·동기화 패널·캐시·카메라를 확대했다. 한글 자막 13개는 하단 여백에 넣었고 공개 데모·GitHub 링크로 마무리했다.
- 최종 산출물은 `public/demo/drivescope-demo.mp4`·`drivescope-demo.ko.srt`·`drivescope-demo-poster.jpg`다. MP4는 H.264·yuv420p·1920×1080·30fps·1,800프레임·60.000초·3,900,283바이트다. README·DEMO_SCRIPT·BRIEF와 ROADMAP 영상 항목을 갱신했다. 임시 촬영·편집·검증 도구와 원본 영상은 추적하지 않는다.
- 검증: 임시 `record-demo.mjs`·`edit-demo.mjs`·`verify-demo-video.mjs`를 실행했다. 모든 프레임 디코딩, Chrome 재생·14/30/35/40/51/58초 탐색·끝까지 재생을 통과했다. video error·runtime exception은 0개다. 주요 프레임에서 자막·12초 빨간 구간과 12.4초 제거·12.0초/-400ms 센서 표시·cache hit·마지막 링크를 확인했다. 마지막 페이지 전환의 촬영 대기를 수정해 이전 화면이 남지 않게 했다.
- 설치된 Next.js public 폴더·영상 가이드를 확인했다. 기존 로컬 Next.js 서버에서 `/demo/drivescope-demo.mp4`의 HTTP 200·`video/mp4`를 확인했다. 영상의 공개 URL은 사용자 push와 새 Vercel build 뒤 확인하며 공개 배포까지 완료한 것으로 기록하지 않는다.
- SRT 자막 13개가 0~60초로 빈 구간 없이 이어짐을 확인했다. 로컬 MP4 부분 요청은 HTTP 206·1,024바이트·정확한 Content-Range를 반환했다. 문서 검사에서 8개 문서의 내부 링크 98개·앵커 10개·Mermaid 2개와 코드 블록 짝을 확인하고 `git diff --check`를 통과했다.
- 데이터 확장 의견은 ROADMAP에 후보로 남겼다. nuScenes의 약 20초 scene 단위와 mini 10개를 근거로 scene 3~5개·선택 목록부터 권장하고, 현재 CAM_FRONT 단일 계약을 바꿔야 하는 카메라 채널 선택은 그다음 후보로 정리했다. 이번 구현 범위에 포함하지 않았다.

### Phase 7: 1분 촬영 순서·설명 대본 준비 (2026-10-04)

- 사용자가 상태 의존에 따른 초기화를 설명하고 다음 진행을 승인했다. 모드 state가 key를 바꾸어 세션을 새로 만드는 흐름과 일반 state 재렌더링의 차이를 보충 설명했다. 이번 승인 범위는 앞서 제안한 60초 구성의 촬영 순서·설명 대본 문서화다.
- 시작 시 worktree는 깨끗하고 main은 `a1ff831`, 원격 main은 `0dae393`으로 이전 배포 검증 문서 commit 1개가 앞서 있었다. GitHub Desktop 내장 Git으로 원격을 읽기 전용 확인했다.
- DEMO_SCRIPT에 6개 영상 구간의 조작·내레이션, 실제 1초 시작과 12.4초 탐색, 가상 10→11→12→12.4초 비교·객체 클릭, Frame timestamp 설명과 12.5→12.4초 cache hit 장면을 정리했다. 조작 방법·16:9 구도·핵심 코드 링크·자막 수치의 측정 범위도 포함했다. 영상 시각과 Viewer 시각을 구분하고 실제 낭독 뒤 길이를 조정하도록 했다.
- 검증 명령 `node node_modules/.cache/drivescope-browser-check/rehearse-demo.mjs`로 공개 Viewer의 촬영 순서를 재현했다. 실제 1초 시작·재생·12.4초 34,752포인트, 가상 10초 센서 등장·11초 Raycaster 선택·90% 정보, 12초 빨간 선 렌더·12.4초 빨간 선 제거를 확인했다. 12.4초 Camera·LiDAR·Object Detection은 모두 12.0초·-400ms였고 선택 정보는 96%였다.
- 타임라인에 native 방향키를 4회 입력해 12.0→12.4초를 100ms 단위로 이동했다. 12.5→12.4초의 `hit · 재사용`·`캐시로 생략`도 확인했다. 기술 설명은 해당 코드와 대조했다. cache hit DOM 표시를 GPU 재사용 자체의 측정값으로 해석하지 않는다.
- 리허설에서 객체 선택 뒤 오른쪽 패널이 커지는 것을 확인해 스크롤 구도를 다시 맞추는 순서를 보완했다. Canvas·Camera·타임라인·동기화 패널이 1920×1080 viewport 안에 들어오는 것을 검사했고 12초·12.4초 스크린샷을 확인했다. 6개 검사 묶음 통과, JS runtime exception 0개. 검증 스크립트·프로필·보고서·스크린샷은 Git 제외 캐시에 보관한다.
- 문서 검증 `node node_modules/.cache/drivescope-browser-check/check-architecture.mjs`에서 새 대본을 포함한 문서 8개·내부 링크 91개·앵커 10개·Mermaid 2개·코드 블록 짝을 확인했다. 대본의 6개 영상 구간이 연속된 0~60초임을 검사했고 `git diff --check`도 통과했다.
- 이번 결과는 대본·조작 리허설이다. 실제 내레이션 낭독·60초 영상 파일·편집 결과는 아직 없으므로 Phase 7 항목 10은 미완료로 유지한다. 앱 코드·개인 환경·데이터·Vercel 설정은 변경하지 않았다. 문서 검증 후 main에 commit까지만 하고 push는 사용자가 진행한다.

### Phase 7: 데모 선택 UI 공개 반영 확인 (2026-10-04)

- 사용자가 다음 진행을 요청해 앞서 남긴 선택 UI 공개 반영을 먼저 점검했다. 시작 시 worktree는 깨끗하고 로컬 main은 `0dae393`이었다. 원격 main도 같은 commit임을 읽기 전용 확인했고 fetch 뒤 origin/main과 일치했다. 최초 HTTP 응답에는 selector가 없었으나 이후 요청과 canonical URL의 Chrome에서 새 UI를 확인했다. 정확한 계정 deployment commit 표시·빌드 로그는 조회하지 않았다.
- 검증 명령 `node node_modules/.cache/drivescope-browser-check/live-source-selector.mjs`로 격리된 Chrome에서 공개 Viewer 검사 10개 묶음을 통과했다. 공개 Blob manifest·센서 자산만 사용했고 로컬 API 요청은 0개였다. 개인 `.env.local`·토큰·로컬 센서 파일은 읽지 않았다. 검증 도구·보고서·스크린샷은 Git 제외 캐시에 보관한다.
- 실제 39개 센서 Frame·19.185초·12.4초 34,752포인트, 가상 15초·10초 등장·11초 Raycaster 객체 선택·12.4초 마커와 사진 timestamp를 확인했다. 재생 중 양방향 전환은 0초·정지·선택 해제로 시작했고 같은 모드 선택은 시간을 유지했다. 가상을 고를 때 새 manifest 요청은 없었다.
- 브라우저 요청만 보류·실패시켜 이전 manifest·JPEG 완료의 표시 차단과 실제 선택 유지·가상 fallback·수동 가상 전환·실제 retry 복구를 확인했다. 이전 WebGL draw는 멈추고 Buffer·Program 삭제를 관찰했으며 반복 전환 후 Canvas 1개·정지 상태 pending rAF 1개였다. 이전 context·CPU 메모리 전체의 장시간 회수까지 보장하는 결과는 아니다.
- radio 방향키와 focus 유지, 320×844·390×844 두 모드의 overflow 없음·44px 선택 영역, desktop·mobile 스크린샷을 확인했다. JS runtime exception은 0이었다. 실제 기기·장시간 성능·Preview는 이번 범위 밖이다.
- 문서 검증 `node node_modules/.cache/drivescope-browser-check/check-architecture.mjs`에서 문서 7개·내부 링크 78개·앵커 10개·Mermaid 2개·코드 블록 짝을 확인했고 `git diff --check`도 통과했다.
- 문서의 선택 UI 공개 반영 대기를 완료로 갱신했다. 앱 코드·Vercel 설정·데이터 자산은 변경하지 않아 앞서 통과한 build를 반복하지 않았다. 다음 1분 영상의 구성안을 설명하며 원리 이해·준비 단계 승인은 남긴다. main에 문서 commit까지만 하고 push는 사용자가 진행한다.

### Phase 7: 실제/가상 데모 선택 (2026-10-04)

- 사용자가 추천한 선택 UI를 먼저 구현하도록 승인했다. 시작 시 미커밋 변경이 없고 main은 `384ab22`, 원격 main은 `882845f`로 기존 문서 commit 1개가 앞서 있었다. GitHub Desktop 내장 Git으로 원격을 읽기 전용 확인했다. 설치된 Next.js `use-client` 가이드도 읽었다.
- `ViewerSourceSelector`를 fieldset·radio 표시 컴포넌트로 분리했다. 상단 `ViewerCanvas`는 기본 `actual` 선택을 보관하고, 기존 연결·시계·센서·패널 조합을 같은 파일의 `ViewerSession`에 둔다. `key={mode}`로 모드 변경 때 이전 Hook·Three.js cleanup 후 0초·정지·선택 해제·새 캐시·사진 슬롯으로 시작한다. 같은 모드를 고르면 기존 세션을 유지한다.
- `useDriveScopeDataSource(enabled)`는 항상 호출하되 enabled가 false면 effect의 요청을 생략한다. 가상 선택은 실제 manifest를 읽지 않는다. `isMockData`는 수동 가상 선택 또는 실제 연결 오류일 때 true다. 실제 실패 fallback에서는 상단 실제 선택과 오류·retry를 유지하며 가상을 직접 고르면 오류를 지운다.
- 검증 명령: `pnpm.cmd build`, `pnpm.cmd start --port 3100`, `node node_modules/.cache/drivescope-browser-check/source-selector.mjs`. build의 compile·TypeScript·정적 페이지 생성과 Chrome 검사 10개 묶음이 통과했다. 검증 도구·프로필·보고서·스크린샷은 Git 제외 캐시에 보관한다.
- 기본 실제 scene의 39개 센서 Frame·19.185초, 12.4초 JPEG·34,752포인트·ego 패널을 확인했다. 재생 중 양방향 전환은 0초·정지 상태로 돌아갔고 가상 선택에서 새 manifest 요청이 없었다. 같은 선택은 재생 시각을 유지했다. 가상 10초의 21포인트, 11초 인식·Raycaster 선택, 12.4초 마커·12초 사진과 전환 뒤 선택 ID 초기화도 확인했다.
- 검증 브라우저에서 manifest·JPEG를 보류한 뒤 가상으로 전환해 오래된 완료가 새 소스를 덮어쓰지 않음을 확인했다. manifest 503 주입 시 실제 선택·가상 fallback·오류를 유지했고 수동 가상 전환의 오류 제거·요청 생략과 실제 retry 복구가 통과했다. 원본 서버·파일은 변경하지 않았다.
- 실제→가상 전환에서 이전 WebGL context의 draw가 멈추고 Buffer 14개·Program 7개 삭제를 관찰했다. 반복 전환 후 Canvas는 1개이고 이전 context는 더 그리지 않았다. 정지 상태의 pending rAF는 1개였다. 이 관찰을 장시간 메모리 누수 부재나 모든 HTTP 요청 취소의 증명으로 확대하지 않는다.
- radio 방향키로 선택·focus 유지가 동작했다. 320×844·390×844의 두 모드 모두 가로 overflow가 없고 선택 label 높이는 44px였다. desktop·mobile 스크린샷을 확인했으며 JS runtime exception은 0이었다.
- 문서 검증 `node node_modules/.cache/drivescope-browser-check/check-architecture.mjs`에서 문서 7개·내부 링크 78개·앵커 10개·Mermaid 2개와 코드 블록 짝을 확인했다. `git diff --check`의 공백 오류도 없었다. 검증용 3100 production 서버는 종료했다.
- 변경 파일은 Viewer 조합·manifest Hook·동기화 패널·selector·CSS와 관련 문서다. 기존 개발 서버·개인 환경·업로드 파일·Vercel 설정·방화벽은 유지했다. 구현·검증·문서 갱신 후 main commit까지만 하며 사용자 push 뒤 새 UI의 공개 반영을 확인한다. 원리 이해 확인과 영상 단계는 남아 있다.

### Phase 7: 공개 Viewer 실제 센서 배포 검증 (2026-10-04)

- 사용자가 공개 manifest URL 환경변수 등록과 push·배포 작업을 마쳤다고 확인했다. 이번 단계는 공개 사이트 검증·문서 갱신이며 앱 코드·개인 환경·Vercel 설정·방화벽은 변경하지 않았다.
- 시작 시 미커밋 변경이 없고 main·origin/main·원격 main이 `882845f`로 같았다. 이전 manifest URL 지원과 업로드 도구 commit의 push를 읽기 전용으로 확인했다. 계정의 deployment commit 표시·빌드 로그·Preview 배포는 별도로 조회하지 않았다.
- 홈·Viewer HTTP 200, 기존 로컬 manifest API의 DRIVESCOPE_DATA_ROOT 미설정 503을 재확인했다. 실제 배포 Viewer의 브라우저 요청은 공개 Blob manifest·자산을 사용했고 로컬 API 요청은 없었다. 공개 실제 모드 연결과 19.185초·각 센서 39개를 확인했다.
- 격리된 Headless Chrome에서 0초 Camera·LiDAR/ego 빈 상태, 1초·12.4초·19초 Frame과 원격 manifest를 비교했다. 12.4초는 Camera 12,050ms·LiDAR/ego 12,085ms·34,752포인트이고 차량 X -16.81m·Y 1.07m·Z -66.49m·yaw 71.5°가 일치했다. CPU 캐시가 최대 5개임도 확인했다.
- 해당 브라우저의 JPEG 요청을 650ms 보류했을 때 기존 사진·촬영 시각과 지연 안내가 유지됐고 완료 뒤 목표 사진으로 바뀌었다. 보류된 이전 요청 뒤 더 이른 시점으로 seek해도 오래된 완료가 새 표시를 덮어쓰지 않았다. 정상·보류·seek·재생 동안 rAF 표본 352개에서 빈 활성 이미지·img DOM 교체가 모두 0이었다. 이 표본 결과를 모든 장치의 무깜빡임 보장으로 확대하지 않는다.
- 재생 2초 뒤 12.4→14.4초 진행, 정지 뒤 시간 유지, 19초 탐색과 렌더 루프 동작을 확인했다. JPEG·LiDAR 실패와 manifest 503은 검증 브라우저에만 주입했고 이전 사진 유지·오류 안내·재시도·가상 fallback→실제 재연결을 통과했다. 실제 서버나 파일에 오류를 만들지 않았다.
- Chrome의 390×844 모바일 에뮬레이션에서 가로 overflow가 없고 센서·차량·타임라인 표시가 유지됐다. desktop·mobile 스크린샷을 확인했다. WebGL renderer는 GTX 1050 Ti의 ANGLE Direct3D11이며 JS runtime exception은 0이었다. 실제 모바일 기기·장시간 재생·원격 성능 기준선은 이번 검증 범위 밖이다.
- 검증: `node node_modules/.cache/drivescope-upload-check/check-live-viewer.mjs`의 9개 검사 묶음이 통과했다. 검증기·report JSON·스크린샷은 Git 제외 캐시에 보관한다. 이 검증기는 로컬 데이터 루트·업로드 토큰을 읽지 않고 공개 파일만 사용했다.
- 문서 검증으로 7개 문서의 내부 링크 74개·앵커 10개·Mermaid 블록 2개·코드 블록 짝을 확인했고 `git diff --check`를 통과했다. 앱 코드 변경이 없으므로 앞서 통과한 build를 반복하지 않았다.
- Phase 7 항목 9를 완료로 바꾸고 README·BRIEF·ARCHITECTURE·DEPLOYMENT·학습 기록을 현재 결과에 맞췄다. 가상/실제 선택 UI·1분 영상·방화벽은 후속으로 남긴다. NEXT_PUBLIC URL은 Config로 등록하며 Secret 선택은 공개 prefix와 충돌한다는 사용자 화면·공식 안내를 기록했다.

### Phase 7: Public Blob 센서 파일 업로드 (2026-10-04)

- 사용자가 Public Blob 저장소 생성·프로젝트 연결 뒤 새 토큰을 개인 환경 파일에 설정했다고 확인했다. 배포 준비의 한 단계로 참조 자산 업로드를 진행했으며 방화벽 작업은 명시적으로 뒤로 미뤘다.
- 시작 시 main은 `e37654b`, 원격 main은 `eb1473d`였다. 미커밋 변경은 없었고 기존 manifest URL 지원 commit의 push가 남아 있었다. 원격은 읽기 전용으로 확인했다.
- `@vercel/blob` 2.8.0을 개발 의존성으로 설치하고 `scripts/upload-drivescope-data.mjs`·`upload:blob` 명령을 추가했다. Node에서 개인 환경 파일을 읽고 기존 v3 parser·참조 파일 존재·scene 내부 경로·LiDAR 크기·JPEG 시작 표시를 검사한다. 옵션 없는 실행은 로컬 검사만 수행한다.
- `--upload` 실행은 같은 scene prefix의 기존 파일이 없을 때만 진행한다. Public·suffix 없음·덮어쓰기 없음으로 사진·bin 경로를 유지하며 manifest는 마지막에 올린다. 중간 실패 시 남은 자산을 자동 삭제·덮어쓰지 않는다.
- 실제 scene은 LiDAR 39·Camera 39·manifest 1, 총 79개·21,976,548바이트다. 사전 검사 뒤 업로드를 완료하고 공개 manifest URL을 확보했다. 모든 원격 파일에서 HTTP 200·MIME·원본 SHA-256 일치·CORS `*`와 모든 bin의 pointCount × 12바이트를 확인했다.
- 격리된 Headless Chrome에서 배포 사이트 origin으로 공개 manifest·첫 bin을 fetch하고 첫 JPEG를 decode했다. v3·34,688포인트·416,256바이트·1600×900을 확인했다. 이 검사는 파일 읽기 경계이며 새 deployment의 실제 Viewer 재생 검증은 남아 있다.
- 검증: `pnpm.cmd upload:blob`, `node --check scripts/upload-drivescope-data.mjs`, `pnpm.cmd validate:manifest`, `pnpm.cmd build` 통과. 임시 fixture로 정상 검사만 실행·bin 크기 오류·파일 누락·잘못된 옵션 4개를 확인했다. 원격 검증 명령은 Git 제외 캐시의 `verify-public-assets.mjs`·`browser-cors.mjs`에 공개 manifest URL을 넘기는 방식이다.
- 문서 검증기로 README·관련 문서 7개의 내부 링크 74개·목차 앵커 10개·Mermaid 블록 2개·코드 블록 짝을 확인했고 `git diff --check`를 통과했다.
- 개인 환경·계정 환경변수·방화벽은 변경하지 않았다. Vercel의 NEXT_PUBLIC_DRIVESCOPE_MANIFEST_URL 설정·사용자 push·새 build·실제 센서 재생을 다음 단계로 남긴다. Phase 7 항목 9는 아직 완료가 아니다.

### Phase 7: 배포 URL 확인과 원격 manifest 설정 입구 (2026-10-04)

- 사용자가 `https://drivescope-visualizer.vercel.app/`와 Vercel Projects 화면을 제공하고 현재 화면에서의 다음 작업을 물었다. 앞서 설명한 작은 변경인 manifest URL 설정 지원을 준비하고 Storage·Blob·Public 생성과 파일 업로드 뒤 환경변수 연결 순서를 안내했다.
- 시작 시 main·원격 main이 모두 `eb1473d`임을 확인했다. 이전 점검의 미push 상태는 해소됐지만 Vercel deployment의 정확한 commit은 계정 화면에서 아직 대조하지 않았다.
- 공개 홈과 `/viewer`를 읽기 전용 요청으로 확인해 HTTP 200을 받았다. `/api/drivescope-data/manifest.json`은 503과 `DRIVESCOPE_DATA_ROOT가 설정되지 않았습니다`를 반환했다. 웹 앱 응답과 실제 파일 연결이 다른 상태임을 직접 확인했다.
- `load-drivescope-data-source.ts`의 기본 URL을 공개 환경변수의 trim 결과 또는 기존 API로 선택하도록 바꿨다. 소스 Hook은 기존 상수를 사용하므로 별도 Hook 변경 없이 적용된다. manifest 기준 상대 URL·LiDAR 캐시·이미지 decode·Three.js 책임은 같은 연결 흐름을 사용한다.
- 설치된 Next.js 환경변수 가이드와 현재 Vercel Blob 생성 안내를 확인했다. NEXT_PUBLIC 값은 새 build에 포함되므로 파일 업로드 뒤 공개 manifest URL 설정과 새 deployment가 필요하다.
- 검증: `pnpm.cmd build`, `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd validate:manifest` 통과. 외부 URL의 실제 자산·CORS·브라우저 재생은 저장소 업로드와 공개 URL 확보 후 검증한다.
- 개인 `.env.local`, Vercel 계정 설정과 웹 데이터는 변경하지 않았다. 실제 센서 배포 재생과 데모 선택 UI는 완료로 기록하지 않는다.

### Phase 7: 기존 Vercel 배포 준비 점검 (2026-10-04)

- 사용자가 웹앱은 이미 Vercel에 배포되어 있고 실제 데이터는 로컬에서만 읽는다고 확인했다. 이어 데이터 경로 외의 설정과 준비 사항도 확인하도록 요청했다. 이번 범위는 점검·문서 기록이며 앱 코드·개인 환경·Vercel 설정·데이터 업로드는 변경하지 않았다.
- 미커밋 변경이 없는 main에서 시작했다. 시작 시 main은 `3e131fe`, 원격 main은 `eed3e94`로 로컬 commit 9개가 앞서 있었다. GitHub Desktop 내장 Git으로 원격을 읽기 전용 조회했다. Git 연동 deployment라면 사용자 push 뒤 배포 commit도 대조해야 한다.
- `pnpm.cmd build`, `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd validate:manifest`가 통과했다. Next.js 16.3.3의 기본 구성에서 홈·Viewer는 prerender, 데이터 API는 동적 Route로 빌드됐다. 실제 Vercel build를 실행한 결과로 확대하지 않는다.
- Vercel 공식 문서의 Framework·Root·Build·Output·Node 24.x·패키지 매니저·Corepack 설정과 설치된 Next.js의 공개 환경변수 안내를 대조했다. pnpm 11.24.0 지정과 lockfile 9.0 자동 선택은 같은 정보가 아니므로 실제 설치 로그 확인을 남겼다.
- 로컬 API로 고정된 manifest 입구, manifest 기준 상대 자산 URL, 서버 로컬 파일 읽기, 일반 img decode를 확인했다. 공개 HTTPS 파일·상대 경로·bin 크기·CORS와 새 build가 원격 데이터 연결의 검증 경계다.
- 실제 연결 오류가 있어야 가상 분석을 표시하는 현재 분기를 확인했다. 실제 데이터를 공개 연결하면 두 데모를 직접 선택하는 작은 단계가 필요하다. benchmark는 localhost만 허용하고 로컬 manifest API를 가로채므로 실사이트 검증 도구로 그대로 사용할 수 없다.
- DEPLOYMENT에 제안 설정과 코드 변경 위치·두 데모 노출·실제 검증 순서를 기록했다. 배포 주소를 요청했으며 실제 사이트와 계정 설정·로그·원격 자산은 아직 확인하지 않았다. Phase 7 항목 9는 완료로 표시하지 않는다.
- 문서 검증 명령 `node node_modules/.cache/drivescope-browser-check/check-architecture.mjs`로 관련 문서·README 7개의 내부 링크 70개·목차 앵커 10개·코드 블록 짝을 확인했고 `git diff --check`도 통과했다. 검증기는 Git 제외 캐시에 보관한다.

### Phase 7: 최종 데이터 흐름과 아키텍처 정리 (2026-10-04)

- README 단계 설명 뒤 사용자가 다음 단계 진행을 요청했다. 이번 범위는 로드맵 8번의 현재 구현 아키텍처 정리이며 앱 동작 코드와 개인 환경 설정은 변경하지 않았다.
- 미커밋 변경이 없는 main에서 시작했고 기존 commit 8개가 origin/main보다 앞서 있었다. GitHub Desktop 내장 Git으로 원격 main이 기존 `eed3e94`와 같음을 확인했다.
- ARCHITECTURE의 과거 단계 설명·완료된 캐시의 계획 표기를 현재 구조로 다시 정리했다. 전처리→HTTP→Frame 선택→CPU 캐시/이미지 decode→Three.js/React 표시의 흐름도와 기능별 코드 링크를 추가했다.
- 실제·가상·연결 중 범위, v3 좌표와 시간/공간 원점, 재생 시계와 센서 timestamp·rAF의 차이를 명시했다. 실제 모드에 인식·Planning·급제동을 연결하지 않은 것과 차량 박스 크기를 가상 설정에서 재사용하는 한계도 기록했다.
- 최대 5개는 완료된 CPU Frame 제한이며 진행 중 Promise·GPU Buffer·브라우저 전체 메모리 제한이 아님을 설명했다. 실제 manifest 최대 포인트 용량으로 런타임을 만들고 같은 용량 안에서 Buffer를 재사용하는 흐름을 코드와 대조했다.
- 두 img 슬롯은 목표 사진의 다운로드·디코딩 완료 후 표시 교체를 위한 것이며 전체 사진 선로딩과 다름을 정리했다. 표시 timestamp 유지·500ms UI 지연 기준과 manifest abort/LiDAR·이미지 완료 결과 차단의 차이를 명시했다.
- Three.js 초기화 effect의 실제 의존성, 용량 변경 시 재생성, rAF·리스너 중지와 공유 Geometry의 단일 dispose를 확인했다. PROJECT_BRIEF의 실제 센서 연결 전이라는 오래된 현재 설명과 PROGRESS 하단의 다음 단계 진입 조건도 맞췄다.
- 검증: `node node_modules/.cache/drivescope-browser-check/check-architecture.mjs`로 관련 문서·README 6개의 내부 링크 63개·목차 앵커 10개·코드 블록 짝을 확인했다. Mermaid 흐름도 2개의 블록과 연결을 검토했다. 설치된 Three.js의 needsUpdate version 증가와 bounding sphere의 전체 Attribute 순회도 소스와 대조했다.
- `pnpm.cmd validate:manifest`로 fixture의 LiDAR·Camera·ego 각 2개를, 기존 `check-readme.mjs`로 실제 v3 각 39개와 참조 자산을 검증했다. 실제 manifest에 현재 Frame 선택 함수를 실행해 0초의 Camera 0ms/LiDAR·ego 없음, 첫 LiDAR·ego 35ms, 12.4초의 Camera 12,050ms/LiDAR·ego 12,085ms 예시도 확인했다. 임시 문서 검증기는 Git 제외 캐시에 보관하며 문서 단계에서 production build·브라우저 회귀·성능 기준선을 다시 실행하지 않았다.
- 아키텍처에 대한 사용자 이해 확인은 대기 중이며 배포·영상 단계는 시작하지 않았다.

### Phase 7: 설치·실행·데모 재현 README (2026-10-04)

- 카메라 지연 안내와 표시 코드 분리의 변경 위치·핵심 코드를 설명한 뒤 사용자가 다음 단계 진행을 요청했다. 이번 범위는 로드맵 7번의 설치·실행·사용법·데모 설명이며 앱 동작 코드는 변경하지 않았다.
- 시작 시 미커밋 변경이 없는 main에서 작업했고 기존 commit 7개가 origin/main보다 앞서 있었다. GitHub Desktop 내장 Git으로 원격 main이 기존 `eed3e94`와 같음을 확인했다.
- README에 검증 환경·clone·고정 lockfile 설치·개발 실행, 가상 데모의 중요 시점과 보행자 선택, 실제 nuScenes mini 원본/기존 v3 산출물 두 준비 경로를 정리했다. 공식 nuScenes devkit 안내와 현재 변환기 CLI를 대조했다.
- 원본 루트·출력 루트·manifest를 포함한 scene 루트를 구분하고 `.env.local`의 서버 전용 설정과 재시작을 설명했다. 첫 실행의 manifest 503 뒤 가상 fallback, 실제 모드에 현재 연결된 데이터 범위, v2 재변환 조건, 첫 실제 LiDAR·ego Frame 35ms를 명시했다.
- fixture와 실제 자산 검증의 차이, production 실행·benchmark, HTTP 대기 포함 로딩 시간과 FPS의 측정 범위, 오류 해결 표와 기능별 코드·문서 링크를 추가했다. 개인 데이터 경로 대신 교체 가능한 예시 경로를 사용했다.
- 검증: `pnpm.cmd install --frozen-lockfile --offline` 통과·lockfile 변경 없음, `pnpm.cmd validate:manifest`, `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd build`, `node --check scripts/benchmark-viewer.mjs` 통과. Python 변환기 `--help`에서 README 옵션을 확인했고 변환기 테스트 7개가 통과했다. 기존 v3 산출물 검증에서 LiDAR·Camera·ego pose 각 39개와 참조 자산을 확인했다. 이번 단계에서 원본 재변환이나 benchmark 수치 재측정은 하지 않았다.
- 브라우저 재현 4개 통과: 미설정 503·홈 링크·가상 fallback, 10초 보행자 등장·11초 인식/포인터 선택, 12.4초 Camera 12초 유지·13초 이미지 변경·재생, 실제 이미지 39장·0초 점군 대기·12.4초 점군/이미지/pose 연결. 런타임 예외 0개였다.
- 사용자 개발 서버 3000은 유지했다. 같은 프로젝트의 두 번째 dev 실행이 제한되는 것을 확인해 README에 기존 서버 접속/종료 안내를 추가했다. 첫 실행 상태는 개인 `.env.local` 대신 별도 3101 production 프로세스의 데이터 설정만 비워 검사했고 실제 모드는 3100 production 서버로 검사했다.
- 임시 검증 명령은 `node node_modules/.cache/drivescope-browser-check/check-readme.mjs`, `node node_modules/.cache/drivescope-browser-check/readme-smoke.mjs`다. README 내부 링크 21개와 code fence 짝을 확인했다. 스크립트·브라우저 프로필은 Git 제외 캐시에 보관한다.
- README의 실행 경계에 대한 사용자 이해 확인은 대기 중이며 최종 아키텍처·배포 단계는 시작하지 않았다.

### 카메라 교체 안내 개선과 Viewer 표시 코드 정리 (2026-10-04)

- 사용자가 정상 Frame 교체 때 이미지 위에 나오는 준비 문구가 UX를 방해한다는 설명에 동의하고 수정을 요청했다. 함께 길어진 `viewer-canvas.tsx`를 읽고 찾기 쉽게 정리하도록 승인했으며, 학습을 위해 변경 위치와 이유를 설명하는 범위를 유지했다.
- 시작 시 미커밋 변경이 없는 main에서 작업했고 기존 commit 6개가 origin/main보다 앞서 있었다. GitHub Desktop 내장 Git으로 원격 main이 기존 `eed3e94`와 같음을 읽기 전용으로 확인했다.
- `CameraPanel`은 이미 표시할 사진이 있는 정상 loading에서 이미지 위 안내를 렌더링하지 않는다. 첫 이미지 로딩·빈 Frame·실패와 재시도는 기존 안내를 유지한다.
- 같은 표시 사진이 loading 상태로 500ms 유지되면 헤더에 작은 `이미지 지연` 표시를 제공한다. 500ms는 현재 UX 기준값이며 센서 수집 주기나 성능 보장값이 아니다. effect는 표시 중인 Frame과 status에 의존해 준비 중 목표가 바뀌어도 타이머를 계속 유지하고, 상태·표시 Frame 변경과 unmount에서 timeout을 정리한다. 디코딩 완료 시 지연 표시를 즉시 숨긴다.
- 헤더의 지연 표시 공간은 미리 확보해 문구 등장으로 이미지·헤더·촬영 시각 위치가 바뀌지 않게 했다. 사진과 timestamp는 기존 이미지 버퍼 Hook의 실제 표시 Frame을 계속 사용한다.
- `ViewerHeader`에 제목·요약·소스 상태를, `ViewerScenePanel`과 `ViewerSceneStage`에 3D 패널 제목·상태·Canvas·빈 상태·범례를 옮겼다. 두 새 표시 파일은 필요한 props와 children만 받는다. `viewer-canvas.tsx`는 365줄에서 242줄로 줄었으며 소스·시계, 센서 선택·버퍼, Three.js 연결과 패널 조합 흐름을 남겼다. 기존 Object Detection Frame에서 보행자를 파생해 중복 모드 분기도 정리했다.
- 검증 명령: `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd build`, `node node_modules/.cache/drivescope-browser-check/camera-ux-3100.mjs`, `node node_modules/.cache/drivescope-browser-check/ui-finalize.mjs`, `node node_modules/.cache/drivescope-browser-check/error-recovery-3100.mjs`. 별도 3100 production 서버에서 모두 통과했다.
- 이미지 지연 검사에서 짧은 대기 안내 없음·긴 대기 헤더 표시·위치 유지·목표 변경에도 타이머 유지·완료/취소 후 표시 해제·첫 이미지 로딩·실패 복구·가상 재생을 확인했다. rAF 샘플 541회 중 빈 활성 이미지·img DOM 교체·이전 준비 오버레이·250ms 지연 교체/재생 중 지연 안내는 각각 0회였다. 화면 검사 6개와 오류 복구 10개도 통과했고 모바일 가로 overflow와 런타임 예외는 없었다. 이는 이번 검사 조건의 결과다.
- 검증 스크립트·캡처는 Git 제외 캐시 디렉터리에 보관한다. 이번 코드 설명의 사용자 이해 확인은 대기 중이며 README 단계는 시작하지 않았다.

### Phase 7: 실제 데이터 상태를 반영한 Viewer 마감 (2026-10-03)

- 사용자가 실제 로더의 13.9ms에는 API 응답 대기가 포함돼 순수 렌더링 시간으로 볼 수 없다고 설명했다. benchmark의 탐색 시점·2.2초 준비·1초 간격 10회 FPS 읽기와 순간 정지 측정의 차이를 설명한 뒤 사용자의 다음 단계 요청에 따라 디자인 마감을 진행했다.
- 작업 시작 시 GitHub Desktop 내장 Git으로 원격 main이 기존 `origin/main`의 `eed3e94`와 같음을 확인했다. 로컬 main은 기존 commit 5개가 앞서 있었고 미커밋 변경은 없었다.
- 기존 소스 상태에서 `loading`·`actual`·`mock` 표시를 파생한다. 서버 페이지의 고정 Simulation·Phase 표시는 중립 문구로 바꾸고, Client Viewer가 실제 데이터 여부와 연결된 분석 범위를 표시한다.
- 실제 모드는 재생 구간·LiDAR Frame 수·전방 이미지 수를 요약하고, 객체 선택 대신 `EgoPosePanel`에서 manifest의 X·Z·Y 위치와 방향각을 표시한다. 속도·가속도를 추정하지 않으며 범례와 동기화 패널도 연결된 LiDAR·차량 위치에 맞춘다. 실제 객체 인식·예상 경로·급제동 이벤트는 미연결임을 명시한다.
- 가상 모드에는 기존 객체 선택·경로·충돌 범례와 급제동 마커를 유지한다. 아직 인식 객체가 없는 시점과 선택할 객체가 있는 시점의 안내를 구분하고 보행자 범례를 실제 기본 색상에 맞췄다.
- 연결 중에는 요약 수치·재생 길이를 확인 중으로 표시하고 재생·타임라인 입력을 비활성화한다. 실제 0초에는 첫 LiDAR·ego Frame이 아직 과거에 없으므로 빈 장면의 이유와 재생 안내를 제공한다. 모바일 요약의 마지막 항목은 전체 폭을 사용한다.
- 카메라 상세의 내부 URL 대신 전방 이미지라는 의미를 표시하고, 동기화 패널은 실제 표시된 Frame과 재생 시각의 차이를 설명한다. Three.js 리소스·렌더 루프와 센서 선택·캐시·이미지 버퍼의 동작은 기존 구조를 사용한다.
- 검증: `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd build` 통과. 별도 3100 포트 production 서버에서 Chrome UI 검사 6개 통과: 연결 중 입력 차단·가상 화면 혼입 없음, manifest와 동일한 실제 pose·수치, 재생, 모바일 가로 overflow 없음, 가상 보행자 포인터 선택, 재연결 후 실제 표시 복구·런타임 예외 없음.
- 기존 오류 복구 검사 10개가 통과했다. 카메라 지연·빠른 seek·재생 검사에서 첫 사진 준비 후 rAF 샘플 445회 중 빈 활성 이미지와 img DOM 교체는 각각 0회였다. 임시 검증 명령은 `node node_modules/.cache/drivescope-browser-check/ui-finalize.mjs`, `error-recovery-3100.mjs`, `camera-regression-3100.mjs`이며 스크립트와 화면 캡처는 Git 제외 캐시 디렉터리에 둔다.
- 이번 표시 분기의 사용자 이해 확인은 대기 중이며 다음 README 단계는 시작하지 않았다.

### Phase 7: 가상·실제 데이터 성능 기준선 (2026-10-03)

- 사용자가 요청 번호가 effect 의존성이므로 값 변화로 재요청한다는 원리를 설명했고, 두 img의 DOM 참조·숨겨진 사진 준비·디코딩 후 표시 교체를 다시 설명한 뒤 다음 단계 진행을 요청했다.
- 작업 시작 시 GitHub Desktop 내장 Git으로 원격 main이 기존 `origin/main`의 `eed3e94`와 같음을 확인했다. 로컬 main은 기존 commit 4개가 앞서 있었고 미커밋 변경은 없었다.
- `scripts/benchmark-viewer.mjs`와 `pnpm benchmark:viewer`를 추가했다. production Viewer의 기존 통계를 읽으며, 측정 브라우저의 manifest 응답만 바꿔 가상 fallback과 실제 모드를 각각 실행한다. 실제 데이터 파일과 서버 설정은 수정하지 않는다.
- 동일한 `1440×1400` viewport·DPR 1에서 1.0·5.0·10.0·12.4·14.5초를 탐색하고 cache miss만 로딩 통계에 포함했다. 인접 Frame을 거쳐 직전 Frame으로 돌아가 hit·로더 생략을 확인했다. 2.2초 준비 후 약 10초 재생 중 FPS를 1초 간격으로 읽었고 실행 순서를 바꿔 모드당 3회 측정했다.
- 결과: 가상 15~21포인트·miss 중앙값 0.3ms(0.2~0.5), 실제 34,688~34,752포인트·miss 중앙값 13.9ms(8.9~32.8). 두 모드의 표시 FPS 중앙값·범위는 모두 75였다. 각 모드 hit 검사 3/3회, 캐시 최대 5개, 런타임 예외 0개였다.
- Windows x64·Headless Chrome 154·NVIDIA GTX 1050 Ti Direct3D11 환경이다. 로딩 시간에는 비동기 HTTP 대기가 포함되며 FPS는 rAF render 호출 빈도이므로 이 결과로 CPU 정지·GPU 여유량이나 Worker 효과를 판단하지 않는다. 측정 방식·원시 miss 값·해석·재실행 명령은 [PERFORMANCE.md](./PERFORMANCE.md)에 기록했다.
- 검증: `node --check scripts/benchmark-viewer.mjs`, `pnpm.cmd validate:manifest`, `pnpm.cmd build` 통과. 별도 3100 포트 production 서버에서 `pnpm.cmd benchmark:viewer`의 6회 측정이 완료됐다. 전체 JSON과 프로필은 Git 제외 `node_modules/.cache/drivescope-benchmark`에 남긴다.
- 후속 대화에서 사용자가 HTTP 대기가 포함된 13.9ms를 순수 렌더링 시간으로 볼 수 없다고 설명했다. 측정 주기·범위 설명 후 실제 데이터 기준 디자인 마감을 진행했다.

### Phase 7: 로딩 오류 안내와 수동 재시도 (2026-10-03)

- 카메라 URL·브라우저 디코딩·두 img 교체 흐름을 설명한 뒤 사용자가 다음 단계 진행을 요청했다. 이번 범위는 Phase 7의 누락 파일·잘못된 timestamp·로딩 실패 안내와 복구다.
- 작업 시작 시 GitHub Desktop 내장 Git으로 원격 main을 읽어 `origin/main`과 같은 `eed3e94`임을 확인했다. 로컬 main은 기존 commit 3개가 앞서 있었고 미커밋 변경은 없었다.
- manifest 실패 시 가상 데모임을 명시하고 오류 상세와 실제 데이터 다시 연결 버튼을 표시한다. HTTP 404·503은 파일 누락·서버 설정 안내로 구분하며 timestamp·schema 검증 오류는 기존 parser의 이유를 표시한다. 재연결은 재생을 멈추고 0초에서 시작하며 기존 요청은 AbortController cleanup으로 차단한다.
- LiDAR 현재 요청의 rejection과 null 결과를 error state로 처리해 무한 로딩·미처리 Promise 오류를 막았다. 실패한 시점에는 점군을 숨기고 오류 상세·같은 시점 재시도를 제공하며 다음 정상 시점으로 이동해도 복구한다. source 참조와 timestamp가 모두 맞는 state만 표시해 데이터 전환 중 다른 소스의 Frame이 섞이지 않게 했다.
- 주변 LiDAR prefetch는 Promise.allSettled로 실패를 수습해 현재 정상 Frame을 오류로 바꾸지 않는다. 실패한 Promise는 기존 finally에서 Map에서 제거돼 다시 요청할 수 있다. CPU LRU 캐시·Promise 공유·최대 5개 규칙은 유지한다.
- 이미지 재시도는 요청 번호를 증가시켜 같은 목표 URL도 다시 숨겨진 img에서 로드·decode한다. 이전 표시 사진과 timestamp를 유지하며 디코딩 성공 후 함께 교체한다. 사용자 재시도 시 재생을 정지해 목표 Frame이 바뀌지 않게 한다.
- 검증: `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd validate:manifest`, `pnpm.cmd build` 통과. validator에 음수·소수·재생 길이 초과·순서 역전 timestamp 거부 검사를 추가했다.
- Chrome production 검사 10개 통과: manifest 404·503·잘못된 timestamp 후 재연결, 첫 JPEG 실패와 기존 사진 유지 후 같은 URL 재시도, 반복 LiDAR 404 후 같은 시점 복구, 잘린 바이너리 후 정상 Frame 복구, prefetch 실패 분리, 늦은 이전 실패 폐기, 모바일 오류 상세 가로 overflow 없음·런타임 예외 없음. 임시 검증 명령은 `node node_modules/.cache/drivescope-browser-check/error-recovery.mjs`이며 원본 파일 대신 HTTP 응답을 가로채 실패를 재현했다.
- 기존 `camera-regression.mjs`도 통과했다. 이미지 지연·빠른 seek·재생 검사에서 첫 사진 준비 이후 rAF 샘플 437회 중 빈 활성 이미지와 img DOM 교체는 각각 0회였다. 이번 실행 조건의 결과이며 전체 환경의 성능 보장은 아니다.
- 오류 처리 원리의 사용자 이해 확인은 아직 대기 중이다. 다음 성능 비교와 디자인 마감은 시작하지 않았다.

### Phase 7: LiDAR 좌우 반전·이미지 깜빡임 수정 (2026-10-03)

- 사용자 승인 범위는 기존 실제 센서 연결의 좌우 방향과 프레임 이동 시 검은 이미지 flash 수정이다. 재생 시계, 최신 과거 Frame 선택, LiDAR LRU·prefetch와 GPU 리소스 생성·cleanup 구조는 유지했다.
- v2의 `[-y, z, x]` 축 변환은 determinant -1인 반사였다. v3는 `[-y, z, -x]`로 오른손성을 유지하고 실제 전방을 -Z로 정했다. ego yaw는 `atan2(-forwardX, -forwardZ)`, 추적 Camera 진행 벡터는 `[-sin(yaw), 0, -cos(yaw)]`로 함께 수정했다. 기존 mock의 +Z 전방·고정 Camera는 변경하지 않았다.
- 기존 v2 결과는 보존하고 새 v3 scene을 별도 출력 루트에 생성해 `.env.local`로 연결했다. LiDAR·Camera·ego pose는 각각 39개다. TypeScript parser·fixture·validator는 v3 계약을 사용하며 v2와 잘못된 좌표 계약을 거부한다. 다른 컴퓨터는 v3 디렉터리를 복사하거나 원본에서 다시 변환해야 한다.
- `useBufferedCameraFrame`은 두 img DOM을 고정 슬롯으로 재사용한다. 숨겨진 슬롯의 `decode()` 완료 후 사진·timestamp를 함께 교체하고 다운로드 중에는 이전 사진을 유지한다. 빠른 seek와 unmount는 cleanup으로 폐기된 비동기 결과를 차단한다. 실패 시 이전 사진과 실패 문구를 남기며 다음 정상 Frame으로 복구한다. 동기화 패널도 실제 표시 사진의 timestamp를 사용한다.
- 검증 명령: `.\.venv\Scripts\python.exe -m unittest discover -s scripts -p test_convert_nuscenes_mini.py` 7개 통과, `pnpm.cmd validate:manifest`와 실제 v3 manifest 자산 검증 통과, `pnpm.cmd exec tsc --noEmit --incremental false`와 `pnpm.cmd build` 통과.
- Three.js 투영 검사에서 yaw 0·±π/2·0.7 모두 차량 오른쪽 점의 NDC X가 약 +0.096, 왼쪽이 -0.096이었다. Python 테스트는 축 기저·determinant +1·cross product 보존과 다섯 방향의 yaw 재구성을 확인한다.
- Chrome에서 JPEG 요청 600ms 보류, 250ms 지연 반복 탐색·재생, 느린 이전 요청 폐기, 이미지 실패 후 복구를 검사했다. 최종 검사에서 첫 사진 준비 이후 rAF 샘플 453회 중 빈/미디코딩 active 이미지와 img DOM 교체는 각각 0회였다. 초기 이미지 실패 후 정상 Frame 복구와 manifest 실패 뒤 mock SVG 재생도 통과했다. 표시 timestamp, 실제 점군·차량 화면과 모바일 가로 overflow 없음도 확인했다. 이 수치는 이번 테스트 조건의 결과이며 전체 환경에서의 성능 보장은 아니다.
- 전체 오류 복구 단계는 아직 완료하지 않았으며 수동 재시도·manifest/LiDAR 오류 안내는 다음 단계다. 축과 비동기 표시 원리의 사용자 이해 확인도 대기 중이다.

### Phase 7: 실제 전방 카메라 연결 (2026-10-03)

- Route Handler가 `camera/*.jpg`와 `camera/*.jpeg`를 `image/jpeg`로 제공한다. 기존 루트 내부 경로 검사와 허용 목록을 유지하고 다른 확장자·추가 경로는 차단한다.
- 데이터 소스가 검증된 manifest의 카메라 상대 경로를 응답 URL 기준으로 해석해 `CameraFrame` 목록을 만든다. 이미지 전체를 미리 로딩하지 않고 선택된 URL을 React `<img>`에 전달하며 요청·디코딩은 브라우저가 담당한다.
- 카메라와 LiDAR에 같은 `currentTimeMs`를 적용해 각각 최신 과거 Frame을 선택한다. 실제 모드에는 nuScenes 표시와 실제 이미지 alt를 사용하며 로딩 중 빈 상태와 실패 후 mock fallback은 유지한다.
- TypeScript 검사와 production build가 통과했다. 첫 JPEG는 HTTP 200, `image/jpeg`, 131,197바이트와 JPEG 헤더를 확인했고 누락 파일·SVG·추가 경로·환경 파일 요청은 404였다.
- Chrome에서 0초·12.4초·19.1초·뒤로 0.5초 탐색 시 예상 URL과 1600×900 이미지 디코딩을 확인했다. 12.4초에서는 Camera 12,050ms, LiDAR 12,085ms가 선택됐으며 재생도 0.5초에서 약 1.7초로 전진했다. 실제 점군과 전방 이미지가 함께 표시된 화면도 확인했다.
- 이미지 실패 안내와 재시도 UI는 다음 오류 처리 단계에 남겨 둔다.

### 다른 컴퓨터의 로컬 데이터 환경 복원 (2026-10-03)

- Python 3.12와 프로젝트 `.venv`에 변환 의존성을 설치하고 다운로드한 nuScenes mini의 첫 scene을 기존 변환기로 다시 생성했다. 원본과 산출물은 저장소 밖에 보관한다.
- `.env.local`의 서버 전용 `DRIVESCOPE_DATA_ROOT`로 변환된 scene을 참조하도록 설정했다. 컴퓨터별 경로와 가상환경은 Git에 포함하지 않는다.
- 실제 manifest 검증에서 LiDAR·Camera·ego pose 각각 39개를 확인했다. 실행 중인 개발 서버에서 manifest와 첫 LiDAR HTTP 200, 첫 바이너리 416,256바이트가 `pointCount × 12`와 일치함을 확인했다.
- 기존 Viewer 구현을 그대로 사용하며 실제 전방 카메라 패널 연결은 여전히 다음 단계다.

### Phase 7: 실제 ego 차량과 추적 Camera (2026-10-01)

- manifest의 실제 ego pose와 속도·가속도를 가진 가상 `VehicleStateFrame`을 구분했다. 공통 위치·yaw 계약은 `EgoPoseFrame`으로 두고 가상 Vehicle State가 이를 확장하므로, 실제 데이터에 근거 없는 속도·가속도를 채우지 않는다.
- 공통 재생 시각 이하의 최신 `egoVehicle.frames`를 선택해 기존 차량 wireframe Mesh의 위치와 yaw에 반영했다. 실제 LiDAR 점군과 차량은 변환기에서 만든 동일한 첫 LiDAR ego 기준의 시나리오 좌표를 사용한다.
- 실제 모드에서는 시나리오 좌표와 점군을 움직이지 않고 Three.js `PerspectiveCamera`만 차량 뒤 18m·위 12m로 옮기고 차량 진행 방향 12m 앞을 바라보게 했다. yaw에서 진행 벡터 `[sin(yaw), 0, cos(yaw)]`를 만들며, Frame 사이 pose 보간과 Camera smoothing은 아직 하지 않는다.
- 실제 소스를 기다리는 상태와 로딩 실패 뒤 mock fallback을 분리했다. manifest 로딩 중에는 mock 차량·카메라·객체·경로·이벤트를 잠깐 표시하지 않고 명시적인 연결 중 문구와 빈 센서 상태를 유지한다.
- TypeScript 검사가 통과했다. 브라우저에서 `12.4초`와 `19.1초`로 seek했을 때 각각 약 34,752개·34,720개의 실제 LiDAR 포인트가 계속 화면에 남았고, 두 시점 모두 차량 wireframe의 WebGL draw call을 확인했다. 초기 manifest 준비 중에는 mock Frame이 나타나지 않았다.

### Phase 7: 실제 LiDAR 브라우저 로더 (2026-10-01)

- 브라우저는 로컬 `C:\...` 파일을 직접 읽지 않는다. 서버 전용 `DRIVESCOPE_DATA_ROOT`를 읽는 `/api/drivescope-data/[...assetPath]` Route Handler가 manifest와 `lidar/*.bin`만 same-origin HTTP로 제공하도록 경계를 만들었다.
- Route Handler는 manifest와 LiDAR 바이너리 패턴만 허용하고 결과 경로가 설정 루트 안인지 다시 확인한다. 카메라와 기타 파일은 아직 404로 차단한다.
- 브라우저 로더는 `fetch → response.json() → parseDriveScopeManifest()` 순서로 manifest를 검증하고, 선택한 Frame의 상대 경로만 요청한다. 응답 크기가 `pointCount × 12`바이트인지 확인한 뒤 little-endian `Float32Array`로 해석한다.
- `useLidarFrameCache` 안의 mock 로더 직접 의존을 `LidarFrameSource.loadFrame()` 주입으로 바꿔, 기존 timestamp별 진행 중 Promise 공유·양옆 prefetch·최대 5개 LRU 규칙을 실제 파일에도 그대로 적용했다.
- manifest의 최대 `pointCount`로 Three.js 재사용 Buffer 용량을 한 번 준비한다. 각 Frame은 새 Geometry를 만들지 않고 기존 Attribute 배열에 복사한 뒤 `needsUpdate`와 `drawRange`만 갱신한다.
- 실제 소스가 준비되면 가상 Camera·Object Detection·Trajectory·Vehicle State를 숨겨 서로 다른 장면이 한 Canvas에 섞이지 않게 했다. 이후 실제 ego pose는 차량 Mesh와 추적 Camera에 연결했으며 실제 전방 카메라는 아직 대기 중이다.
- production 서버 HTTP 검사에서 manifest 200, schema v2, LiDAR 39개를 확인했다. 첫 Frame은 34,688포인트·416,256바이트로 `pointCount × 12`와 일치했고 허용하지 않은 Camera 경로는 404를 반환했다.
- TypeScript 검사와 production build는 통과했다. Windows headless Chrome·Edge가 DOM·스크린샷 결과를 만들지 않아 이번 단계에서 WebGL 화면 자동 캡처는 검증하지 못했다.

### Viewer 시간 표시 유틸 정리 (2026-09-30)

- 시나리오 요약, 카메라, 타임라인, 선택 객체, 센서 동기화와 성능 지표에서 반복하던 `(timeMs / 1_000).toFixed(1)` 표시 규칙을 `_utils/format-time.ts`의 `formatSeconds()`로 모았다.
- 실제 객체 위치 계산처럼 숫자 연산이 필요한 시간 변환은 표시 포맷과 책임이 다르므로 변경하지 않았다. 재생·Frame 선택·캐시·Three.js 로직에도 변경이 없다.
- 대표값 `0ms`, `12,400ms`, `15,000ms`의 결과를 확인했고 TypeScript 검사와 production build가 통과했다.

### Viewer UI 셸 1차 리뉴얼 (2026-09-30)

- 기본 문서형 세로 배치였던 Viewer를 3D LiDAR 장면과 타임라인이 중심이 되고 전방 카메라·선택 객체·센서 동기화가 분석 rail에 모이는 어두운 워크스테이션으로 재구성했다.
- 넓은 화면에서는 3D 장면과 분석 rail을 나란히 비교하고, `1023px` 이하에서는 같은 DOM 순서를 한 열로 쌓는다. `720px` 이하에서는 성능 지표를 Canvas 위 고정 오버레이가 아니라 정적 2열 grid로 바꿔 장면을 가리지 않게 했다.
- 색상·간격·테두리·타이포그래피를 공통 시각 체계로 정리하고 전역 reset으로 생긴 홈 화면 회귀도 별도 홈 셸로 보완했다. 성공 상태는 실제 Frame 존재 여부와 구분하고 데이터가 없는 센서에는 중립 상태를 표시한다.
- `usePlayback`, 센서 Frame 선택, LiDAR Promise 공유·LRU 캐시와 `useThreeViewer`의 Three.js 리소스 생명주기는 변경하지 않았다. Canvas 객체 선택은 기존처럼 포인터 입력을 사용하며 키보드 객체 선택은 이번 표시 계층 작업에 포함하지 않았다.
- Chrome에서 `1440×1200` 데스크톱과 `390×844` 모바일 viewport를 캡처했다. 모바일 문서 `scrollWidth`와 `clientWidth`가 같고 viewport를 벗어난 자식이 없음을 확인했다.
- 브라우저 회귀 검사에서 재생 버튼이 `0ms`에서 약 `600ms`로 진행한 뒤 정지했고, `12,000ms` seek에서 Camera·LiDAR·Object Detection이 모두 `12.0초` Frame으로 바뀌었다. 투영된 보행자 박스를 선택했을 때 ID `pedestrian-1`, 보행자, 신뢰도 `96%`, 인식 시각 `12.0초`가 표시됐다.
- `pnpm.cmd exec tsc --noEmit --incremental false`, `pnpm.cmd build`와 `git diff --check`가 통과했다.

### Phase 7: 실제 ego vehicle 궤적과 디스크 포맷 v2 (2026-09-30)

- LiDAR 점군은 이미 현재 sensor에서 현재 ego·global을 거쳐 첫 LiDAR ego 기준으로 변환됐지만, v1 manifest에는 변환에 사용한 현재 ego pose가 남지 않아 Viewer가 실제 차량 Mesh의 위치와 방향을 알 수 없었다.
- `schemaVersion`을 `2`로 올리고 `egoVehicle.frames`에 LiDAR keyframe과 같은 `timestampMs`, 첫 LiDAR ego 기준 `position`과 Viewer Y축 기준 `yawRadians`를 저장했다. 속도·가속도는 근거 없이 추정하지 않았다.
- 실제 v2 `scene-0061`은 LiDAR 39개·Camera 39개·Ego pose 39개다. Ego와 LiDAR timestamp가 모두 일치했고 첫 pose는 부동소수점 오차 범위에서 원점·yaw 0이었다.
- 마지막 ego 위치는 약 `[-35.00, 1.48, 68.41]m`, 첫 위치와의 직선거리는 약 `76.86m`, 마지막 yaw는 약 `-1.715rad`였다. 모든 위치와 yaw가 유한값임을 확인했다.
- 기존 v1 산출물은 보존하고 새 결과를 `drivescope-output-v2/scene-0061`에 생성했다. 생성 데이터는 계속 Git에 포함하지 않는다.
- Python 단위 테스트는 첫 pose 원점, 축 변환과 yaw 부호까지 5개가 통과했다. TypeScript parser는 manifest v2, 3개 숫자의 position, 유한한 yaw와 정렬된 timestamp를 검사하며 fixture와 실제 v2 산출물 검증을 통과했다. Windows 가상 메모리 부족으로 첫 production build 시도가 중단됐지만 순차 재시도에서는 TypeScript·정적 페이지 생성을 포함한 전체 build가 통과했다.

### Phase 7: nuScenes mini 첫 scene 변환기 (2026-09-30)

- Python 3.12와 공식 `nuscenes-devkit 1.2.0`을 프로젝트 전용 `.venv`에서 사용하고, `requirements-converter.txt`로 변환 의존성을 고정했다.
- `scripts/convert_nuscenes_mini.py`는 mini의 sample 연결 목록을 따라 첫 scene의 `LIDAR_TOP`과 `CAM_FRONT` keyframe만 변환한다. 전체 sweep 집계와 다른 카메라·레이더는 이번 범위에 포함하지 않았다.
- sensor 좌표를 calibrated sensor로 ego 좌표에 놓고 각 Frame의 ego pose로 global에 옮긴 뒤, 첫 LiDAR keyframe의 ego pose 역변환으로 시나리오 좌표를 만든다. 마지막으로 nuScenes의 `x=앞, y=왼쪽, z=위`를 Viewer의 `X=오른쪽, Y=위, Z=앞`으로 바꾼다.
- 두 센서 Frame 중 가장 이른 원본 timestamp를 origin으로 사용한다. 실제 첫 scene에서는 Camera가 `0ms`, 첫 LiDAR가 `35ms`이고 마지막 Frame까지의 `durationMs`는 `19,185ms`였다.
- `scene-0061`에서 LiDAR 39개·Camera 39개를 출력했다. LiDAR 총 1,354,112포인트는 XYZ Float32 16,249,344바이트이며 카메라 복사본 총크기는 5,709,718바이트였다.
- 출력은 임시 디렉터리에 완성한 뒤 최종 scene 디렉터리로 이동하고, 같은 이름의 기존 결과가 있으면 덮어쓰지 않고 중단한다. 원본 nuScenes와 생성 결과는 Git에 추가하지 않는다.
- manifest validator가 선택적 실제 manifest 경로를 받아 모든 카메라 파일의 존재와 각 LiDAR 파일의 `pointCount × 12`바이트를 검사하도록 확장됐다. 실제 결과는 schema·timestamp·안전한 상대 경로 검증과 자산 크기 검증을 통과했고, 모든 LiDAR 좌표가 유한값임을 확인했다. 카메라 39장도 이미지로 디코딩했으며 첫 복사본의 SHA-256이 원본과 일치했다.
- Python 단위 테스트에서 microsecond 차이의 millisecond 내림, origin 이전 timestamp 거부와 축 기저 변환을 확인했다. TypeScript 검사와 production build도 통과했다.

### Phase 7: DriveScope 디스크 포맷 v1 (2026-09-29)

- `manifest.json`에는 schema version, 시나리오 ID·길이, 원본 nuScenes 시간 기준, 센서 채널, Frame별 상대 timestamp와 파일 경로를 저장하도록 정의했다.
- LiDAR 좌표는 JSON에 펼치지 않고 포인트마다 `x, y, z` little-endian Float32 3개를 연속 저장한다. 파일의 기대 크기는 `pointCount × 3 × 4`바이트다.
- 원본 microsecond timestamp는 포함할 센서 Frame 중 가장 이른 값을 기준으로 `floor((sourceTimestampUs - timestampOriginUs) / 1000)`을 적용해 0부터 시작하는 정수 밀리초로 바꾼다.
- Python이 미리 nuScenes 좌표를 현재 Viewer의 `X=오른쪽, Y=위, Z=앞, meter`인 시나리오 좌표로 변환하고, 브라우저는 좌표를 다시 회전하지 않는 책임 경계를 정했다.
- `DriveScopeManifest` TypeScript 타입과 `parseDriveScopeManifest()` 런타임 검증 함수를 추가했다. 외부 JSON을 `unknown`으로 받아 version, 타입, timestamp 범위·순서와 manifest 기준 상대 경로를 확인한 뒤 타입이 있는 값으로 반환한다.
- 작은 fixture manifest를 추가하고 `pnpm validate:manifest`로 LiDAR 2개·Camera 2개와 timestamp 내림 규칙을 검증했다.
- `pnpm exec tsc --noEmit --incremental false`와 Next.js 16.3.3 production build가 통과했으며 `/viewer` 정적 페이지 생성도 유지됐다.
- 첫 배포를 우선하도록 Worker 작업은 Phase 7 완료 조건에서 분리했다. 배포 후 같은 실제 데이터로 메인 스레드와 Worker 파싱을 측정·비교하고 효과를 문서화한다.

### Phase 6: LiDAR Frame 로딩 시간 측정 (2026-09-28)

- `getOrLoadFrame()`이 새 모의 로더 Promise를 만들 때 `performance.now()`를 기록하고, Promise가 완료된 직후의 시각을 빼서 `loadDurationMs`를 계산한다. `loadMockLidarFrame()`의 원본 검색, 비동기 경계와 새 `Float32Array` 복사 시간이 이 구간에 포함된다.
- 진행 중 요청 Map은 Frame과 측정 시간을 함께 반환하는 Promise를 공유한다. prefetch와 현재 요청이 겹쳐도 로더와 시간 측정을 중복 실행하지 않는다.
- 현재 화면이 cache miss로 받은 결과만 로딩 시간을 state에 저장한다. prefetch 완료는 현재 측정값을 덮어쓰지 않고, cache hit는 로더가 실행되지 않았으므로 Metrics에 `캐시로 생략`을 표시한다.
- 통계 오버레이에 `Frame 로딩` 항목을 추가했다. 로딩 중에는 `측정 중`, miss 완료 뒤에는 소수점 둘째 자리까지의 ms, hit에서는 로더 생략 여부를 표시한다.
- Node에서 같은 모의 로더를 실행해 새 좌표 배열 참조와 1포인트 로딩 약 `0.10ms`를 확인했다. 이 값은 실제 파일 I/O나 대규모 파싱을 포함하지 않으며 환경과 실행마다 달라질 수 있다.
- TypeScript 검사와 Next.js 16.3.3 production build가 통과했고 개발 서버 `/viewer`가 HTTP 200으로 응답했다. 브라우저 제어 런타임의 Windows sandbox 초기화 실패로 자동 UI 상태 전환 검사는 실행하지 못했다.
- 현재 측정으로 데이터 파싱 병목을 주장할 수 없으므로 Worker는 도입하지 않는다. 실제 nuScenes 파일을 연결한 뒤 동일한 경계를 다시 측정한다.

### Phase 6: LiDAR 캐시 최대 크기와 LRU 축출 (2026-09-28)

- `FrameCache` 생성 시 양의 정수 최대 크기를 받게 하고 현재 LiDAR 캐시는 5개로 제한했다. 현재·이전·다음 prefetch 작업 집합 3개와 최근 탐색 Frame 2개가 함께 남을 수 있는 학습용 크기다.
- `Map`의 삽입 순서를 최근 사용 순서로 활용한다. `get()`에 성공한 Frame은 삭제 후 다시 넣고, `set()` 뒤 최대 크기를 넘으면 맨 앞의 가장 오래 사용하지 않은 timestamp를 제거한다.
- 완료 전 요청을 보관하는 Promise Map은 아직 완성된 CPU Frame 캐시가 아니므로 5개 제한에 포함하지 않는다. Promise가 완료돼 `FrameCache.set()`에 들어오는 순간부터 제한을 적용한다.
- 통계에 캐시 항목 수와 최대 크기를 `현재/5개`로 표시해 재생과 seek 중 상한을 확인할 수 있게 했다.
- Node 런타임 검사에서 용량 3 캐시에 `0·500·1000`을 넣고 `0`을 다시 사용한 뒤 `1500`을 추가했을 때 `500`만 제거되고 크기 3이 유지됨을 확인했다.
- TypeScript 검사와 Next.js 16.3.3 production build가 통과했고 `/viewer`가 HTTP 200으로 응답하며 초기 통계에 `0/5개`가 포함됨을 확인했다.
- 현재 가상 원본 Frame은 이미 전부 메모리에 있으므로 이번 단계는 캐시 참조 수의 상한을 보장할 뿐 실제 총 메모리 절감량을 측정한 결과는 아니다.

### Viewer 재생 조작부와 통계 레이아웃 정리 (2026-09-24)

- Canvas와 떨어져 있던 재생 버튼·타임라인을 Canvas 바로 아래로 이동해 장면을 보면서 같은 시야 안에서 seek할 수 있게 했다. 재생 state와 이벤트 처리 로직은 바꾸지 않았다.
- 내용 너비를 따라가던 통계 오버레이의 flex 배치를 고정 폭 4열 grid로 바꿨다. FPS와 LiDAR 캐시 상태 문자열이 바뀌어도 오버레이 전체 너비가 늘었다 줄지 않으며, 작은 화면에서는 2열로 바뀐다.
- `loading`·`hit`·`miss` 상태 전환 자체는 유지했다. 이번 변경은 상태 문자열 변화가 주변 레이아웃을 밀어 크게 깜빡이는 현상을 줄이는 표시 계층 수정이다.
- TypeScript 검사와 Next.js 16.3.3 production build가 통과했고 개발 서버 HMR 컴파일과 `/viewer` HTTP 200 응답을 확인했다. 브라우저 제어 런타임의 Windows sandbox 초기화 실패로 자동 스크린샷 검사는 실행하지 못했다.

### Phase 6: LiDAR 이전·다음 Frame prefetch (2026-09-24)

- 현재 LiDAR Frame을 먼저 조회하거나 로딩해 화면에 전달한 뒤, 원본 Frame 배열에서 바로 이전·다음 timestamp를 찾아 같은 CPU 캐시에 미리 로딩한다. 첫 Frame과 마지막 Frame에서는 존재하는 한쪽만 가져온다.
- 완료된 Frame은 기존 `FrameCache`가 보관하고, 아직 완료되지 않은 로딩은 `Map<number, Promise<LidarFrame | null>>`이 timestamp별로 공유한다. prefetch 도중 사용자가 같은 Frame으로 이동해도 모의 로더를 중복 호출하지 않는다.
- prefetch 완료는 현재 `frame`과 `hit`·`miss`를 바꾸지 않고 캐시 항목 수만 갱신한다. 화면에 표시할 timestamp는 여전히 `currentTimeMs` 이하의 최신 과거 Frame 선택 결과이므로 미래 Frame을 미리 캐시해도 일찍 표시되지 않는다.
- 빠른 seek로 대상이 바뀌면 이전 요청 결과는 현재 화면 state를 덮어쓰지 않지만, 완료된 주변 Frame은 캐시에 남아 이후 탐색에 사용할 수 있다.
- TypeScript 검사와 Next.js 16.3.3 production build가 통과했고 `/viewer`가 기존 개발 서버에서 HMR 재컴파일 후 HTTP 200으로 응답했다. 브라우저 제어 런타임의 Windows sandbox 초기화 실패로 이번 단계의 자동 UI seek 검사는 실행하지 못했다.

### 충돌 선분 clipping 학습 주석 보강 (2026-09-24)

- `clipSegmentToBounds`에 `P(t) = start + t(end - start)`와 `0 <= t <= 1`의 의미를 코드 흐름별 주석으로 기록했다.
- `boundary = start + t × difference`를 정리해 `t = (boundary - start) / difference`로 각 경계 도달 비율을 구하는 과정과 역방향 이동에서 `Math.min`·`Math.max`가 필요한 이유를 설명했다.
- X·Z축에서 허용되는 구간의 교집합을 가장 늦은 진입 비율과 가장 이른 이탈 비율로 좁히고, `entryRatio <= exitRatio`일 때만 공통 구간이 존재하는 이유를 기록했다.
- 각 경로 선분을 독립적으로 `[0, 1]`에서 시작해 검사하고, 최종 비율을 원래 XYZ 선분에 대입해 빨간 충돌 조각의 좌표를 복원한다는 흐름을 명시했다.
- 실행 로직은 바꾸지 않았다. TypeScript 검사와 Next.js 16.3.3 production build 및 `/viewer` 정적 페이지 생성이 통과했다.

### Phase 6: LiDAR 현재 Frame 캐시 (2026-09-23)

- 재생 시각에서 최신 과거 LiDAR Frame의 timestamp를 먼저 선택하고, `FrameCache`의 `Map<number, LidarFrame>`에서 해당 timestamp를 조회한다. 이 선택 단계 자체는 캐시로 생략되지 않는다.
- 첫 접근은 miss로 모의 로더를 호출해 `Float32Array` 좌표를 복사한 `LidarFrame`을 만든다. 재방문은 hit로 같은 Frame 참조를 돌려주어 로더를 다시 호출하지 않는다.
- `useLidarFrameCache`는 컴포넌트 생명주기 동안 CPU 캐시를 유지하고, 빠른 seek 중 이전 로딩 결과가 늦게 끝나도 현재 화면을 덮어쓰지 않게 한다. 해제 시 캐시 참조를 정리한다.
- `useThreeViewer`는 캐시를 소유하지 않는다. 전달받은 LiDAR 좌표를 기존 `lidarPositionAttributeRef`의 GPU Buffer에 복사해 그린다. Trajectory Buffer와 차량 Mesh는 별개다.
- 통계 영역에 `loading`·`hit`·`miss`와 캐시 Frame 수를 표시한다. headless Chrome에서 0초 첫 접근은 miss·15포인트·1개, 12초 첫 접근은 miss·21포인트·2개, 0초 재방문은 hit·15포인트·2개로 확인했다. TypeScript 검사와 production build도 통과했다.
- 현재 가상 시나리오의 원본 LiDAR Frame은 이미 모두 메모리에 있다. 모의 로더의 복사는 실제 파일 파싱을 대신하는 학습용 동작이며, 현 단계에서 성능이나 총 메모리 사용량 개선을 주장하지 않는다. 캐시 축출·실제 로딩 시간 측정은 후속 단계다.

### Viewer 책임 분리 리팩터링 (2026-09-23)

- 702줄이던 `viewer-canvas.tsx`를 78줄의 조합 컴포넌트로 줄였다. 이 파일은 현재 시간에서 Frame을 선택하고 Hook과 표시 컴포넌트를 연결하는 역할만 맡는다.
- `usePlayback`은 재생 시간과 타이머를, `useObjectSelection`은 안정적인 객체 ID와 현재 Frame의 객체 조회를 담당한다.
- `selectScenarioFrames`는 하나의 재생 시각으로 센서별 최신 과거 Frame을 선택하는 순수 함수다.
- `useThreeViewer`는 Canvas에 붙는 Scene·Camera·Renderer·GPU 리소스·Raycaster의 생성, Frame별 갱신과 cleanup을 한 생명주기 안에서 관리한다. 리소스 소유권과 정리 위치가 갈라지지 않도록 Three.js 런타임은 하나의 Hook으로 유지했다.
- 통계, 동기화 정보, 가상 카메라, 선택 객체 정보와 재생 컨트롤을 `_components`의 표시 컴포넌트로 분리했다. 모두 `ViewerCanvas`의 Client Component 경계 아래에서 렌더링된다.
- 역할과 이유가 바로 드러나지 않는 경계에 주석을 추가했다. 코드를 그대로 읽어 주는 주석은 피하고 Buffer 재사용, 좌표 변환, 리소스 소유권과 같은 판단 근거를 기록했다.
- TypeScript 검사와 production build가 통과했다. headless Chrome 회귀 검사에서 센서 Buffer·경로·충돌선 갱신, 보행자 선택과 ID 유지, 빈 공간 선택 해제, 12.4초의 12초 카메라 유지, 재생 진행과 페이지 이탈 cleanup을 확인했다.
- 사용자가 Three.js 객체와 관련 기능을 `useThreeViewer`에 모아 생성·갱신·메모리 정리를 같은 Hook이 책임지게 한 구조라고 설명해 이번 리팩터링의 소유권 원리를 확인했다.

### Phase 5: 전방 카메라 이미지 패널 (2026-09-23)

- `public/mock-camera/`에 정상 주행·보행자 등장·급제동을 구분하는 640×360 가상 SVG 3개를 만들었다. 실제 센서 이미지와 혼동하지 않도록 이미지와 패널에 가상 장면임을 표시했다.
- React가 `findLatestFrameAtOrBefore`로 선택한 Camera Frame의 `imageUrl`을 `<img src>`에 연결하고 촬영 시각을 함께 표시한다. Frame 데이터에는 DOM 이미지나 Three.js Texture를 저장하지 않는다.
- 브라우저가 URL 요청·SVG 디코딩·표시를 담당하며 카메라 패널은 Three.js Scene과 GPU 리소스를 추가하지 않는다.
- `pnpm.cmd build`와 TypeScript 검사를 통과했다. headless Chrome에서 0초 정상 주행, 10초 보행자, 12.4초에는 최신 과거 Frame인 12.0초 보행자, 13초에는 급제동 이미지로 바뀌고 모두 640px 너비로 로드됨을 확인했다.
- 카메라는 1초 주기이므로 12.4초 급제동 Event와 정확히 같은 시각의 Frame이 없다. 미래인 13초 Frame을 미리 쓰지 않고 12초 Frame을 유지하는 인과적 선택 규칙을 확인했다.
- 사용자에게 Camera Frame URL과 브라우저 이미지 객체의 책임 차이를 설명하고 이해를 확인하는 단계가 남아 있다.

### Phase 5: 선택 객체 기본 정보 표시 (2026-09-22)

- 사용자가 교차 결과 배열의 의미와 `userData`에 저장한 객체 ID의 역할을 질문했고, 빈 공간은 `null`, 보행자 hit는 해당 ID라는 점을 함께 확인했다. NDC 변환의 이해 확인은 별도로 남아 있다.
- React의 `selectedObjectId`와 현재 Object Detection Frame의 `objects`를 ID로 대조해 객체를 파생했다. Frame 객체를 별도 선택 state로 보관하지 않아 새 Frame의 신뢰도와 인식 시각이 즉시 반영된다.
- 선택 정보 패널에 ID, 종류, 신뢰도, 너비·길이·높이, 인식 시각을 표시했다. 대상이 없으면 클릭 안내를 표시한다. Three.js 객체와 GPU 리소스는 변경하지 않았다.
- `pnpm.cmd build` 통과. headless Chrome에서 실제 Canvas 클릭 후 12초의 `pedestrian-1`/96%/0.6×0.6×1.8m를 확인했고, 11초 seek 시 같은 ID의 90%로 갱신됐다. 빈 공간 클릭과 객체가 없는 10초 seek에서 패널이 안내 문구로 복귀했다.
- 사용자에게 이번 파생 데이터 흐름을 설명하고 이해를 확인하는 단계가 남아 있다.

## 완료한 작업

- Canvas click의 CSS 좌표를 NDC로 변환하고 Camera에서 `Raycaster` 광선을 만들어 현재 보이는 보행자 Mesh와 교차하는지 검사했다.
- 안정적인 `ObjectDetection.id`를 React 선택 상태로 저장하고 최신 ID는 Mesh `userData`에 반영해 마운트 시 click handler의 오래된 Frame closure를 피했다.
- 같은 ID가 다음 Detection Frame에 있으면 선택을 유지하고, 빈 공간을 클릭하거나 현재 Frame에서 대상이 사라지면 선택을 해제했다.
- 선택된 보행자는 기존 wireframe Material의 색만 주황색에서 자홍색으로 바꾸며 Geometry와 Material을 추가 생성하지 않았다.
- Raycaster가 숨긴 Mesh도 검사하는 현재 Three.js 동작에 맞춰 `visible`을 먼저 확인하고, cleanup에서 Canvas click listener와 Material ref를 정리했다.
- 차량 중심 경로로 차량·보행자 footprint의 겹침을 판정할 수 있도록 보행자 XZ 영역을 차량 반폭·반길이만큼 확장했다.
- 경로의 인접한 두 점을 선분으로 보고 slab 방식으로 확장 영역과 겹치는 정확한 시작·끝 위치를 계산하는 순수 함수를 분리했다.
- 현재 mock의 확장 영역 X `[-1.2, 1.2]`, Z `[17.45, 22.55]`를 기준으로 12.0초 계획의 Z `17.45 → 20`만 충돌 구간이 됨을 확인했다.
- 12.4초 급제동 계획은 최대 Z 15.6에서 끝나므로 충돌 구간이 사라지게 했다.
- 최대 3개 충돌 선분을 담는 숫자 18개의 재사용 Buffer와 빨간 `LineSegments`를 추가하고 `needsUpdate`와 `drawRange`로 현재 구간만 그리게 했다.
- 충돌선을 기존 노란 경로보다 0.02m 높게 표시하고 cleanup에서 새 Geometry와 Material을 정리했다.
- 현재 판정은 yaw 0, 직선 경로와 정지 보행자를 가정하며 회전 박스와 연속 충돌 판정은 미래 데이터가 갖춰질 때 확장하기로 했다.
- 사용자가 단순 확장 사각형은 yaw가 평행한 조건을 가정한다는 한계를 짚고, 커브와 회전을 포함한 실제 충돌 판정 방법을 질문했다.
- 현재 재생 시각 이하의 최신 Trajectory Frame을 선택해 그 시점에 이미 존재하던 Planning만 표시했다.
- 최대 4개 경로점용 `Float32Array`, `BufferAttribute`, `BufferGeometry`와 노란색 `Line`을 한 번 만들고 Frame 사이에서 재사용했다.
- 선택된 계획의 위치를 기존 Buffer에 복사하고 `needsUpdate`, `drawRange`와 `computeBoundingSphere()`를 갱신했다.
- Grid와의 깊이 충돌을 피하도록 렌더 좌표의 Y에만 0.05m를 더하고 원본 Trajectory 데이터는 유지했다.
- 서로 다른 Planning 결과 사이를 보간하지 않아 실제로 생성되지 않은 중간 계획을 화면이 만들어 내지 않게 했다.
- 과거 계획과 이후 실제 위치의 차이는 정량화할 중요한 지표지만, 새 계획으로의 정상 변경 여부와 함께 해석해야 함을 확인했다.
- 차량 크기 `[1.8, 4.5, 1.5]`를 Frame마다 반복하지 않고 `ScenarioData.egoVehicleSize`에 한 번 저장했다.
- 현재 재생 시각 이하의 최신 Vehicle State를 선택하고 위치와 yaw를 초록색 차량 Mesh에 반영했다.
- 지면 위 차량 기준점인 `position.y`에 높이 절반을 더해 차량 박스의 하부가 지면에 닿도록 했다.
- 보행자와 차량 Mesh가 같은 단위 `BoxGeometry`를 공유하고 색상이 다른 Material만 각각 소유하도록 변경했다.
- 현재 단계는 Vehicle State 사이 위치·yaw를 보간하지 않고 기록된 위치를 유지하다 다음 Frame 시각에 갱신한다.
- 단위 `BoxGeometry`와 주황색 wireframe `MeshBasicMaterial`을 한 번 생성하고 같은 보행자 Mesh를 Frame 사이에서 재사용했다.
- Object Detection에 보행자가 없으면 박스를 숨기고, 있으면 `center`, `size`와 `yawRadians`를 위치·축별 크기·Y축 회전에 반영했다.
- `[width, length, height]`를 Three.js X·Y·Z 축에 맞게 `scale(width, height, length)`로 변환했다.
- cleanup에서 보행자 Box Geometry와 Material을 명시적으로 `dispose()`하도록 했다.
- `null`은 원시값이라 `null → null`이면 effect 의존성이 변하지 않으며, 현재 mock에서는 빈 Object Detection Frame 참조가 1초마다 바뀐다는 차이를 코드 주석으로 남겼다.
- 사용자가 박스를 삭제·재생성하지 않고 메모리에 유지한 채 `visible`로 draw call을 제어하면 반복 할당과 GPU 리소스 생성·해제 비용을 피할 수 있다고 설명했다.
- 최대 LiDAR Frame 크기인 21개 포인트용 Buffer를 한 번 생성하고 선택 Frame의 좌표를 같은 Buffer에 복사하도록 변경했다.
- `DynamicDrawUsage`, `needsUpdate`와 `drawRange`를 사용해 GPU Buffer를 재사용하면서 현재 Frame의 15개 또는 21개 포인트만 그리도록 했다.
- 선택된 Camera Frame의 `imageUrl`과 Object Detection의 객체 수·ID를 동기화 정보 카드에 표시했다.
- LiDAR 포인트 수 표시를 고정 10,000개에서 현재 선택된 Frame의 실제 포인트 수로 변경했다.
- `mockScenario.events`를 순회하고 `timestampMs / durationMs * 100`으로 각 이벤트의 타임라인 위치를 계산했다.
- `12.4초` 급제동 이벤트를 `82.666…%` 위치의 빨간 마커와 접근성 이름으로 표시했다.
- range 손잡이의 이동 구간과 마커 기준 구간을 맞추고 마커가 타임라인 드래그 입력을 막지 않게 했다.
- `findLatestFrameAtOrBefore`로 현재 재생 시각 이하의 가장 최신 Frame만 선택해 미래 센서 데이터를 미리 표시하지 않도록 했다.
- 같은 `currentTimeMs`에서 Camera·LiDAR·Object Detection을 각각 선택하고 Frame 시각과 재생 시각의 차이를 Viewer에 표시했다.
- 선택 결과를 별도 state로 복제하지 않고 `currentTimeMs`에서 파생하며, `useMemo`와 이진 탐색은 실제 병목이 측정될 때 검토하도록 `TODO`로 남겼다.
- `timestampMs`가 있는 어떤 Frame에도 재사용할 수 있는 제네릭 `findNearestFrame` 함수를 추가했다.
- 목표 재생 시각과 각 Frame의 절대 시간 차이를 비교하고, 동률이면 이전 Frame을 선택하며, 빈 배열이면 `null`을 반환하도록 했다.
- 작은 가상 데이터에서는 이해하기 쉬운 선형 탐색을 사용하고 실제 병목을 측정하기 전에는 이진 탐색을 도입하지 않기로 했다.
- `currentTimeMs`를 값으로 사용하는 0~15,000ms range 타임라인을 추가했다.
- 타임라인을 100ms 단위로 이동하고 조작 시 재생을 정지해 seek 결과를 유지하도록 했다.
- range의 밀리초 값을 `aria-valuetext`에서 초 단위 문자열로 제공했다.
- `isPlaying` state와 재생·정지 버튼을 추가했다.
- 100ms interval의 고정 횟수가 아니라 `performance.now()`의 실제 경과 시간으로 `currentTimeMs`를 계산했다.
- 정지 후 이어서 재생하고, 15초에 자동 정지하며 끝에서 다시 재생하면 0초로 돌아가게 했다.
- 재생 타이머 cleanup을 Three.js 렌더 루프 cleanup과 독립적으로 관리했다.
- `ViewerCanvas`에 밀리초 단위의 `currentTimeMs` React state를 만들고 초기값을 `0`으로 설정했다.
- 현재 재생 시각과 `mockScenario.durationMs`를 초 단위로 변환해 `0.0 / 15.0초`로 표시했다.
- 현재 Trajectory는 내 차량의 Planning 결과이며 물체의 관측 히스토리·속도와 미래 예측은 별도 책임임을 구분했다.
- 모든 데이터 스트림을 묶는 `ScenarioData`와 0~15초의 `mockScenario`를 정의했다.
- Camera는 1,000ms, LiDAR는 500ms 간격으로 생성해 서로 다른 수집 주기를 데이터로 표현했다.
- 10초 보행자 등장, 11초 객체 인식, 12초 충돌 예상, 12.4초 급제동과 13.4초 정지를 서로 독립된 데이터 스트림에 표현했다.
- 12초 Trajectory의 2,000ms 뒤 예상 위치가 보행자 중심과 겹치고, 실제 차량은 급제동 후 그 전에 정지하도록 구성했다.
- 특정 시각에 발생한 사건을 나타내는 `ScenarioEvent`를 정의했다.
- Event에 고유 `id`, 공통 시간축의 `timestampMs`, 현재 첫 데모에서 허용하는 `"emergency-braking"` 타입을 포함했다.
- Event를 Vehicle State와 분리된 스트림으로 관리해 사건 목록과 타임라인 마커를 독립적으로 조회하기로 했다.
- 실제 차량 상태의 측정 시각, 위치·방향, 속도와 가속도를 나타내는 `VehicleStateFrame`을 정의했다.
- 급제동 사건은 Vehicle State의 boolean으로 중복 저장하지 않고 독립 Event로 분리하기로 했다.
- Trajectory 점의 예상 시각과 같거나 가장 가까운 Vehicle State의 실제 위치를 공통 시간축에서 비교하기로 했다.
- 한 시점에 Planning이 생성한 미래 예상 경로를 나타내는 `TrajectoryFrame`과 개별 `TrajectoryPoint`를 정의했다.
- 각 경로 점에 생성 시점으로부터의 `offsetMs`와 예상 `position`을 두고 절대 예상 시각을 두 값의 합으로 계산하기로 했다.
- 과거 로그 안의 Trajectory는 당시 관점의 미래 예측이며 이후 실제 Vehicle State와 구분해 비교하기로 했다.
- 한 시점의 인식 결과를 나타내는 `ObjectDetectionFrame`과 개별 인식 객체 `ObjectDetection`을 정의했다.
- 객체에 프레임 사이에서 유지할 `id`, 차량·보행자 분류, 신뢰도와 3D 박스 중심·크기·yaw를 포함했다.
- 객체 배열의 인덱스가 아니라 안정적인 `id`로 같은 실제 객체를 선택하고 추적하기로 했다.
- `CameraFrame`에 촬영 시점 `timestampMs`와 직렬화 가능한 이미지 위치 `imageUrl`을 정의했다.
- Camera 데이터에는 브라우저 이미지 객체나 Three.js Texture를 넣지 않고 실제 로딩 책임을 UI·렌더링 계층에 남겼다.
- `LidarFrame`에 측정 시점 `timestampMs`와 연속 좌표 `Float32Array`인 `positions`를 정의했다.
- 포인트 수는 `positions.length / 3`으로 계산하고 중복 필드로 저장하지 않기로 했다.
- 순수 센서 데이터가 Three.js에 종속되지 않도록 `BufferAttribute`와 `BufferGeometry`는 Frame 타입에 넣지 않았다.
- 모든 Frame과 Event의 시간 필드를 `timestampMs`로 통일하고 가상 시나리오 시작을 `0ms`로 정했다.
- 시나리오 내부 시간은 정수 밀리초로 저장하고 화면에 표시할 때만 초 단위로 변환하기로 했다.
- rAF의 timestamp는 브라우저 실행 시계이며 센서 시각이 아니므로 프레임 간 경과 시간 계산에만 사용하기로 했다.
- 센서별 주기가 다르므로 같은 배열 인덱스를 맞추지 않고, 이후 재생 시각과 각 Frame의 `timestampMs` 차이로 Frame을 선택하기로 했다.
- 사용자가 실제 화면에서 `측정 중 → 60 FPS` 전환을 확인했다.
- `POINTS_PER_SIDE = 10`인 포인트 100개와 `POINTS_PER_SIDE = 100`인 포인트 10,000개를 각각 측정했으며 둘 다 60 FPS였다. 두 장면 모두 현재 모니터 주사율과 rAF의 프레임 예산 안에서 실행됐다는 뜻이며 CPU·GPU 비용이 같다는 뜻은 아니다.
- 모듈 상수를 바꾼 이번 비교는 각 설정으로 Geometry를 새로 만든 뒤의 정상 상태 렌더링을 측정했다. 실행 중 Buffer 크기를 바꾸거나 일부 좌표를 갱신하는 성능은 측정하지 않았다.
- 사용자가 rAF timestamp의 밀리초 단위와 `렌더 횟수 × 1000 / 실제 경과 밀리초`가 1초 기준 평균 FPS가 되는 이유, 매 프레임이 아니라 약 1초마다 표시용 React state만 갱신하는 이유를 설명했다.
- 포인트 생성과 통계 표시가 같은 `POINT_COUNT` 상수를 사용하게 해 실제 포인트 수와 UI 값이 함께 바뀌도록 했다.
- 기존 rAF에서 렌더 횟수를 세고 실제 경과 시간이 1초 이상일 때 평균 FPS를 계산하며, React의 표시용 state는 약 1초에 한 번만 갱신한다.
- Canvas 위에 포인트 수 10,000과 FPS를 보여 주는 통계 UI를 추가했다. 첫 샘플 전에는 `측정 중`을 표시하고 숫자는 고정 폭으로 정렬한다.
- FPS 측정용 timer를 따로 만들지 않아 기존 `cancelAnimationFrame()`이 렌더 루프와 측정을 함께 중지한다.
- 사용자가 `Points`는 Mesh와 비슷한 하나의 렌더링 객체지만 점 primitive를 사용하고, 위치는 점마다 다른 Attribute이며 Material의 색상과 크기는 한 draw call의 모든 점이 공유함을 설명했다.
- 사용자가 `sizeAttenuation`은 GPU vertex shader가 각 점의 카메라 공간 깊이를 사용해 먼 점의 크기를 줄이는 계산이며 점 사이의 보간이 아님을 설명했다.
- 하나의 `PointsMaterial`에서 모든 점에 공통 적용되는 색상을 밝은 청록색 `0x38bdf8`, 크기를 `0.06`으로 조정했다.
- Material 변경은 위치 `Float32Array`, `BufferAttribute`, Geometry와 `Points` 개수를 바꾸지 않으며 기존 cleanup의 `pointsMaterial.dispose()`를 그대로 사용한다.
- 설치된 Three.js에서 `sizeAttenuation`의 기본값이 `true`이고 PerspectiveCamera의 깊이에 따라 점의 화면 크기를 조절함을 소스와 런타임으로 확인했다.
- 사용자가 10,000개 점에 좌표가 세 개씩 필요하고 `Float32` 한 요소가 4바이트라서 위치 데이터가 120,000바이트임을 설명했다. 또한 하나의 `Points`가 모든 좌표를 담은 Geometry를 참조하는 구조를 설명했다.
- 100개처럼 짝수 개의 점을 일정 간격으로 배치하면 원점은 가운데 두 점 사이에 놓이며, `((개수 - 1) * 간격) / 2`를 빼야 양 끝 좌표가 원점 대칭이 됨을 확인했다.
- 같은 `Float32Array`·`BufferAttribute`·`Points` 구조를 유지한 채 가상 포인트를 10×10에서 100×100, 총 10,000개로 확장했다.
- 숫자 30,000개가 120,000바이트를 차지하고 `itemSize: 3`인 Attribute의 `count`가 10,000임을 Three.js 런타임에서 확인했다.
- 점 사이 간격을 0.1로 두고 XZ 좌표를 `-4.95~4.95`에 배치해 `GridHelper(10, 10)` 범위 안을 채웠다.
- Viewer의 정적 안내 문구도 실제 포인트 수인 10,000개로 맞췄다.
- 사용자가 rAF 취소는 다음 콜백의 실행을 막으며, 살아 있는 콜백의 closure가 객체를 참조하면 GC가 회수하지 못함을 설명했다.
- 사용자가 `scene.clear()`의 자식 연결 해제와 `dispose()`의 그래픽 리소스 정리를 구분했다. Grid는 Geometry와 Material 모두 정리하며 현재 Renderer는 WebGL 기반임을 보완 설명했다.
- 기존 `ViewerCanvas` effect에서 `Vector3` 100개를 만들고 `BufferGeometry.setFromPoints()`, `PointsMaterial`, `Points`로 한 묶음의 점을 추가했다.
- 점은 10×10 배열, XZ 간격 0.5, 높이 0.25로 배치하고 노란색과 크기 0.1을 적용했다. 좌표와 리소스는 매 프레임 새로 생성하지 않는다.
- 기존 cleanup에 포인트 Geometry와 Material의 `dispose()`를 추가하고 Viewer의 안내 문구를 현재 화면에 맞췄다.
- 사용자가 좌표, Geometry, Material과 하나의 `Points`가 맡는 역할 및 Geometry·Material의 정리 시점을 설명해 포인트 100개 구성의 이해를 확인했다.
- Canvas의 동일성은 `id`가 아니라 React가 비교하는 컴포넌트 타입, 렌더 트리 위치와 `key`에 따라 결정됨을 확인했다.
- 설치된 Three.js 소스에서 `setFromPoints()`가 `Vector3[]`의 좌표를 중간 JavaScript 배열에 모은 뒤 새 `Float32Array` 기반 `Float32BufferAttribute`로 복사하는 흐름을 확인했다.
- 런타임 검사에서 100개 좌표가 `itemSize` 3, `count` 100, 숫자 300개인 위치 Attribute가 되며 원본 `Vector3` 수정은 변환된 Attribute에 자동 반영되지 않음을 확인했다.
- 현재처럼 100개를 마운트 시 한 번 만드는 비용은 작지만, 큰 포인트클라우드를 Frame마다 객체 배열로 만들면 객체 할당과 변환 복사가 늘어나는 한계를 확인했다.
- 사용자가 원본 `Vector3`와 변환된 Geometry의 위치 데이터가 별개인 이유와, 큰 객체 배열에서 추가 할당과 반복 변환이 부담이 될 수 있음을 설명했다.
- 한 점의 위치 변경은 Geometry 전체 재생성을 요구하지 않으며, 기존 위치 배열의 세 요소와 GPU Buffer의 해당 범위만 갱신할 수 있음을 설치된 Three.js 소스로 확인했다.
- rAF의 `render()`는 모든 점을 다시 그리지만 기존 좌표를 JavaScript에서 다시 계산하는 과정은 아니며, 현재 Geometry와 GPU Buffer를 재사용함을 확인했다.
- `Float32Array(300)`에 포인트 100개의 좌표를 연속 배치하고, 점 `i`가 `i * 3`부터 세 슬롯을 사용함을 런타임에서 확인했다.
- `Vector3[]`와 `setFromPoints()`를 제거하고 직접 만든 `Float32Array`를 `BufferAttribute`의 입력으로 연결했다.
- `BufferAttribute`가 입력 배열을 같은 참조로 보관하고 `itemSize: 3`, `count: 100`으로 해석하는 것을 런타임에서 확인했다.
- 이전 방식과 새 방식의 위치 숫자 300개를 비교해 불일치가 없음을 확인했다.
- Scene 순회는 좌표 배열을 비교하지 않으며, `needsUpdate`가 올린 Attribute 버전을 Renderer의 캐시 버전과 비교해 GPU 재전송 여부를 정함을 설치된 Three.js 소스로 확인했다.
- 변화가 없는 Attribute는 기존 GPU Buffer를 재사용하지만 `renderer.render()`마다 점을 그리는 draw call은 다시 발생함을 확인했다.
- 빈 `main` 브랜치와 GitHub `origin` 연결 상태를 확인했다.
- 원격 저장소에 아직 브랜치가 없어 pull할 변경이 없음을 확인했다.
- GitHub Desktop 내장 Git으로 저장소를 관리하기로 결정했으며 Git for Windows CLI는 별도로 설치하지 않았다.
- Node.js `24.20.0`, npm `11.19.0`, pnpm `11.24.0`을 설치하고 명령 실행을 확인했다.
- Next.js App Router와 TypeScript 프로젝트를 최소 구성으로 초기화했다.
- Tailwind CSS, ESLint, React Compiler, React Three Fiber는 추가하지 않았다.
- Three.js `0.185.1`과 `@types/three` `0.185.4`를 설치했다.
- DriveScope 작업 규칙과 프로젝트 안내 문서를 작성했다.
- `AGENTS.md`, `CLAUDE.md`, `docs/`를 처음에는 로컬 전용으로 두었지만, 두 컴퓨터의 Codex가 같은 기준을 사용하도록 Git 추적 문서로 전환했다.
- `main`에 첫 커밋 `8d7c3f2 초기 환경 구성`을 만들고 `origin/main`과 동기화했다.
- `main`에서 `feat/phase-1-three-scene` 브랜치를 생성했다.
- 홈에서 Viewer로 이동하는 `Link`와 `/viewer` 페이지를 추가했다.
- 홈과 Viewer 페이지를 Server Component로 유지하고 Three.js 코드는 추가하지 않았다.
- `ViewerCanvas`만 Client Component로 분리하고 React가 소유하는 빈 `<canvas>`와 DOM `ref`를 만들었다.
- CSS Module로 Canvas의 크기와 배경을 지정해 빈 영역을 확인할 수 있게 했다.
- `ViewerCanvas`의 `useEffect`에서 빈 Three.js `Scene`을 만들고 cleanup에서 자식 목록을 비우도록 했다.
- 같은 `useEffect`에서 Canvas의 현재 비율로 `PerspectiveCamera`를 만들고, 위치 `(5, 5, 5)`에서 원점을 바라보도록 설정했다.
- 사용자가 세로 `fov`, Canvas `aspect`, `near`·`far`, Camera 위치·방향과 Renderer가 없을 때 화면이 비는 이유를 설명했다.
- `WebGLRenderer`에 React가 소유하는 Canvas를 전달하고, 현재 CSS 크기로 drawing buffer와 viewport를 설정했다.
- `renderer.render(scene, camera)`를 한 번 호출하고 cleanup에서 `renderer.dispose()`로 Renderer 리소스를 정리하도록 했다.
- 사용자가 1회 렌더는 화면에 유지되고 장면이 바뀔 때 새 프레임을 그리려면 다시 렌더해야 한다는 차이를 확인했다.
- `GridHelper(10, 10)`를 Scene의 자식으로 추가해 원점을 중심으로 한 XZ 평면의 공간 기준을 만들었다.
- Grid는 조명을 계산하지 않는 선 재질을 사용하므로 이번 단계에 Light를 추가하지 않았다.
- cleanup에서 `grid.dispose()`로 Grid가 가진 Geometry와 Material을 정리한 뒤 Scene과 Renderer를 정리하도록 했다.
- `/viewer`의 안내 문구를 빈 Canvas가 아닌 공간 기준 Grid를 표시하는 Canvas라는 현재 상태에 맞췄다.
- 사용자가 Grid의 전체 크기와 분할 수, 조명을 계산하지 않는 선 재질, Scene 분리와 GPU 리소스 정리의 차이를 설명했다.
- `handleResize`에서 Canvas의 현재 CSS 크기를 읽어 `camera.aspect`를 갱신하고 `camera.updateProjectionMatrix()`를 호출하도록 했다.
- resize 처리에서 `renderer.setSize(..., false)`로 drawing buffer와 viewport를 갱신하고, 실제 그리기는 이후 추가한 렌더 루프가 담당하도록 했다.
- 컴포넌트 마운트 시 resize 처리를 한 번 실행하고 `window` 이벤트를 등록하며, cleanup에서 같은 핸들러를 제거하도록 했다.
- 사용자가 `aspect`는 설정값이고 `updateProjectionMatrix()`가 Camera 내부의 실제 투영 행렬을 다시 계산하며 `render()`가 그 행렬을 사용한다는 차이를 설명했다.
- 최초 `requestAnimationFrame`을 하나만 예약하고, `renderFrame`이 Scene을 그린 뒤 다음 프레임 하나를 다시 예약하도록 했다.
- 가장 최근 animation frame ID를 계속 저장하고 cleanup에서 `cancelAnimationFrame()`으로 먼저 취소하도록 했다.
- 연속 렌더 루프가 그리기를 담당하므로 resize 핸들러에서는 중복 `renderer.render()` 호출을 제거했다.
- 매 프레임 React state를 갱신하지 않고 effect 내부의 Three.js 런타임에서 직접 렌더링하도록 유지했다.
- 사용자가 rAF는 동기 재귀가 아니라 브라우저가 다음 화면 갱신에 맞춰 한 번씩 실행하는 예약이며, Canvas 픽셀 갱신에는 매 프레임 React 비교가 필요하지 않음을 설명했다.
- 설치된 Three.js 소스를 기준으로 `GridHelper.dispose()`, `Scene.clear()`와 `WebGLRenderer.dispose()`의 실제 범위를 감사했다.
- 현재 cleanup 순서가 외부 실행 차단, 사용자 GPU 리소스 해제, Scene 연결 해제, Renderer 내부 정리 순서임을 확인했다.
- Camera와 Scene은 JS 객체이므로 별도 `dispose()`가 필요 없고 Canvas DOM은 React가 소유하므로 직접 제거하지 않는 것이 맞음을 확인했다.
- 필수 cleanup 누락이 없어 이번 감사에서는 애플리케이션 코드를 수정하지 않았다.
- Phase 1을 완료 처리하고 코드와 공유 문서를 `6048ba1 feat: Viewer Three.js 기본 장면 완성`으로 commit한 뒤 GitHub Desktop에서 `origin`에 push했다.
- 이후 승인된 단계는 검증과 문서 갱신 후 Codex가 현재 브랜치에 commit까지만 하고, `origin` push는 사용자가 GitHub Desktop에서 직접 수행하도록 작업 규칙을 변경했다.

## 검증 결과

### Phase 5: 보행자 선택 (2026-09-19)

- TypeScript Compiler를 `--noEmit --incremental false`로 실행해 오류 없이 통과했다.
- Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성을 통과했다.
- 실제 Three.js Camera와 보행자 `BoxGeometry`를 같은 transform으로 구성하고, 박스 중심을 투영한 NDC에서 Raycaster 교차 1회, 빈 NDC에서 0회를 확인했다.
- 설치된 Three.js 0.185.1에서 `visible = false`인 Mesh도 Raycaster 교차 결과에 포함됨을 재현해 handler의 표시 여부 선검사가 필요함을 확인했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 Canvas와 타임라인 마크업을 포함함을 확인했다.
- 현재 환경에는 연결 가능한 브라우저가 없어 클릭 뒤 주황색에서 자홍색으로 바뀌는 WebGL 화면, 빈 공간 해제, Frame 간 선택 유지, 11초 이전 seek 시 해제와 재등장만으로 자동 재선택되지 않는 동작은 자동 검사하지 못했다. 수동 확인 항목으로 남아 있다.
- 코드 리뷰에서 CSS 영역 기준 NDC 계산, seek 직후 행렬 갱신, 안정적인 ID 유지, 숨은 Mesh 방지, click listener cleanup과 기존 Material 재사용을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 5: 충돌 예상 구간 강조 (2026-09-17)

- 실제 `mockScenario`와 구현 함수를 직접 실행해 11.9초에는 충돌 없음, 12.0초와 12.3초에는 Z `17.45 → 20` 한 구간, 12.4초에는 충돌 없음이 계산됨을 확인했다.
- 양 끝점이 영역 밖인 관통 선분, 영역과 평행한 외부 선분, 완전히 내부인 선분과 경계 위 선분을 구현 함수로 검사해 모두 통과했다.
- TypeScript Compiler를 `--noEmit --incremental false`로 실행해 오류 없이 통과했다.
- Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성을 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 Canvas, 타임라인과 재생 컨트롤 마크업을 포함함을 확인했다.
- 현재 환경에는 연결 가능한 브라우저가 없어 빨간 `LINES` draw call과 실제 색상 전환은 자동 검사하지 못했다. 12.0초와 12.4초의 화면 비교가 수동 확인 항목으로 남아 있다.
- 코드 리뷰에서 충돌 Buffer 최대 용량, `drawRange` 정점 수, effect 의존성 및 Geometry·Material cleanup이 현재 범위와 일치함을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 5: 예상 주행 경로 3D 선 (2026-09-17)

- 실제 타임라인을 `12_000ms`로 이동했을 때 UI의 `aria-valuetext`가 `12.0초`이고, WebGL이 기존 Planning 경로를 `drawArrays(LINE_STRIP, 0, 3)`으로 렌더링함을 확인했다.
- `12_400ms`에서는 UI가 `12.4초`로 갱신되고 급제동 Planning 경로의 4개 점을 `drawArrays(LINE_STRIP, 0, 4)`로 렌더링함을 확인했다.
- 두 시점에서 LiDAR는 보행자 포인트를 포함한 21개 점을 그렸고, 계획선과 보행자·차량 박스가 같은 3D 장면에 표시됨을 스크린샷으로 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 5: 차량 3D 바운딩 박스 (2026-09-17)

- `0ms`부터 차량 wireframe draw call이 발생해 Vehicle State가 존재하는 전체 재생 구간에서 차량 박스가 표시됨을 확인했다.
- `12_400ms`에서 초록색 차량 박스가 Vehicle State의 `Z=13.6m` 위치에 있고 주황색 보행자 박스와 함께 표시됨을 확인했다.
- `13_400ms`에서 차량 박스가 `Z=15.6m`로 이동해 보행자 앞에서 정지한 화면을 확인했다.
- `12_400ms`와 `13_400ms` 모두 차량과 보행자의 wireframe `drawElements(LINES, 72)`가 렌더링됨을 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 5: 보행자 3D 바운딩 박스 (2026-09-17)

- 실제 타임라인 입력으로 `10_900ms`를 선택했을 때 Object Detection이 비어 있고 보행자 박스 draw call이 발생하지 않음을 확인했다.
- 포커스된 타임라인에서 오른쪽 방향키로 `11_000ms`에 이동했을 때 `pedestrian-1`이 선택되고 주황색 wireframe 박스의 `drawElements(LINES, 72)`가 매 렌더에 추가됨을 확인했다.
- 다시 왼쪽 방향키로 `10_900ms`에 돌아갔을 때 박스 draw call이 사라지는 것을 확인했다.
- 1280×900 headless Chrome 화면에서 LiDAR 보행자 포인트 위치에 주황색 박스가 표시됨을 확인했다.
- `center.y = 0.9`, `height = 1.8`인 가상 데이터 때문에 박스 바닥이 `y=0`에 닿으며 렌더러가 지면에 강제로 붙이지 않는다는 원리를 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 선택된 센서 Frame의 실제 화면 반영 (2026-09-16)

- 초기 `0ms`에서 Camera `/mock-camera/road-clear.svg`, LiDAR 15개, Object Detection 객체 없음이 표시됨을 확인했다.
- 타임라인을 실제 마우스 입력으로 `11_000ms`로 이동한 뒤 Camera `/mock-camera/pedestrian.svg`, LiDAR 21개, Object Detection `pedestrian-1`이 함께 갱신됨을 확인했다.
- WebGL의 포인트 draw call을 계측해 초기에는 15개, 11초에는 21개 정점만 그려짐을 확인했다.
- 1280×900 headless Chrome 화면에서 타임라인 seek 직후 LiDAR 포인트와 세 센서 정보 카드가 함께 바뀌는 것을 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- 실행 중인 `/viewer`가 HTTP 200으로 응답했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 급제동 이벤트 타임라인 마커 (2026-09-16)

- `12_400 / 15_000 * 100`의 결과인 `82.66666666666667%`가 급제동 마커의 인라인 위치로 렌더링됨을 확인했다.
- `/viewer` 초기 HTML에 `급제동 12.4초` 문구와 `viewer-timeline`의 label·input 연결이 포함됨을 확인했다.
- 1280×900 headless Chrome 화면에서 타임라인 오른쪽의 해당 비율 위치에 빨간 급제동 마커와 문구가 표시됨을 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- 실행 중인 `/viewer`가 HTTP 200으로 응답했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 서로 다른 주기의 센서 Frame 동기화 (2026-09-16)

- `12_400ms`에서 Camera·LiDAR·Object Detection 모두 미래 Frame을 선택하지 않고 각 배열의 최신 과거 Frame인 `12_000ms`를 선택함을 확인했다.
- 빈 배열과 첫 Frame보다 이른 목표 시각에서 `findLatestFrameAtOrBefore`가 `null`을 반환함을 확인했다.
- Viewer 초기 화면에서 세 센서의 `0.0초` Frame과 재생 시각 차이 `0ms`가 표시됨을 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- 실행 중인 `/viewer`가 HTTP 200으로 응답하고 동기화된 Camera·LiDAR·Object Detection 항목을 포함함을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 최근접 Frame 선택 함수 (2026-09-16)

- `12_400ms`에서 Camera `12_000ms`, LiDAR `12_500ms`, Object Detection `12_000ms`, Trajectory와 Vehicle State `12_400ms`가 선택됨을 실제 `mockScenario`로 확인했다.
- `0ms`와 `1_000ms` 사이의 `500ms` 동률에서 이전 `0ms`가 선택되고 빈 배열에서는 `null`이 반환됨을 확인했다.
- `pnpm exec tsc --noEmit`: TypeScript 오류 없이 통과했다.
- `pnpm build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 타임라인 드래그 (2026-09-16)

- `currentTimeMs`를 값으로 사용하는 제어된 range input을 추가하고 `valueAsNumber`로 선택 시각을 반영했다.
- range의 `min=0`, `max=15000`, `step=100`, 초기 `value=0`을 실행 중인 `/viewer` 응답에서 확인했다.
- 타임라인 변경 시 `isPlaying`을 false로 바꿔 활성 재생 interval이 선택한 시각을 덮어쓰지 않게 했다.
- `aria-valuetext`가 현재 밀리초 값을 `0.0초`, `12.4초` 같은 접근성용 문자열로 변환하며 재생 계산에는 관여하지 않음을 확인했다.
- 사용자가 재생을 멈추지 않으면 기존 interval과 드래그 입력이 같은 state를 갱신해 선택 시각이 흔들리거나 덮어써질 수 있다고 설명했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `pnpm.cmd build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 초기 재생 버튼, Canvas와 range 타임라인을 포함함을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 재생과 정지 (2026-09-16)

- `isPlaying` state에 따라 버튼 문구와 재생 interval이 함께 시작·정지하도록 구현했다.
- 재생 기준 시각은 React 렌더링에 사용하지 않는 ref에 보관하고 100ms마다 실제 경과 시간을 측정해 `currentTimeMs`를 갱신한다.
- 15,000ms에서 자동 정지하고 끝에서 다시 재생하면 0ms부터 시작하도록 했다.
- 재생 effect cleanup이 interval을 제거하며 기존 Three.js 초기화 effect와 rAF 렌더 루프는 변경하지 않았다.
- 사용자가 `setInterval`은 정확한 주기를 보장하지 않으므로 재생 시작 시각과 callback 시각의 실제 차이를 계산해 state에 반영해야 한다고 설명했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `pnpm.cmd build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 초기 `재생` 버튼, 재생 시간과 Canvas 마크업을 포함함을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 4: 현재 재생 시간 상태 (2026-09-16)

- `ViewerCanvas`의 `currentTimeMs` state를 `0ms`로 초기화하고 `mockScenario.durationMs`와 함께 초 단위로 표시했다.
- 현재 단계에서는 state setter, 자동 시간 증가, 재생 버튼, Frame 선택과 Three.js 데이터 갱신을 추가하지 않았다.
- 사용자가 시간축 변경을 화면에 보여 주기 위해 `currentTimeMs`를 React state로 관리한다고 설명했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `pnpm.cmd build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 `재생 시간`, `0.0 / 15.0초` 마크업을 포함함을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: 가상 급제동 시나리오 데이터 (2026-09-15)

- `ScenarioData`가 시나리오 식별자·길이와 여섯 종류의 Frame·Event 배열을 하나로 묶도록 정의했다.
- 15,000ms 시나리오에 Camera 16개, LiDAR 31개, Object Detection 16개, Trajectory 5개, Vehicle State 18개와 Event 1개가 생성됨을 Node 런타임에서 확인했다.
- 모든 스트림이 `timestampMs` 오름차순이며 첫 보행자 인식은 11,000ms, 급제동 Event는 12,400ms임을 확인했다.
- 12,400ms Vehicle State의 가속도는 `-4m/s²`, 13,400ms의 속도는 `0m/s`임을 확인했다.
- 사용자가 Camera와 LiDAR는 같은 배열이 아니므로 같은 인덱스를 사용하지 않고 재생 시각과 각 스트림의 timestamp를 비교해 Frame을 각각 선택해야 한다고 설명했다.
- 가상 카메라 URL이 가리키는 SVG 파일과 Viewer 연결은 이번 데이터 모델 범위에 포함하지 않았다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `pnpm.cmd build`: Next.js 16.3.3 production build와 `/viewer` 정적 페이지 생성이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: Event 타입 (2026-09-15)

- `ScenarioEvent`에 사건을 구별하는 `id`, 발생 시각 `timestampMs`, 사건 종류 `type`을 정의했다.
- 현재 `type`은 첫 데모에 필요한 `"emergency-braking"`만 허용하고 실제로 다른 사건이 필요할 때 문자열 유니온을 확장하기로 했다.
- 사용자가 Event를 독립 스트림으로 관리하면 상태 배열을 하나씩 검색하거나 중복 여부를 검사하지 않고 사건 목록과 타임라인 마커를 독립적으로 처리하기 쉽다고 설명했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: Vehicle State 타입 (2026-09-15)

- `VehicleStateFrame`에 실제 측정 시점 `timestampMs`, `position`, `yawRadians`, `speedMetersPerSecond`와 `accelerationMetersPerSecondSquared`를 정의했다.
- 가속도는 진행 방향 기준의 부호 있는 값으로 두어 감속을 음수로 표현한다.
- 급제동 여부를 상태 boolean으로 중복 저장하지 않고 다음 단계의 독립 Event로 표현하기로 했다.
- 사용자가 사건은 Event 타입에서 관리하고, Trajectory 예상 시각과 Vehicle State 측정 시각을 공통 시간축에서 비교해야 한다고 설명했다.
- 여기서 공통 기준은 Unix 절대 시각이 아니라 시나리오 시작 `0ms` 기준이며 예상 시각은 `TrajectoryFrame.timestampMs + TrajectoryPoint.offsetMs`임을 보완했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: Trajectory 타입 (2026-09-15)

- `TrajectoryPoint`에 예측 생성 시점으로부터의 `offsetMs`와 예상 3D `position`을 정의했다.
- `TrajectoryFrame`이 Planning의 생성 시점 `timestampMs`와 순서가 있는 `TrajectoryPoint[]`를 묶도록 했다.
- 한 점의 예상 시각은 Frame의 `timestampMs + offsetMs`로 계산하며, 동일 시각의 실제 차량 위치와는 구분한다.
- 사용자가 현재는 과거 데이터를 재생하지만 Trajectory에는 당시 AI가 판단을 위해 예측한 미래 경로를 담는 구조라고 설명했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: Object Detection 타입 (2026-09-15)

- `ObjectDetection`에 `id`, `vehicle | pedestrian` 분류, `confidence`, 3D 박스의 `center`, `width, length, height` 크기와 `yawRadians`를 정의했다.
- `ObjectDetectionFrame`이 하나의 `timestampMs`와 같은 시점에 인식된 `ObjectDetection[]`를 묶도록 했다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- 사용자가 한 Frame에 여러 객체가 인식될 수 있어 Frame과 개별 객체를 분리하며, 같은 실제 객체는 이전·현재 Frame에서 같은 ID를 가져야 한다고 설명했다.
- 순수 detector의 출력만으로 동일 ID가 생기는 것은 아니며 tracker나 데이터 변환 단계가 안정적인 ID를 제공해야 한다는 점을 보완했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: Camera Frame 타입 (2026-09-15)

- 기존 `_data/frame-types.ts`에 `CameraFrame` 타입을 추가했다.
- 타입은 정수 밀리초 기준의 `timestampMs`와 이미지 위치 문자열 `imageUrl`만 가진다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- 사용자가 문자열 URL은 Server Component에서 Client Component로 단방향 전달할 수 있고 실제 이미지는 이후 렌더링 계층에서 로딩한다고 설명했다.
- 현재 MVP의 전방 카메라 패널에서는 React가 `<img>` UI를 구성하고 브라우저가 파일 요청과 디코딩을 담당한다는 점을 보완했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: LiDAR Frame 타입 (2026-09-15)

- Next.js의 `/viewer` 라우트와 함께 둘 수 있는 내부 `_data/frame-types.ts`에 `LidarFrame` 타입을 추가했다.
- 타입은 정수 밀리초 기준의 `timestampMs`와 `[x, y, z, ...]` 좌표를 담는 `Float32Array`인 `positions`만 가진다.
- `pnpm.cmd exec tsc --noEmit --incremental false`: TypeScript 오류 없이 통과했다.
- 사용자가 CPU의 `Float32Array` 변경을 GPU가 자동 감지하지 않으며 `needsUpdate`와 이후 렌더가 필요함을 설명했다.
- 현재 rAF 루프에서는 다음 `renderer.render()`가 자동으로 실행되지만 정적 1회 렌더 구조라면 변경 후 직접 다시 렌더해야 함을 확인했다.
- `git diff --check`: 공백 오류 없음.

### Phase 3: 공통 timestamp 단위와 기준 시점 (2026-09-15)

- 애플리케이션 코드를 변경하지 않고 Frame 데이터 모델이 사용할 공통 시간 규칙을 먼저 결정했다.
- 내부 단위는 정수 밀리초, 기준 시점은 가상 시나리오 시작 `0ms`, 공통 필드명은 `timestampMs`로 정했다.
- 사용자가 공통 규격이 데이터 비교와 사용을 단순하게 하며, 센서별 주기가 달라 같은 배열 인덱스로 시계열을 동기화할 수 없음을 설명했다.
- 원본 Camera와 LiDAR Frame은 보간이 항상 필요한 것이 아니라 우선 timestamp 차이로 가장 가까운 Frame을 선택한다는 점을 보완했다.
- 설치된 Next.js `16.3.3`의 프로젝트 구조와 Server/Client Components 문서를 확인했다. 이후 순수 TypeScript 데이터 모듈은 `/viewer`와 함께 배치하되 라우트 구현과 구분하고 `'use client'`를 추가하지 않는다.
- `git diff --check`: 공백 오류 없음.

### Phase 2: 포인트 수와 FPS 표시 (2026-09-14~15)

- 작업 시작 전 GitHub Desktop 내장 Git으로 `fetch origin`을 실행했다. 원격의 새 커밋은 없었고 로컬 `main`은 직전 두 커밋으로 `origin/main`보다 2커밋 앞선 깨끗한 상태였다.
- 설치된 Next.js의 Server and Client Components 및 `use client` 가이드를 확인하고 기존 `ViewerCanvas` Client Component 안에서 표시용 state를 추가했다.
- TypeScript Compiler를 `--noEmit --incremental false`로 실행해 오류 없이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 Canvas, `뷰어 통계`, 포인트 수 `10,000`, `FPS`와 초기값 `측정 중`을 포함함을 확인했다.
- 1초 구간의 rAF timestamp를 모사한 계산 검사에서 60Hz 입력은 60 FPS, 30Hz 입력은 30 FPS가 됨을 확인했다.
- 사용자가 브라우저에서 통계 오버레이의 `측정 중`이 60 FPS로 바뀌는 것을 확인했다. 포인트 100개와 10,000개 모두 60 FPS였으며, 이는 두 부하가 모두 현재 60Hz rAF 예산 안에 들어온 결과로 해석했다.
- 모듈 상수 변경으로 각 장면을 다시 만든 뒤 정상 상태 FPS를 비교했으므로 동적 Buffer 재할당이나 부분 좌표 갱신 비용을 측정한 결과는 아니다.
- `git diff --check`: 공백 오류 없음.

### Phase 2: `PointsMaterial` 색상과 크기 조정 (2026-09-14)

- 작업 시작 전 GitHub Desktop 내장 Git으로 `fetch origin`을 실행했다. 원격의 새 커밋은 없었고 로컬 `main`은 직전 10,000포인트 커밋으로 `origin/main`보다 1커밋 앞선 깨끗한 상태였다.
- 설치된 Next.js의 Server and Client Components 가이드와 Three.js `PointsMaterial` 및 포인트 vertex shader 소스를 확인하고 기존 `ViewerCanvas` Client Component 경계 안에서 변경했다.
- TypeScript Compiler를 `--noEmit --incremental false`로 실행해 오류 없이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 Canvas와 가상 포인트 10,000개 안내를 포함함을 확인했다.
- Three.js 런타임에서 Material의 `color: 0x38bdf8`, `size: 0.06`, `sizeAttenuation: true`, `vertexColors: false`, `map: null`을 확인했다.
- 브라우저 연결이 제공되지 않아 청록색 점의 크기와 Grid 가독성은 자동 육안 검사하지 못했다. Material 런타임 값, TypeScript 검사와 개발 서버 응답으로 코드 경로를 검증했다.
- `git diff --check`: 공백 오류 없음.

### Phase 2: 가상 포인트 10,000개 확장 (2026-09-14)

- 작업 시작 전 GitHub Desktop 내장 Git으로 `fetch origin`을 실행했고 로컬 `main`과 `origin/main`이 일치하며 worktree가 깨끗함을 확인했다.
- TypeScript Compiler를 `--noEmit --incremental false`로 실행해 오류 없이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 Canvas, `DriveScope 3D` 레이블 및 가상 포인트 10,000개 안내를 포함함을 확인했다.
- Three.js 런타임 검사에서 위치 배열의 `length: 30000`, `byteLength: 120000`, Attribute의 `itemSize: 3`, `count: 10000`과 입력 배열을 같은 참조로 보관함을 확인했다.
- 첫 점은 Float32 정밀도에서 약 `(-4.95, 0.25, -4.95)`, 마지막 점은 약 `(4.95, 0.25, 4.95)`였다.
- 브라우저 연결이 제공되지 않아 이번 변경의 WebGL 픽셀과 실제 draw call은 자동 검사하지 못했다. 좌표 구조 런타임 검사, TypeScript 검사와 개발 서버 응답으로 구현 범위를 검증했다.
- `git diff --check`: 공백 오류 없음.

### Phase 2: `Float32Array`와 `BufferAttribute` 직접 연결 (2026-09-13)

- 작업 시작 전 GitHub Desktop 내장 Git으로 `fetch origin`을 실행했다. 로컬 `main`은 원격보다 2커밋 앞서 있었고 원격의 새 커밋과 미커밋 변경은 없었다.
- 설치된 Next.js의 Server and Client Components 및 `use client` 가이드를 확인하고 기존 `ViewerCanvas` Client Component 경계 안에서 변경했다.
- TypeScript Compiler를 `--noEmit --incremental false`로 실행해 오류 없이 통과했다.
- 실행 중인 개발 서버의 `/viewer`가 HTTP 200으로 응답하고 Canvas 및 `DriveScope 3D` 레이블을 포함함을 확인했다.
- Three.js 런타임 검사에서 `BufferAttribute`가 입력 `Float32Array`를 같은 참조로 사용하며 `itemSize: 3`, `count: 100`, `byteLength: 1200`임을 확인했다.
- 첫 점 `(-2.25, 0.25, -2.25)`과 마지막 점 `(2.25, 0.25, 2.25)`을 확인했다. 이전 `setFromPoints()` 결과와 숫자 300개를 비교한 결과 불일치는 0개였다.
- 브라우저 연결이 제공되지 않아 WebGL 픽셀과 실제 draw call의 재검사는 수행하지 못했다. 기존과 동일한 위치 데이터, TypeScript 검사와 개발 서버 응답으로 변경 범위를 검증했다.
- `git diff --check`: 공백 오류 없음.

### Phase 2: `Float32Array` 좌표 구조 (2026-09-13)

- 작업 시작 시 `main`은 직전 문서 커밋으로 `origin/main`보다 1커밋 앞서 있었고 미커밋 변경은 없었다.
- Node 런타임에서 `Float32Array(100 * 3)`의 길이 300, 요소당 4바이트, 전체 좌표 데이터 1,200바이트를 확인했다.
- 37번 포인트의 좌표가 111, 112, 113번 슬롯에 놓이며 해당 세 슬롯만 변경했을 때 인접 포인트가 바뀌지 않음을 확인했다.
- 설치된 Three.js `0.185.1` 소스에서 한 점의 세 요소만 수정하고 `addUpdateRange()`로 GPU 부분 갱신 범위를 지정할 수 있음을 확인했다.
- 현재 rAF는 `renderer.render()`만 호출하며 `setFromPoints()`나 Geometry 생성은 반복하지 않음을 애플리케이션 코드에서 확인했다.
- 애플리케이션 코드는 변경하지 않았다. 이번 항목은 연속 좌표 배열의 구조를 런타임으로 확인하고 문서화하는 범위다.
- `git diff --check`: 공백 오류 없음. 문서 외 애플리케이션 파일 변경 없음.

### Phase 2: `Vector3` 객체 배열 구조와 한계 (2026-09-13)

- 작업 시작 전 GitHub Desktop에서 `Fetch origin`을 실행했다. 로컬 `main`과 `origin/main`은 `bbd7d4d`로 일치했고 미커밋 변경이 없었다.
- 설치된 Three.js `0.185.1`의 `Vector3`, `BufferGeometry.setFromPoints()`와 `Float32BufferAttribute` 구현을 직접 읽어 객체 좌표가 연속 메모리 배열로 복사되는 흐름을 확인했다.
- Node 런타임 검사 결과: `Vector3` 100개 → `Float32BufferAttribute`, 내부 배열 `Float32Array`, `itemSize: 3`, `count: 100`, 배열 길이 300.
- 변환 뒤 첫 번째 `Vector3.x`를 수정해도 Attribute의 첫 번째 값이 바뀌지 않아 원본 객체와 최종 위치 Buffer가 별도 데이터임을 확인했다.
- 애플리케이션 코드는 변경하지 않았다. 이 항목은 현재 데이터 구조를 분석하고 문서에 결과를 기록하는 범위다.
- `git diff --check`: 공백 오류 없음. 문서 외 애플리케이션 파일 변경 없음.

### Phase 2: 가상 포인트 100개 (2026-09-08)

- GitHub Desktop 내장 Git의 `ls-remote origin refs/heads/main` 결과와 로컬 `HEAD`가 `9cfb85a`로 일치했고 작업 시작 시 미커밋 변경이 없었다.
- 설치된 Next.js의 Server and Client Components 가이드와 Three.js `setFromPoints()` 소스를 읽고 기존 Client Component 경계 안에 구현했다.
- `pnpm.cmd build`: 컴파일, TypeScript 검사와 `/viewer` 정적 페이지 생성 통과. PowerShell 실행 정책에 따라 `.ps1` 대신 `.cmd` 실행 파일을 사용했다.
- Chrome headless와 CDP로 기존 개발 서버의 `/viewer`를 실행했다. 실제 WebGL2 `drawArrays(POINTS, ..., 100)`와 스크린샷의 노란 10×10 점 배치를 확인했다.
- 창 크기를 변경했을 때 Canvas drawing buffer가 `1264×630`에서 `944×504`로 바뀌고 CSS 표시 크기와 일치했다.
- SPA 홈 이동 시 Canvas가 제거되고 포인트 draw 횟수가 더 증가하지 않았다. cleanup에서 WebGL buffer 삭제 3회와 program 삭제 2회를 관찰했다.
- Viewer 재진입 시 Canvas 1개와 포인트 100개 렌더링이 복원되었다. 동일한 페이지 전역 식별자로 전체 새로고침 없이 검사했음을 확인했다.
- 임시 검증 명령: `node node_modules/.cache/drivescope-browser-check/check.mjs`. 기능 검사 8개는 통과했고 JS 런타임 예외는 없었다. 기존 `/favicon.ico`의 HTTP 404로 전체 브라우저 오류 없음 검사만 실패했다. 임시 스크립트·결과·스크린샷은 Git에서 제외되는 의존성 캐시 안에 두었다.
- `git diff --check`: 공백 오류 없음. 이번 단계는 `main`에 `feat: 가상 포인트 100개 표시와 리소스 정리 추가`로 로컬 commit하고 push는 사용자가 수행한다.

### 두 번째 컴퓨터 환경 복원 (2026-09-08)

- GitHub Desktop 내장 Git으로 `git fetch origin`을 실행하고 현재 `feat/phase-1-three-scene` 브랜치와 원격이 일치하며 작업 폴더가 깨끗함을 확인했다.
- 기존 Node.js `20.15.1`을 winget에서 제공하는 Node.js LTS `24.19.0`으로 업데이트했다. 이전 컴퓨터의 `24.20.0`과 패치 버전은 다르지만 아래 실행 검증을 통과했다.
- npm `11.17.0`과 전역 pnpm `11.24.0`을 확인했다.
- `pnpm install --frozen-lockfile`로 잠금 파일 변경 없이 프로젝트 의존성을 복원했다.
- `pnpm build`의 컴파일, TypeScript 검사와 정적 페이지 생성이 통과했다.
- `pnpm dev` 기동 후 `/`와 `/viewer`의 HTTP 200 및 Viewer의 Canvas 마크업을 확인했다. 실제 GPU 격자 표시와 resize 동작은 브라우저 육안 확인이 남아 있다.
- Phase 2는 시작하지 않았다. 기존 cleanup 이해 확인과 가상 포인트 100개 구현 승인 절차를 이어간다.
- 아래 표는 이전 컴퓨터에서 수행한 Phase 1 검증 기록이다. 개발 서버 실행 여부는 각 컴퓨터에서 별도로 확인한다.

| 검증 | 결과 |
| --- | --- |
| `node --version` | `v24.20.0` |
| `npm --version` | `11.19.0` |
| `pnpm --version` | `11.24.0` |
| `pnpm dev` | Next.js `16.3.3` 개발 서버 기동 성공, `http://localhost:3000`에서 실행 중 |
| `GET http://localhost:3000/` | HTTP `200` |
| `GET http://localhost:3000/viewer` | HTTP `200` |
| 홈과 Viewer 링크 검사 | `/viewer` 링크, `/` 복귀 링크 모두 확인 |
| `/viewer` Canvas 마크업 검사 | `<canvas>`와 CSS Module 클래스, 접근성 이름 확인 |
| 빈 Scene 단계 smoke test | Grid 추가 전 `isScene: true`, `type: Scene`, `children: 0` 확인 |
| `pnpm build` | cleanup 감사 후 컴파일, TypeScript 검사, `/viewer` 정적 페이지 생성 성공 |
| `git ls-remote origin` | `main`과 `feat/phase-1-three-scene` 모두 `8d7c3f2` 확인 |
| 필수 문서 존재 검사 | `AGENTS.md`와 `docs/` 문서 5개 모두 확인 |
| Next.js 관리 블록 검사 | 시작·종료 마커가 각각 1개로 유지됨 |
| PerspectiveCamera 구성 | `fov: 60`, Canvas 종횡비, `near: 0.1`, `far: 1000`, 위치 `(5, 5, 5)`, 원점 주시 확인 |
| WebGLRenderer 구성 | 기존 Canvas 연결, `setSize(..., false)`, rAF 안의 `render(scene, camera)`, cleanup `dispose()` 확인 |
| 자동 브라우저 검사 | browser와 computer-use 스킬의 실제 파일을 찾을 수 없어 렌더 루프·cleanup 육안 검사는 사용자 확인 대기 |
| GridHelper 구성 | `size: 10`, `divisions: 10`, Scene 자식 추가, rAF 렌더와 cleanup `dispose()` 확인 |
| resize 구성 | Camera `aspect`·투영 행렬과 Renderer 크기 갱신, 이벤트 cleanup 확인 |
| rAF 구성 | 최초 예약 1개, 프레임별 다음 예약 1개, 최신 ID 저장과 cleanup 취소 확인 |
| Three.js cleanup 소스 감사 | Grid는 Geometry·Material dispose, Scene은 자식 remove, Renderer는 WebGL 내부 상태·이벤트 정리 확인 |
| 홈·Viewer HTTP 검사 | `/`와 `/viewer` 모두 HTTP 200, 상호 이동 링크 확인 |
| `git fetch origin` | 현재 브랜치와 원격 브랜치가 각각 ahead 0, behind 0으로 충돌 없음 확인 |
| `git check-ignore` | `AGENTS.md`, `CLAUDE.md`, `docs/`가 로컬 전용 규칙과 일치 |
| `git status --short --branch` | Phase 1 commit·push 후 현재 브랜치와 `origin` 동기화 및 깨끗한 worktree 확인 |

## 현재 Git 상태

- 첫 커밋 `8d7c3f2 초기 환경 구성`은 이 프로젝트의 시작 커밋이다.
- 현재 작업 브랜치는 `main`이다. 앞으로 별도 작업 브랜치를 만들지 않고 `main`에서만 작업한다.
- `feat/phase-1-three-scene`의 `c612206`까지 `main`에 포함되어 있으며 별도 커밋은 남아 있지 않다. 현재는 같은 이름의 로컬 브랜치와 원격 브랜치 참조가 모두 남아 있다.
- 병합 직후 `main`의 파일이 기존 Phase 1 브랜치와 동일함을 확인했다. 애플리케이션 코드는 변경하지 않았으며 직전 환경 복원에서 빌드와 HTTP 검증을 통과했다.
- Phase 2의 포인트 10,000개 확장 `1e5f357`, Material 조정 `1c3a44a`, 포인트 수와 FPS 표시 `dd44dbb`까지 사용자가 `origin/main`에 push했다.
- Phase 1 코드와 공유 문서는 `feat/phase-1-three-scene`의 `6048ba1`에 commit하고 `origin`에 push했다.
- `AGENTS.md`, `CLAUDE.md`, `docs/`는 Git에서 추적해 다른 컴퓨터에서도 같은 작업 기준을 사용한다.
- 루트 HTML의 한국어 언어 태그는 올바른 BCP 47 코드인 `ko`를 사용한다.
- 공개 프로젝트 소개용 `README.md`는 추적 가능한 상태로 남긴다.
- 이후 승인된 단계는 구현과 검증을 마칠 때마다 Codex가 `main`에 commit까지만 한다. 사용자가 GitHub Desktop에서 변경을 확인한 뒤 직접 push한다.

## 다음 구현 진입 조건

1. 사용자가 Python 전처리·서버 파일 제공·브라우저 로더·React·Three.js의 책임을 설명한다.
2. 사용자가 CPU Frame 캐시와 Three.js 표시 Buffer, 목표 사진과 실제 표시 사진의 차이를 설명한다.
3. 사용자가 실제 모드의 연결 범위와 로컬 데이터 루트를 배포 서버에서 그대로 읽을 수 없는 이유를 확인한다.
4. 완성한 자막 영상에서 영상 시간축과 Viewer 시간축, 12.4초의 12.0초 사진 표시, 가상 분석과 실제 센서 범위를 확인한다. 영상 촬영·편집 승인은 받았고 구현·검증을 마쳤다. 후속 기능은 원리 확인 뒤 한 단계씩 범위를 정한다.
5. 포트폴리오 홈의 Server Component와 작은 Frame 선택 Client Component, 네이티브 영상의 로딩 시점, HTTP를 포함한 기준선과 최적화 향상률의 차이를 확인한다. 소개 페이지 구현은 승인·완료했고 공개 반영 확인은 사용자 push 뒤 진행한다.

## 추천 커밋 메시지

Phase 1 변경에는 `feat: Viewer Three.js 기본 장면 완성`을 사용했다. 이후에도 각 단계의 검증과 문서 갱신이 끝나면 한글 Conventional Commit을 만들되 push는 사용자가 직접 수행한다.
