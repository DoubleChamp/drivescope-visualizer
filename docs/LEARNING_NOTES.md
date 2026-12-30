# DriveScope 학습 노트

이 문서는 실제로 확인한 개념만 기록한다. 아직 구현하지 않은 Three.js 장면과 공간 데이터 원리는 학습 완료로 표시하지 않는다.

## 현재까지 확인한 내용

### Three.js 리소스를 분리하며 검증한 동작

- 가상 LiDAR 31개 프레임을 역순으로 적용했을 때 같은 position Attribute를 유지했다. 21개 점에서 15개로 줄어들면 `drawRange.count`가 15로 바뀌고 빈 프레임에서는 0이 된다. 배열의 용량과 이번에 표시할 점 개수는 다르다.
- 보행자와 차량은 단위 BoxGeometry 하나를 공유하고 Material 두 개를 따로 쓴다. 점군·경로·충돌 선분까지 합쳐 Geometry 4개와 Material 5개에서 각각 dispose 이벤트를 한 번씩 확인했다. 이 검사는 GPU 메모리 사용량을 측정하지 않는다.

### 프로젝트 소개의 화면 밀도를 정리하며 확인한 것

- 미리보기 이미지를 반폭에서 최대 960px 전폭으로 옮길 때 Next Image sizes도 실제 표시 폭에 맞춰 수정했다. 장식과 숫자 요약을 제거한 뒤에도 기존 Frame 예시·영상·Viewer 이동은 production Chrome에서 정상 동작했다.
- 모바일 CSS에서 br을 숨기면 텍스트 노드가 이어진다. JSX에 명시적인 공백을 넣어 문장 사이 간격을 유지했고 localhost:3000의 390/320px 화면에서 확인했다.
- 흰 배경은 소개의 CSS Module과 html:has 조건으로 제한했다. 홈·Viewer로 이동하면 기존 dark 설정으로 돌아오는 것을 브라우저에서 확인했다. 디자인 검증을 사용자의 원리 이해 완료로 기록하지 않는다.

### 공개 링크와 Viewer 표기를 정리하며 확인한 것

- 소개에서 외부 링크를 제거해도 내부 섹션 이동·Frame 선택 예시·영상·Viewer 왕복은 유지됐다. GitHub 링크 0개와 320~1024px 가로 넘침 없음을 production Chrome에서 확인했다.
- 용어를 통일할 때 보이는 버튼·본문 외에 페이지 제목과 OG 메타데이터, Canvas·통계의 접근성 이름도 확인해야 한다. 이번에는 app 소스 전체에서 한글 뷰어 문자열이 남지 않도록 수정했다. 이는 실행 검증이며 사용자의 원리 이해 완료를 뜻하지 않는다.

### 플레이어 아이콘과 버튼 크기를 다듬으며 확인한 것

- 로마 숫자 `Ⅱ`는 글꼴의 문자 모양을 따른다. SVG의 두 rect로 정지 아이콘을 그리면 글꼴에 의존하지 않는 두 막대를 표시할 수 있다. currentColor로 버튼 글자색을 공유하고 aria-hidden으로 장식 아이콘을 접근성 이름에서 제외했다.
- 좌우 패딩만 줄여도 min-width가 크면 버튼 폭이 유지된다. 최소 폭·패딩·아이콘 간격과 모바일 전체 폭 규칙을 함께 조정한 뒤 1440/390/320px에서 폭 88px와 최소 높이 44px를 확인했다.
- 실제/가상 모드 모두 SVG 전환 후에도 Space 키로 재생/정지하고 정지 시 시간을 유지했다. 이는 실행 검증이며 사용자의 원리 이해 확인을 대신하지 않는다.

### 설명 페이지의 가독성을 다듬으며 확인한 것

- 본문을 18px/모바일 17px로 키우고 줄 간격과 문단 간격을 확보했다. 처리 단계가 좁은 다섯 칸보다 단계별 행에 있을 때 긴 한국어 문장이 적게 끊기는 것을 스크린샷으로 확인했다.
- 코드 영역과 파일별 링크를 제거해도 문제·해결 방법·확인한 결과 및 측정 조건으로 설계를 설명할 수 있다. 원래 성능 수치를 변경하거나 코드 제거를 성능 개선으로 해석하지 않는다.
- 모바일 표는 글자를 키우는 것과 항목 이름을 짧게 정리하는 작업이 함께 필요했다. 320px의 최종 표를 직접 확인했고 기존 Frame 예시·영상·Viewer 왕복은 유지됐다.

### 홈과 프로젝트 소개를 별도 경로로 나누며 확인한 것

- App Router에서 app/page.tsx는 /, app/project/page.tsx는 /project를 담당한다. 기존 소개 컴포넌트를 새 페이지에서 재사용하면 설명·영상·작은 Frame 예시를 그대로 유지하면서 홈을 간단하게 만들 수 있다.
- Link의 prefetch를 끈 홈은 버튼을 누르기 전 Viewer/소개를 미리 요청하지 않았다. 홈에 이미지·영상·센서 컴포넌트가 없어 이 자산도 초기 요청하지 않았다.
- CSS Module의 .home 이름이 같아도 모듈별 클래스는 구분된다. 소개 CSS의 :has(.home)는 어두운 홈 카드에 적용되지 않으며 SPA 왕복에서 홈/Viewer dark와 소개 light가 복귀하는 것을 확인했다.

### 개별 sweep을 실제 Viewer에 연결하며 확인한 것

- 변환한 파일이 있어도 실제 소스 URL/서버 데이터 루트가 기존 keyframe이면 화면은 여전히 약 2Hz 데이터다. 로컬 source를 새 manifest로 연결하고 재생 갱신을 50ms로 바꿔야 약 20Hz 원본 관측을 선택한다. 공개 자산도 따로 교체해야 하며 Git commit으로 센서 파일이 배포되지는 않는다.
- usePlayback의 step은 갱신 기회이고 실제 시각은 performance.now() 경과로 계산한다. 10초 관찰에서 LiDAR 199~200개를 표시했다. 원본 간격·실행/로딩 지연 때문에 모든 관측을 반드시 한 번씩 보여준다는 보장은 없으며 가짜 중간 관측을 생성하지 않는다.
- timeline step도 실제 50ms/가상 100ms로 맞춘다. duration이 배수가 아니면 range의 마지막 유효 step이 마지막 센서 시각보다 앞선다. 마지막 입력에서 정확한 duration을 선택하도록 처리하고 마지막 Frame/끝에서 재시작을 검증했다.
- 가상 모드로 전환하면서 이전 interval을 제거하고 0초로 초기화하며 실제로 돌아와도 이전 재생이 남지 않음을 확인했다. 큰 센서 배열은 기존 buffer/cache 경로로 관리하고 시계 변경 때문에 rAF마다 복사하지 않는다.

### 실제 sweeps 비교에서 확인한 것 (P.S. 6, 실제 적용 전 기록)

- 기록된 LiDAR 주기 약 50ms와 React 재생 갱신 100ms는 다르다. 데이터를 늘려도 재생 시계가 선택하지 않은 Frame은 표시하지 않는다. rAF가 75FPS인 것과 센서 사진/점군이 초당 20번 바뀌는 것도 다르다.
- 각 sweep의 sensor calibration·자기 시각의 ego pose로 공통 기준 좌표를 만들면 자차 이동을 보정할 수 있다. 움직이는 객체의 과거 점은 여전히 과거 위치에 남는다. 원본 점을 이어 붙이는 누적은 새 현재 관측이나 객체 이동 보간이 아니다.
- 같은 ROI에서 5개 누적의 점 수는 약 5배였지만 0.25m voxel 점유는 약 2.14배였다. 중복 표면과 객체 잔상도 점 밀도를 높이므로 점 수만으로 정보 품질을 판단하지 않는다.
- 캐시 5개는 개수 제한이다. 5개 누적 Frame이면 좌표 payload만 약 10.43MB로, 단일 sweep 캐시 약 2.09MB보다 크다. 이 값은 전체 heap/GPU/진행 중 요청의 최대 메모리가 아니다.
- 100ms 재생에서 개별 sweep 표시 약 50장/5초였지만 prefetch 포함 약 100개를 읽었다. 표시하지 않은 Frame도 다운로드될 수 있다. 50ms 비교에서 표시 횟수는 늘었고 로컬 FPS는 같았으나 인터넷 성능은 별도 검증이 필요하다.
- range input은 step 규칙으로 value를 반올림한다. 이 값과 반올림하지 않은 sync 시간 차이를 더하면 표시 timestamp가 역행한 것처럼 잘못 측정된다. 격리 검사에서 React의 원래 대입 값을 잡아 관찰 오류를 수정했다.
- 실험과 구현을 완료했으며 사용자 설명/이해 확인까지 완료됐다는 뜻은 아니다.

### 개발 도구와 프로젝트

- Node.js `v24.20.0`과 pnpm `11.24.0`을 사용할 수 있다.
- Next.js `16.3.3`, React `19.2.8`, TypeScript `5.9.3` 기반 프로젝트가 초기화되었다.
- `pnpm dev`로 개발 서버가 기동되고 `/` 요청이 HTTP 200으로 응답하는 것을 확인했다.
- `pnpm build`가 성공해 production build와 TypeScript 검사가 통과하는 것을 확인했다.

### App Router의 `layout`과 `page`

- `app/layout.tsx`는 하위 페이지를 감싸는 공통 구조다. 현재 루트 HTML의 `<html>`, `<body>`와 metadata를 정의한다.
- `app/page.tsx`는 `/` 경로에서 보이는 페이지 UI를 정의한다.
- `app/viewer/page.tsx` 파일을 만들면 파일 시스템 라우팅으로 `/viewer` 경로가 생긴다.
- `next/link`의 `Link`로 `/`와 `/viewer`를 이동할 수 있으며, 이를 위해 두 페이지 전체를 Client Component로 바꿀 필요는 없다.
- 현재 홈에는 Viewer 이동 링크가 있고 Viewer에는 홈 복귀 링크와 공간 기준 Grid가 있다.

### 서버 렌더링과 브라우저 렌더링

- 서버는 `<canvas>`를 포함한 초기 HTML을 만들 수 있지만 DOM, WebGL 컨텍스트와 GPU가 필요한 `WebGLRenderer`는 만들 수 없다.
- 서버가 초기 WebGL Renderer를 전달하는 것이 아니라, 브라우저가 Client JavaScript를 받은 뒤 Renderer를 직접 만든다.
- hydration은 기존 HTML에 React의 이벤트와 상태 동작을 연결한다. Canvas 내부의 WebGL 픽셀과 Three.js 객체는 hydration 대상 HTML이 아니며 브라우저에서 새로 생성한다.
- 정적인 장면은 `renderer.render()`를 한 번 호출해도 보이므로 `requestAnimationFrame`이 항상 필요한 것은 아니다.
- 계속 움직이는 장면이나 타임라인 재생에는 반복 렌더링이 필요하며, 입력이 있을 때만 다시 그리는 방식도 선택할 수 있다.

### RSC Payload와 hydration

- RSC Payload는 렌더링된 Server Component 트리를 React가 사용할 수 있게 직렬화한 데이터다.
- Server Component의 렌더링 결과, Client Component가 들어갈 자리와 JavaScript 참조, Client Component로 전달할 직렬화 가능한 props를 포함한다.
- 첫 접속에서는 HTML이 초기 화면을 보여주고 RSC Payload가 Server와 Client Component 트리를 맞추며, Client JavaScript가 Client Component를 hydration한다.
- 이후 `Link` 이동에서는 RSC Payload를 이용해 전체 HTML 문서를 새로 읽지 않고 필요한 라우트 내용을 갱신할 수 있다.

### 빈 Canvas와 Client 경계

- `app/viewer/page.tsx`는 제목, 설명과 링크를 담당하는 Server Component로 유지했다.
- `ViewerCanvas`만 `'use client'` 경계로 분리해 앞으로 브라우저 API와 React 생명주기를 다룰 자리를 만들었다.
- `useRef<HTMLCanvasElement>(null)`은 React가 만든 Canvas DOM 객체를 저장할 참조이며, 컴포넌트 render 중에는 `null`일 수 있다.
- Canvas의 `id`는 DOM을 찾기 위한 식별자일 뿐 React의 재사용 여부를 정하지 않는다. React는 같은 컴포넌트 타입과 렌더 트리 위치, `key`를 기준으로 기존 Canvas를 재사용하며 컴포넌트가 해제되거나 `key`가 바뀌면 같은 `id`여도 새 Canvas를 만든다.
- CSS Module은 Canvas에만 적용되는 고유한 클래스 이름을 생성한다. 이번 단계에서는 크기와 배경만 지정했다.

### Client 경계의 크기

- 페이지 전체를 Client Component로 만드는 것도 가능하며 첫 접속의 HTML 사전 렌더링도 가능하다.
- 하지만 Client 경계 아래의 import는 브라우저 JavaScript 번들에 포함되고 hydration 대상이 되므로 정적 UI까지 Client로 만들 필요는 없다.
- Client Component에서는 서버 비밀값이나 파일·DB 같은 서버 전용 기능을 직접 사용할 수 없으며, Server Component가 읽은 직렬화 가능한 데이터를 props로 받을 수 있다.

### Three.js Scene

- `Scene`은 Mesh, Line, Light 같은 Three.js 객체를 자식으로 담는 장면 그래프의 최상위 컨테이너다.
- Canvas는 브라우저의 픽셀 표시 표면이고 Scene은 메모리 안의 3D 객체 구조이므로 서로 다른 역할이다.
- `Scene` 자체는 Canvas나 DOM을 필요로 하지 않지만, React 재렌더링마다 다시 만들지 않고 컴포넌트 생명주기와 묶기 위해 `useEffect([])`에서 생성했다.
- 현재 다른 effect나 이벤트가 Scene을 읽지 않으므로 React state나 별도 ref에 저장하지 않고 effect의 지역 변수로 유지한다.
- `scene.clear()`는 Scene의 자식 객체를 분리할 뿐 Geometry, Material, Texture와 GPU 리소스를 `dispose()`하지 않는다.

### PerspectiveCamera

- `PerspectiveCamera`는 가까운 물체가 크게, 먼 물체가 작게 보이는 원근 투영 카메라다.
- 생성자 인자 `fov`는 세로 시야각, `aspect`는 보이는 화면의 가로세로 비율, `near`와 `far`는 렌더링할 최소·최대 거리다.
- 실제 Canvas와 `aspect`가 일치하면 세로 화각은 유지되고 가로 화각이 비율에 맞춰 계산된다. `aspect`가 실제 비율과 다를 때 물체가 가로로 눌리거나 늘어나 보인다.
- 현재 `fov`는 60도, 초기 `aspect`는 마운트 시점 Canvas의 `clientWidth / clientHeight`, `near`는 0.1, `far`는 1000으로 설정했다.
- `camera.position.set(5, 5, 5)`는 카메라 위치를 정하고, `camera.lookAt(0, 0, 0)`은 원점을 향하도록 회전시킨다.
- Camera는 Renderer에 별도 인자로 전달하므로 Scene의 자식으로 추가하지 않아도 된다.
- Camera 자체는 GPU Geometry나 Material을 소유하지 않아 이 단계에서 별도의 `dispose()`가 필요하지 않다.
- 창 크기가 바뀌면 Canvas의 현재 비율로 `aspect`를 다시 설정하고 `updateProjectionMatrix()`로 투영 행렬을 갱신한다.

### WebGLRenderer 연결

- `WebGLRenderer`는 Scene의 객체를 Camera 관점에서 계산하고 WebGL 2를 통해 Canvas의 픽셀로 그린다.
- React가 만든 기존 Canvas를 `new WebGLRenderer({ canvas })`에 전달하므로 Renderer가 별도 Canvas를 만들거나 DOM에 추가하지 않는다.
- Camera의 `aspect`와 Renderer 초기 크기에 같은 `width`와 `height`를 사용한다.
- `renderer.setSize(width, height, false)`의 마지막 `false`는 Canvas의 CSS 크기를 인라인 스타일로 덮어쓰지 않게 한다. 화면상의 CSS 크기는 React가 적용한 CSS Module이 계속 담당한다.
- `renderer.render(scene, camera)`를 한 번 호출하면 현재는 Grid가 포함된 정적인 한 프레임을 그린다.
- 한 번 그린 Canvas의 픽셀은 다음 렌더가 없어도 남아 있다. `requestAnimationFrame`은 픽셀을 유지하기 위한 것이 아니라 장면의 변화를 새 프레임으로 계속 반영할 때 필요하다.
- `renderer.dispose()`는 Renderer의 내부 캐시와 GPU 관련 리소스, Canvas에 연결한 Renderer 관련 이벤트를 정리한다. Canvas DOM 자체는 React 소유이므로 cleanup에서 직접 제거하지 않는다.
- Renderer를 정리해도 장면 객체의 Geometry, Material과 Texture가 자동으로 모두 정리되는 것은 아니므로 해당 리소스의 소유자가 별도로 `dispose()`해야 한다.
- Grid 추가 후 production build와 `/viewer` HTTP 200은 확인했다. 브라우저 검사 스킬의 실제 파일을 찾을 수 없어 WebGL 픽셀의 자동 육안 검사는 아직 수행하지 못했다.

### GridHelper

- `GridHelper(10, 10)`의 첫 번째 값은 Grid의 전체 크기, 두 번째 값은 분할 수이며 한 칸은 1단위다.
- Grid는 원점을 중심으로 `y = 0`인 XZ 평면의 위치·방향·거리 기준을 보여 준다.
- Grid의 선 재질은 조명 계산을 하지 않으므로 Light가 없어도 보인다.
- `scene.clear()`는 Scene에서 자식을 분리하지만 GPU 리소스를 해제하지 않으므로 `grid.dispose()`로 Geometry와 Material을 별도로 정리한다.

### R3F를 사용하지 않는 이유

- R3F는 Three.js 장면을 React JSX와 훅으로 다루기 편하게 해 주는 도구지만 현재 프로젝트의 학습 목표는 Three.js 객체의 생성, 갱신과 정리를 직접 이해하는 것이다.
- DriveScope는 포인트 Buffer와 렌더 루프의 소유권을 직접 다루기 위해 현재도 `@react-three/fiber`를 설치하거나 사용하지 않는다.

### 창 크기 변경 처리

- `window`의 resize 이벤트가 발생하면 Canvas의 `clientWidth`와 `clientHeight`를 다시 읽는다.
- `camera.aspect`는 값만 바꿔서는 실제 투영 행렬이 바뀌지 않으므로 `camera.updateProjectionMatrix()`를 이어서 호출한다.
- `renderer.setSize(width, height, false)`는 새 drawing buffer와 viewport 크기를 반영하고 CSS Module이 정한 표시 크기는 유지한다.
- 연속 렌더 루프가 그리기를 담당하므로 resize 처리는 Camera와 Renderer 크기만 갱신하며 별도의 중복 `render()`를 호출하지 않는다.
- cleanup에서 등록할 때와 같은 함수 참조로 resize 이벤트를 제거한 뒤 Three.js 리소스를 정리한다.

### requestAnimationFrame 렌더 루프

- `requestAnimationFrame()`은 콜백을 다음 화면 갱신 전에 한 번 실행하도록 예약하며, 그 자체가 자동 반복 함수는 아니다.
- `renderFrame`은 `renderer.render(scene, camera)`를 호출한 뒤 다음 animation frame을 하나 다시 예약해 루프를 만든다.
- rAF 콜백은 현재 호출이 끝난 뒤 브라우저가 나중에 새 호출 스택에서 실행하므로 동기 재귀처럼 호출 스택이 쌓이지 않는다.
- 매 예약에서 반환된 ID를 같은 변수에 저장하므로 cleanup 시 아직 실행되지 않은 최신 요청을 취소할 수 있다.
- cleanup은 animation frame과 resize 이벤트를 먼저 차단한 뒤 Grid와 Renderer를 정리해 해제된 Renderer가 다시 호출되지 않게 한다.
- 매 프레임 React state를 변경하지 않고 Three.js 런타임이 Canvas를 직접 렌더링한다.

### JavaScript GC와 Three.js cleanup

- `grid`, `scene`, `camera`와 `renderer` 자체는 JavaScript 객체지만 지역 변수라는 이유만으로 함수 종료 즉시 삭제되는 것은 아니다.
- JavaScript 사양은 변수가 물리적으로 stack이나 heap 어디에 놓이는지 보장하지 않는다. 정확한 기준은 살아 있는 root에서 객체까지 이어지는 참조가 있는지다.
- effect 실행이 끝난 뒤에도 React가 cleanup 함수를, `window`가 이벤트 콜백을, animation frame 큐가 `renderFrame`을 보관할 수 있다. 이 함수들의 closure가 Three.js 객체를 계속 도달 가능한 상태로 만든다.
- 객체끼리 순환 참조한다는 사실만으로 누수가 생기지는 않는다. tracing GC는 외부 root에서 도달할 수 없는 순환 구조도 회수하며, 문제는 `window`나 rAF처럼 살아 있는 host root에서 참조가 이어지는 경우다.
- `dispose()`는 JavaScript 객체를 즉시 삭제하는 명령이 아니다. Three.js와 WebGL에 더 이상 사용하지 않을 리소스임을 알려 GPU Buffer, 프로그램과 내부 캐시를 명시적으로 정리하게 한다.
- `grid.dispose()`는 Grid가 가진 Geometry와 Material을 정리하지만 Grid를 Scene에서 제거하지는 않는다.
- `scene.clear()`는 자식 연결을 끊지만 Geometry와 Material을 정리하지 않는다.
- 현재처럼 Scene 그래프 전체의 외부 참조가 사라지면 GC는 순환 참조가 있어도 JS 객체를 회수할 수 있으므로 `scene.clear()`가 GPU 해제나 GC의 절대 조건은 아니다. 다만 연결을 즉시 명시적으로 끊고 Scene 재사용과 향후 외부 참조에 대비해 유지한다.
- `renderer.dispose()`는 Renderer 내부 리소스와 Canvas의 WebGL context 이벤트를 정리하지만 사용자 Geometry, Material, Texture와 Canvas DOM을 자동으로 제거하지 않는다.
- 외부 콜백과 Three.js 리소스를 명시적으로 정리한 뒤 참조가 사라진 JS 객체는 GC가 나중에 회수한다.
- 탭이나 페이지 실행 영역 자체가 파괴되면 WebGL context도 사라져 브라우저와 GPU 드라이버가 해당 GPU 리소스를 회수한다. SPA 컴포넌트 해제는 탭 종료가 아니므로 같은 `window`와 context가 살아 있는 동안 명시적 cleanup이 필요하다.

### 런타임 패키지와 타입 패키지

- `three`는 브라우저에서 Scene, Camera, Renderer 같은 실제 기능을 실행할 런타임 패키지다.
- `@types/three`는 TypeScript가 Three.js API의 타입을 검사하고 편집기 도움을 제공하게 하는 개발 의존성이다.
- 타입 정보는 검사와 개발에 사용되며 브라우저에서 Three.js 대신 실행되는 코드가 아니다.

### Three.js의 현재 상태

- `three`와 `@types/three`는 설치되어 있다.
- `ViewerCanvas`에서 Three.js `Scene`을 import해 Scene을 생성한다.
- React가 소유하는 빈 Canvas는 만들었다.
- PerspectiveCamera를 만들고 위치, 방향과 투영 범위를 설정했다.
- WebGLRenderer를 기존 Canvas에 연결하고 `requestAnimationFrame` 루프에서 Scene을 렌더링한다.
- `GridHelper(10, 10)`를 Scene에 추가하고 cleanup에서 Grid 리소스를 정리한다.
- 창 resize 처리와 이벤트 cleanup을 구현했다.
- 연속 렌더 루프와 animation frame cleanup을 구현했다.

## 단계별 이해 확인

### 이번 대화에서 확인한 cleanup 이해 (2026-09-08)

- 사용자가 rAF의 다음 예약을 취소해야 이후 콜백이 실행되지 않음을 설명했다.
- 사용자가 살아 있는 콜백의 closure로 객체에 대한 참조가 남으면 GC가 회수하지 못함을 설명했다.
- 사용자가 Scene과 자식의 연결 해제, 그래픽 리소스의 명시적 정리를 구분했다.
- 설명을 보완한 부분: 현재는 WebGLRenderer를 사용하며 `grid.dispose()`는 Geometry뿐 아니라 Material도 정리한다.

### 포인트 100개 구성 이해 확인 (2026-09-13)

- 사용자가 `Vector3` 좌표, Geometry, Material과 Scene에 추가하는 렌더링 객체의 역할을 구분해 설명했다.
- `Points` 하나가 Geometry의 좌표 100개와 하나의 Material을 묶어 점 100개를 그린다. `Points`는 Mesh와 비슷하게 Geometry와 Material을 결합하는 `Object3D`지만 점 렌더링 전용 객체다.
- 현재 `PointsMaterial`은 모든 점의 색과 크기를 정한다. Texture는 선택적인 `map`을 지정할 때만 사용한다.
- Geometry와 Material은 effect setup에서 한 번 만들고 렌더 루프에서 재사용하며, 컴포넌트가 해제될 때 각각 `dispose()`한다.

### `Vector3` 객체 배열 구조와 한계 확인 (2026-09-13)

- 직전 구현의 좌표 데이터는 배열 1개와 `x`, `y`, `z` 프로퍼티를 가진 `Vector3` 객체 100개로 시작했다.
- 설치된 Three.js `0.185.1`의 `setFromPoints()`는 각 객체의 세 좌표를 중간 JavaScript 배열에 복사하고, 다시 `Float32Array` 기반의 `Float32BufferAttribute`로 변환한다.
- 런타임 검사에서 포인트 100개가 `itemSize: 3`, `count: 100`, 숫자 300개인 `Float32BufferAttribute`로 만들어짐을 확인했다.
- Geometry는 입력한 `Vector3[]`를 계속 참조하지 않는다. 변환 뒤 원본 `Vector3`의 값을 바꿔도 Geometry의 위치 값은 함께 바뀌지 않는 것을 런타임에서 확인했다.
- 포인트 100개를 마운트할 때 한 번 만들던 직전 코드에서는 객체 생성과 복사 비용이 작고 `Vector3`의 계산 API가 편리했다. 포인트 수가 크거나 매 Frame 반복하면 점마다 객체를 만들고 다시 연속 배열로 복사하는 과정이 할당량과 GC 부담을 늘릴 수 있다.
- 사용자가 Geometry에는 변환된 좌표가 복사되어 원본 `Vector3` 수정이 자동 반영되지 않는 점과, 큰 객체 배열에서는 객체 할당과 반복 변환의 부담이 커질 수 있음을 설명했다.

### 한 점 갱신과 프레임 다시 그리기 (2026-09-13)

- 직전 구현에서도 `setFromPoints()`는 effect setup에서 한 번만 실행됐다. 현재 rAF 콜백도 기존 Scene과 GPU Buffer를 사용해 `renderer.render()`만 호출하므로 Geometry를 매 프레임 다시 만들거나 좌표를 다시 계산하지 않는다.
- 한 점을 움직일 때는 기존 위치 배열에서 그 점의 `x`, `y`, `z` 세 요소만 바꿀 수 있다. 현재 Three.js에서는 `addUpdateRange(i * 3, 3)`와 `needsUpdate = true`를 사용하면 GPU에도 해당 `Float32` 세 개, 즉 12바이트 범위만 갱신할 수 있다.
- 데이터 일부만 갱신하는 것과 새 화면을 그리는 것은 별개다. 기본 Renderer는 프레임을 지운 뒤 하나의 `Points` draw call로 모든 점을 다시 처리하지만, 바뀌지 않은 9,999개의 좌표 데이터를 JavaScript에서 다시 계산하거나 GPU에 다시 올릴 필요는 없다.
- Scene 순회는 Attribute의 모든 숫자나 GPU 메모리를 비교하지 않는다. `needsUpdate = true`가 Attribute의 `version`을 올리고, Renderer는 자신이 캐시한 버전과 비교해 더 새로운 경우에만 GPU 전송을 수행한다. 배열만 수정하고 `needsUpdate`를 설정하지 않으면 GPU에는 이전 값이 남는다.
- 움직이는 한 점을 별도 `Points`로 나누면 객체와 draw call이 하나 늘어난다. 정적 장면 캐시처럼 다른 전략과 함께 쓰지 않는 한 더 빠르다고 단정할 수 없으므로 실제 데이터에서 측정한 뒤 결정한다.

### `Float32Array` 좌표 구조 확인 (2026-09-13)

- 포인트 100개의 세 좌표를 저장하려면 `new Float32Array(100 * 3)`으로 숫자 슬롯 300개를 먼저 확보한다.
- 각 요소는 4바이트이므로 좌표 데이터 자체의 `byteLength`는 1,200바이트다. 객체별 부가 정보 없이 같은 형식의 숫자가 연속된 슬롯에 놓인다.
- 포인트 인덱스가 `i`이면 `x`, `y`, `z`는 각각 `i * 3`, `i * 3 + 1`, `i * 3 + 2`에 저장한다.
- 런타임 검사에서 37번 포인트가 111, 112, 113번 슬롯을 사용하며, 세 슬롯만 수정했을 때 바로 앞 포인트의 값은 바뀌지 않음을 확인했다.
- `Float32Array`는 생성할 때 정한 길이가 고정되고 일반 배열의 `push()`가 없다. 더 많은 점이 필요하면 더 큰 배열을 만들거나 미리 정한 여유 용량을 관리해야 한다.
- 메모리 배치를 확인한 뒤 같은 배열을 Three.js `BufferAttribute`에 직접 연결했다.

### `Float32Array`와 `BufferAttribute` 직접 연결 (2026-09-13)

- `ViewerCanvas`에서 `Vector3` import와 객체 배열, `setFromPoints()`를 제거했다.
- 포인트 100개의 좌표를 `Float32Array(300)`에 직접 채우고 `new BufferAttribute(pointPositions, 3)`으로 감쌌다.
- `itemSize` 3은 연속된 숫자 세 개를 하나의 정점 좌표로 해석하게 하므로 Attribute의 `count`는 100이 된다.
- Geometry의 `position` 속성은 각 정점의 공간 좌표를 나타내는 이름이며 `pointsGeometry.setAttribute("position", attribute)`로 연결한다.
- 현재 Three.js의 기본 `BufferAttribute`는 전달한 `Float32Array`를 복사하지 않고 같은 배열을 참조한다. 런타임에서 Attribute의 `array`와 입력 배열이 동일하며 `count: 100`, `byteLength: 1200`임을 확인했다.
- 이전 `setFromPoints()` 결과와 새 배열의 숫자 300개를 비교해 불일치가 0개임을 확인했다. 포인트의 화면 배치 데이터는 이전과 같다.
- Geometry와 Material의 소유권은 바뀌지 않았으므로 기존 effect cleanup에서 계속 각각 `dispose()`한다.

### 포인트 10,000개 확장 (2026-09-14)

- 한 변의 점 수를 100으로 두면 `100 * 100`으로 총 10,000개가 된다. 각 점이 `x`, `y`, `z` 세 값을 사용하므로 위치 배열은 `Float32Array(30_000)`이다.
- `Float32` 한 요소는 4바이트이므로 위치 데이터 자체는 `30,000 * 4 = 120,000`바이트다. 런타임에서 `length: 30000`, `byteLength: 120000`을 확인했다.
- `pointIndex = row * 100 + column`으로 2차원 행과 열을 하나의 점 인덱스로 바꾸고, `offset = pointIndex * 3`부터 세 좌표를 저장한다.
- 점 간격 0.1과 중심 보정값 4.95를 사용해 첫 점과 마지막 점을 XZ 방향의 약 `-4.95`와 `4.95`에 놓았다. 100×100 점이 크기 10인 Grid 범위 안을 채운다.
- 점 수가 100배가 되어도 점 객체 10,000개를 만들지 않는다. 위치 배열 하나, `BufferAttribute` 하나, `BufferGeometry` 하나와 `Points` 하나를 계속 사용하며 Attribute의 `count`만 10,000이 된다.
- 점 개수 변화만 분리해 확인한 단계에서는 `PointsMaterial`의 색상과 크기 0.1을 유지했고, 다음 항목에서 Material만 별도로 조정했다.
- 사용자가 10,000개 점마다 `x`, `y`, `z` 세 값이 있고 `Float32` 한 요소가 4바이트이므로 `10,000 * 3 * 4 = 120,000`바이트가 됨을 설명했다. `Float32`는 값이 소수인지와 관계없이 항상 4바이트다.
- 사용자가 하나의 `Points`가 모든 좌표를 가진 Geometry를 참조하므로 점마다 `Points` 객체를 만들 필요가 없음을 설명했다. 정확히는 `Points → BufferGeometry → position BufferAttribute → Float32Array` 순서로 참조한다.
- `halfExtent`는 점 개수가 아니라 첫 점과 마지막 점 사이의 간격 수인 `pointsPerSide - 1`에 간격을 곱한 뒤 절반으로 나눈 값이다. 100개 점은 99개 간격이라 전체 폭이 9.9이고, 그 절반인 4.95를 빼면 양 끝이 `-4.95`와 `+4.95`가 된다.
- 한 축의 점 개수가 짝수면 원점에 점이 놓이지 않고 가운데 두 점 `-0.05`, `+0.05` 사이가 원점이 된다. 원점에도 점을 놓으며 대칭을 유지하려면 101개처럼 홀수를 사용한다.

### `PointsMaterial` 색상과 크기 조정 (2026-09-14)

- `Points` 하나가 Geometry와 Material 하나를 참조하므로 Material의 `color`와 `size`는 10,000개 점 모두에 공통으로 적용된다. 점마다 다른 색이 필요할 때는 별도의 color Attribute와 `vertexColors` 설정이 필요하다.
- 색상을 기존 노란색 `0xffc857`에서 어두운 배경과 회색 Grid에 구분되는 밝은 청록색 `0x38bdf8`로 바꿨다. `PointsMaterial`은 조명 계산 없이 이 색상을 출력한다.
- 크기를 기존 `0.1`에서 `0.06`으로 줄였다. 이는 0.1 간격의 조밀한 점이 면처럼 뭉치지 않게 하기 위한 시작값이며 실제 화면 픽셀 크기는 카메라 거리와 drawing buffer 크기의 영향도 받는다.
- `sizeAttenuation`은 기본값이 `true`다. PerspectiveCamera에서는 vertex shader가 카메라 공간의 깊이를 사용하므로 가까운 점이 더 크게, 먼 점이 더 작게 보인다.
- Material만 바꿨으므로 위치 배열과 `BufferAttribute`를 다시 만들지 않았고 점 개수도 10,000개로 유지된다. cleanup에서는 같은 `pointsMaterial.dispose()`가 GPU 관련 Material 리소스 정리를 맡는다.
- 런타임 검사에서 `color: 0x38bdf8`, `size: 0.06`, `sizeAttenuation: true`, `vertexColors: false`, `map: null`을 확인했다.
- 사용자가 `Points`는 Mesh와 비슷하게 Geometry와 Material을 묶는 하나의 렌더링 객체지만 삼각형이 아닌 점 primitive를 사용한다는 원리를 설명했다.
- 위치는 vertex shader 실행마다 Buffer에서 다르게 읽는 Attribute이고 현재 Material의 색상과 크기는 모든 실행이 공유하는 uniform이므로 10,000개 점에 함께 적용된다.
- 사용자가 거리 감쇠는 WebGL draw call 뒤 GPU vertex shader가 각 점의 카메라 공간 깊이로 `gl_PointSize`를 계산하는 과정이며, 점 사이 값을 섞는 보간이 아님을 설명했다.

### 포인트 수와 FPS 표시 (2026-09-14~15)

- 포인트 배열 생성과 UI가 모듈 상수 `POINT_COUNT`를 함께 사용한다. 포인트 수를 바꿀 때 Buffer 크기와 화면 숫자를 따로 수정해 어긋나는 일을 막는다.
- 기존 rAF 콜백이 `renderer.render()`를 호출한 횟수를 세고, rAF timestamp로 측정한 실제 경과 시간이 1초 이상이면 `렌더 횟수 * 1,000 / 경과 밀리초`를 반올림해 FPS를 구한다. 정확히 1초에 콜백이 오지 않아도 실제 경과 시간으로 보정한다.
- 첫 rAF timestamp는 샘플 시작 시각으로만 저장한다. 이후 60Hz timestamp 60개가 1초에 걸쳐 들어오면 60 FPS, 30Hz timestamp 30개면 30 FPS가 되는 것을 계산 검사로 확인했다.
- 렌더 횟수와 시간은 effect의 지역 변수라 매 프레임 React 렌더링을 일으키지 않는다. 계산된 표시값만 약 1초에 한 번 `framesPerSecond` state에 넣는다.
- FPS state가 바뀌면 Client Component의 통계 글자는 다시 렌더링되지만 Canvas는 같은 타입과 트리 위치에 있어 재사용된다. effect의 의존성 배열도 비어 있으므로 Scene, Renderer와 rAF를 다시 만들지 않는다.
- FPS 측정 자체에는 별도 `setInterval`을 사용하지 않아 최신 rAF 요청을 취소하면 렌더와 측정이 함께 멈춘다. 이후 추가된 재생 시계의 interval은 별도 effect와 cleanup이 관리한다.
- 표시되는 값은 rAF에서 실행한 렌더 호출 빈도의 1초 평균이다. 모니터 주사율, 브라우저 스케줄링, 비활성 탭, CPU와 GPU 부하의 영향을 받으며 GPU 명령 하나의 실행 시간을 직접 나타내지는 않는다.
- 통계 UI는 첫 샘플 전 `측정 중`을 보여 주고 이후 숫자를 표시한다. 매초 스크린리더 알림이 반복되지 않도록 live region은 사용하지 않는다.
- 사용자가 실제 화면에서 `측정 중`이 60 FPS로 바뀌는 것을 확인했다. 또한 rAF timestamp가 밀리초 단위이고 `렌더 횟수 * 1,000 / 실제 경과 밀리초`가 1초 기준 평균 FPS가 되는 이유를 설명했다.
- 사용자가 렌더 횟수와 경과 시간은 effect 지역 변수로 누적하고, 계산된 표시값만 약 1초마다 React state에 넣어 불필요한 매 프레임 React 렌더링을 피하는 구조를 설명했다.
- `POINTS_PER_SIDE`를 10과 100으로 바꿔 포인트 100개와 10,000개를 각각 확인했으며 둘 다 60 FPS였다. 이는 두 경우 모두 현재 모니터 주사율과 rAF의 약 16.7ms 프레임 예산 안에 들어왔다는 뜻이며 실제 CPU·GPU 작업량이 같다는 증거는 아니다.
- `POINTS_PER_SIDE`는 실행 중 상태가 아닌 모듈 상수다. 이번 비교는 저장 후 각 크기의 Geometry를 새로 만든 정상 상태 렌더링을 비교하며, 동적 Buffer 크기 변경이나 일부 좌표 갱신 성능을 시험하지 않는다.

### 공통 timestamp 단위와 기준 시점 (2026-09-15)

- 모든 Frame과 Event의 시간 필드 이름은 `timestampMs`로 통일한다.
- 가상 시나리오 시작을 `0ms`로 두고 내부 시간은 정수 밀리초로 저장한다. `12.4초`는 `12_400ms`이며 화면에 표시할 때만 `1_000`으로 나눈다.
- 공통 시간 규격을 사용하면 서로 다른 종류의 데이터를 같은 방식으로 비교, 정렬하고 재생할 수 있다.
- rAF 콜백의 `timestamp`는 브라우저 실행 시계다. 센서 데이터의 `timestampMs`로 직접 쓰지 않고 프레임 사이의 실제 경과 시간을 구해 시나리오 재생 시간을 전진시키는 데 사용한다.
- Camera, LiDAR와 Object Detection은 수집 주기가 다르므로 같은 배열 인덱스가 같은 시각을 의미하지 않는다. 재생 시각과 각 Frame의 `timestampMs` 차이를 비교해 사용할 Frame을 선택해야 한다.
- 원본 이미지와 포인트클라우드는 항상 보간할 필요가 없다. 우선 가장 가까운 Frame을 선택하고, 차량 상태처럼 연속값이 필요한 데이터만 별도의 보간 규칙을 검토한다.
- 사용자가 데이터 규격을 맞추면 사용하기 편해지고, 센서별 주기가 달라 배열 인덱스로 시계열을 동기화할 수 없음을 설명했다.

### LiDAR Frame 타입 (2026-09-15)

- `LidarFrame`은 측정 시점인 `timestampMs`와 포인트 좌표인 `positions`를 가진다.
- `positions`는 `[x, y, z, x, y, z, ...]` 순서의 `Float32Array`다. 포인트 수는 `positions.length / 3`으로 구하므로 별도 필드를 중복 저장하지 않는다.
- `Float32Array`는 Geometry 자체가 아니라 Geometry에 연결할 CPU 쪽 연속 좌표 데이터다.
- 데이터 계층에는 Three.js의 `BufferAttribute`를 넣지 않는다. 같은 LiDAR 데이터를 파싱, 캐시하거나 Worker로 전달하는 과정이 렌더링 라이브러리에 종속되지 않게 하기 위해서다.
- Three.js 런타임은 Frame의 좌표를 `itemSize: 3`인 `BufferAttribute`로 해석하고 Geometry에 연결한다.
- CPU의 `Float32Array` 값을 바꿔도 GPU는 변경을 자동 감지하지 않는다. Attribute의 `needsUpdate = true`로 버전을 올려야 다음 렌더 때 Renderer가 새 데이터를 GPU로 전송한다.
- GPU Buffer가 갱신돼도 새 픽셀을 보려면 `renderer.render()`가 다시 실행돼야 한다. 현재는 rAF가 다음 렌더를 예약하므로 별도 호출이 필요 없지만 정적 1회 렌더 방식에서는 직접 다시 호출해야 한다.
- 사용자가 CPU 배열의 변경을 GPU가 알 수 없으므로 `needsUpdate`가 필요하며 이후 렌더도 실행돼야 한다고 설명했다.

### Camera Frame 타입 (2026-09-15)

- `CameraFrame`은 촬영 시점인 `timestampMs`와 이미지 위치 문자열 `imageUrl`을 가진다.
- URL 문자열은 직렬화할 수 있으므로 Server Component에서 Client Component로 props를 통해 전달할 수 있다.
- Frame 데이터에는 `HTMLImageElement`, `ImageBitmap`이나 Three.js `Texture`처럼 특정 실행·렌더링 환경에 속한 객체를 넣지 않는다.
- 현재 MVP의 전방 카메라 패널은 React가 `<img>` UI를 구성하고 브라우저가 URL의 실제 파일 요청과 디코딩을 담당한다.
- 향후 같은 이미지를 3D Texture로 사용한다면 Three.js 런타임이 Texture를 만들고 교체·해제 시 `dispose()`한다. 이 경우에도 `CameraFrame`은 URL만 제공한다.
- 사용자가 URL 문자열을 Server Component에서 Client Component로 단방향 전달할 수 있고 실제 이미지는 렌더링 계층에서 로딩한다고 설명했다.

### Object Detection 타입 (2026-09-15)

- `ObjectDetectionFrame`은 인식 결과가 생성된 `timestampMs`와 같은 시점에 인식된 `ObjectDetection[]`를 묶는다. 한 시점에 객체가 없거나 여러 개일 수 있다.
- 개별 `ObjectDetection`은 `id`, `vehicle | pedestrian` 분류, `confidence`, 3D 박스 중심 `center`, `width, length, height` 크기와 수직축 회전 `yawRadians`를 가진다.
- `center`와 `size`는 각 숫자의 순서를 타입 편집기에 표시하는 named tuple이다. 실행 시에는 일반 숫자 배열이며 TypeScript가 순서의 의미를 알려 준다.
- `confidence`는 숫자 타입만으로 `0~1` 범위를 강제하지 못한다. 실제 외부 데이터를 연결할 때 파싱 경계의 런타임 검증이 별도로 필요하다.
- 프레임마다 객체 수와 배열 정렬 순서는 달라질 수 있으므로 배열 인덱스를 객체 식별자로 사용할 수 없다.
- 같은 실제 객체의 `id`는 tracker나 데이터셋 instance ID가 프레임 사이에서 유지해야 객체 선택과 시간에 따른 추적에 사용할 수 있다.
- 데이터 타입에는 Three.js Box Geometry나 Object3D를 넣지 않는다. Three.js 런타임이 숫자 데이터를 받아 렌더링 객체를 생성하고 이후 재사용·정리한다.
- 사용자가 `ObjectDetectionFrame`은 한 Frame의 여러 객체를 묶고, 같은 실제 차량은 이전·현재 Frame에서 같은 ID를 가져야 한다고 설명했다.

### Trajectory 타입 (2026-09-15)

- `TrajectoryFrame.timestampMs`는 Planning이 해당 예상 경로를 생성한 시점이다.
- `TrajectoryPoint.offsetMs`는 경로 생성 시점에서 얼마나 미래인지 나타내고, `position`은 그 미래 시점에 예상한 차량 위치다.
- 경로 점의 예상 시각은 `TrajectoryFrame.timestampMs + TrajectoryPoint.offsetMs`로 구한다. 같은 Frame 안에서는 `offsetMs`가 작은 점부터 시간순으로 둔다.
- 현재 시점에서 과거 로그를 재생하더라도 각 Trajectory는 당시 Planning이 바라본 미래 예측 스냅샷이다.
- 예측 `position`은 실제 차량 위치가 아니다. 이후 같은 시각의 `VehicleState`와 비교하면 예측과 실제 움직임의 차이를 분석할 수 있다.
- Planning이 경로를 다시 계산하면 새 `TrajectoryFrame`이 생기므로 급제동 전후에 예상 경로가 어떻게 바뀌었는지 시간축에서 비교할 수 있다.
- 사용자가 과거 데이터를 재생하면서도 당시 AI가 판단을 위해 예측한 미래 경로를 보존하려고 `offsetMs`와 예상 위치를 둔다고 설명했다.

### Vehicle State 타입 (2026-09-15)

- `VehicleStateFrame`은 실제 상태가 측정된 `timestampMs`, 차량의 `position`, `yawRadians`, `speedMetersPerSecond`와 `accelerationMetersPerSecondSquared`를 가진다.
- 가속도는 차량 진행 방향 기준의 부호 있는 값이다. 양수는 가속, 0은 속도 유지, 음수는 감속으로 해석한다.
- Trajectory는 과거 당시의 미래 예측이고 Vehicle State는 해당 시각에 실제로 관측된 값이므로 서로 다른 데이터다.
- Trajectory 점의 예상 시각은 `TrajectoryFrame.timestampMs + TrajectoryPoint.offsetMs`다. 이 시각과 같거나 가장 가까운 `VehicleStateFrame.timestampMs`의 실제 위치를 비교한다.
- 여기서 공통 시간축은 Unix epoch가 아니라 시나리오 시작을 `0ms`로 둔 상대 시간축이다.
- 급제동 여부는 실제 속도·가속도와 성격이 다른 사건이다. 상태에 boolean으로 중복 저장하지 않고 다음 단계의 Event 타입에서 발생 시각과 함께 표현한다.
- 사용자가 사건은 Event 타입에서 독립 관리하고 Trajectory 예상 시각과 Vehicle State 측정 시각을 공통 시간축에서 비교해야 한다고 설명했다.

### Event 타입 (2026-09-15)

- `ScenarioEvent`는 사건을 구별하는 `id`, 공통 시간축의 발생 시각 `timestampMs`, 사건 종류 `type`을 가진다.
- 현재 `type`은 첫 데모에 필요한 `"emergency-braking"`만 허용한다. 다른 사건이 실제로 필요해질 때 문자열 유니온에 종류를 추가한다.
- Event는 일정한 주기로 쌓이는 상태 Frame이 아니라 특정 순간에 발생하는 이산 데이터다.
- Vehicle State마다 사건 boolean을 반복 저장하지 않고 독립 Event 스트림으로 관리하면 전체 상태 배열을 하나씩 검색하거나 중복 여부를 확인하지 않고도 사건 목록과 타임라인 마커를 처리할 수 있다.
- 사용자가 독립 Event 스트림은 사건 조회와 중복 관리가 쉽고 마커도 독립적으로 확인하기 좋다고 설명했다.

### 가상 급제동 시나리오 데이터 (2026-09-15)

- `ScenarioData`는 시나리오 `id`, `durationMs`와 Camera·LiDAR·Object Detection·Trajectory·Vehicle State Frame 및 Event 배열을 하나로 묶는다.
- `mockScenario`는 0~15초를 표현한다. Camera는 1,000ms 간격으로 16개, LiDAR는 500ms 간격으로 31개라서 두 배열의 같은 인덱스가 같은 시각을 나타내지 않는다.
- 가상 좌표는 미터 단위이며 X는 좌우, Y는 높이, 양의 Z는 차량 진행 방향이다. 서로 비교할 위치는 모두 같은 시나리오 좌표계를 사용한다.
- 10초에 원본 카메라·LiDAR 데이터에 보행자가 등장하고, 11초부터 Object Detection에 안정적인 `pedestrian-1` ID로 나타난다.
- 12초에 생성한 Trajectory의 `offsetMs: 2_000`인 점은 예상 시각 14초와 위치 `[0, 0, 20]`을 뜻한다. 이 위치는 보행자 중심과 같아 충돌 예상 상태가 된다.
- 12.4초에 급제동 Event와 `-4m/s²` 감속이 시작되고 실제 차량은 13.4초에 Z 15.6m에서 정지한다. 급제동 후 Trajectory도 정지 위치를 넘지 않는다.
- 사용자가 재생 시각 12,400ms에서 Camera와 LiDAR의 같은 배열 인덱스를 사용하지 않고, 각 스트림의 `timestampMs`를 재생 시각과 비교해 Frame을 따로 선택해야 한다고 설명했다.
- 현재 Trajectory는 내 차량이 앞으로 어떻게 움직일지 정한 Planning 결과다. 관찰한 물체의 이동 히스토리는 같은 객체 ID의 Detection 위치를 시간순으로 연결하고, 관측 속도는 위치 변화량을 시간 변화량으로 나눠 구할 수 있다.
- 움직이는 물체의 미래 경로가 필요하면 내 차 Trajectory에 섞지 않고 객체 ID와 미래 offset을 가진 별도 예측 데이터로 표현한다. 실제 충돌 분석은 같은 미래 시각의 내 차 계획 위치와 물체 예상 위치를 비교해야 한다.
- 현재 Trajectory 5개는 실제 Planning 주기가 아니라 중요 장면만 남긴 최소 스냅샷이다. 0초 다음이 10초라서 중간 재생 시각에는 오래된 경로가 선택될 수 있으며, 실제 Planning은 더 짧은 주기로 경로를 다시 계산한다.

### 현재 재생 시간 React state (2026-09-16)

- `currentTimeMs`는 시나리오의 현재 재생 위치이며 Frame과 Event가 사용하는 것과 같은 정수 밀리초 단위를 사용한다.
- 초기값은 시나리오 시작인 `0ms`이고 전체 길이는 `mockScenario.durationMs`인 `15_000ms`다.
- 화면에 표시할 때만 두 값을 `1_000`으로 나누고 소수점 한 자리로 만들어 `0.0 / 15.0초`로 보여 준다.
- 재생 시간은 이후 버튼, 타임라인과 재생 흐름이 변경하고 화면에도 표시해야 하므로 React state가 소유한다. Three.js는 선택된 시점의 데이터를 받아 그리는 역할을 맡는다.
- 현재 단계는 state의 초기값과 표시만 구현했으며 setter를 사용하는 재생 동작과 Frame 선택은 아직 없다.
- 사용자가 시간축 변경을 화면에 보여 주기 위해 `currentTimeMs`를 state로 관리한다고 설명했다.

### 실제 경과 시간 기반 재생과 정지 (2026-09-16)

- `isPlaying`은 재생 중인지 나타내는 React state다. 이 값이 true일 때만 재생 effect가 interval을 만들고 false가 되면 cleanup에서 제거한다.
- `setInterval(100)`은 정확히 100ms마다 실행된다는 보장이 없고 메인 스레드 작업이나 비활성 탭에서 callback이 늦어질 수 있다.
- 고정 `+100ms`를 반복하면 지연된 만큼 시나리오 시간이 실제 시간보다 뒤처진다. 현재 구현은 재생 시작 시나리오 시간에 `performance.now()`로 측정한 실제 경과 시간을 더한다.
- 재생 시작 기준값은 화면에 표시할 필요가 없으므로 state가 아닌 ref에 저장한다. ref 변경은 React 재렌더링을 일으키지 않는다.
- 정지하면 현재 `currentTimeMs`를 유지하고 다시 재생할 때 그 값에서 새 기준을 잡는다. 15초에서는 자동 정지하고 다시 재생하면 0초로 초기화한다.
- 재생 시간 state가 약 100ms마다 바뀌어도 의존성 배열이 빈 Three.js 초기화 effect는 다시 실행되지 않아 Scene과 GPU 리소스가 유지된다.
- 사용자가 interval 주기는 정확하지 않으므로 시작 시각과 현재 callback 시각의 실제 간격을 계산해 state에 표시해야 한다고 설명했다.

### 타임라인 드래그와 접근성 값 (2026-09-16)

- 타임라인은 `currentTimeMs`를 `value`로 가지는 제어된 range input이다. React state가 바뀌면 손잡이 위치가 바뀌고 사용자가 손잡이를 옮기면 같은 state가 갱신된다.
- 범위는 `0~15_000ms`, 간격은 100ms이며 `valueAsNumber`를 사용해 input의 문자열 값을 다시 파싱하지 않고 숫자로 읽는다.
- 재생 중 타임라인을 움직이면 먼저 `isPlaying`을 false로 바꾼다. 그렇지 않으면 기존 재생 interval이 옛 시작 기준으로 계산한 시간을 다음 tick에 다시 넣어 사용자가 선택한 시각을 덮어쓸 수 있다.
- `aria-valuetext`는 화면 문구나 계산값이 아니라 접근성 API에 제공할 현재 값 설명이다. 실제 range 값 `12_400`을 스크린 리더가 `12.4초`로 이해할 수 있게 한다.
- `<label>`의 `타임라인`은 컨트롤 이름을 제공하고 `aria-valuetext`는 현재 값의 의미를 제공한다.
- 사용자가 재생을 멈추지 않으면 드래그 입력과 기존 interval이 같은 state를 갱신해 값이 오갈 수 있다고 설명했다.

### 최근접 Frame 선택 (2026-09-16)

- `findNearestFrame`은 목표 재생 시각과 각 Frame의 `timestampMs` 차이의 절댓값을 비교해 가장 가까운 Frame을 반환한다.
- 개념적으로 목표 시각의 이전 Frame과 다음 Frame 중 더 가까운 후보를 고른다. 정확히 같은 거리라면 미래 데이터를 먼저 선택하지 않도록 이전 Frame을 선택한다.
- 배열이 비어 있으면 선택할 Frame이 없으므로 `null`을 반환한다. 목표 시각이 전체 범위보다 앞이나 뒤라면 자연스럽게 첫 Frame이나 마지막 Frame이 선택된다.
- 함수는 구체적인 센서 타입 대신 `timestampMs` 조건만 요구하는 제네릭으로 만들어 Camera, LiDAR와 Object Detection 등에 재사용할 수 있다.
- 현재 가상 배열은 작아서 모든 원소를 한 번 확인하는 `O(n)` 선형 탐색을 사용한다. 이진 탐색은 실제 Frame 수와 탐색 비용이 병목임을 측정한 뒤 도입한다.
- 사용자가 최근접 선택은 이전과 이후 Frame을 찾아 비교하는 원리라고 설명하고 탐색 방식이 이진 탐색인지 질문했다.

### 인과적인 센서 Frame 동기화 (2026-09-16)

- 동기화는 Camera, LiDAR와 Object Detection의 Frame timestamp를 억지로 같게 만드는 작업이 아니다. 하나의 `currentTimeMs`와 동일한 선택 규칙을 각 센서 배열에 적용하는 작업이다.
- 기본 재생은 `findLatestFrameAtOrBefore`로 현재 시각 이하의 최신 Frame을 선택한다. `12_400ms`에 아직 획득하지 않은 `12_500ms` LiDAR Frame을 미리 보여 주지 않고 `12_000ms` Frame을 사용한다.
- `frame.timestampMs - currentTimeMs`가 음수면 Frame이 재생 시각보다 그만큼 오래됐다는 뜻이다. 센서 주기가 다르므로 선택된 Frame 시각과 오차도 센서마다 다를 수 있다.
- 최근접 선택은 양쪽 시각을 허용하는 오프라인 비교에 적합하고, 현재 시각 이하의 최신값 선택은 그 시각까지 시스템이 알고 있던 내용을 재현하는 인과적 재생에 적합하다.
- Trajectory 예측은 미래 시각의 실제 Vehicle State와 명시적으로 비교할 수 있지만, 그 목적 때문에 기본 센서 재생이 미래 Frame을 미리 선택해서는 안 된다.
- `synchronizedFrames`는 `currentTimeMs`가 바뀔 때 다시 렌더링되며 계산되는 파생값이다. 별도 state로 복제하지 않아 재생 시각과 선택 결과가 어긋나는 상태를 만들지 않는다.
- `useMemo`를 쓰면 FPS만 바뀌는 렌더링에서는 재계산을 피할 수 있지만, 재생 중에는 `currentTimeMs`가 100ms마다 바뀌어 대부분 다시 계산된다. 현재 총 63개 Frame의 선형 탐색은 작으므로 최적화하지 않는다.
- 실제 데이터에서 병목이 측정되면 `useMemo`와 이진 탐색을 검토하도록 코드에 `TODO`를 남겼다. `useMemo`는 정확성을 위한 장치가 아니라 성능 최적화 선택이다.
- 사용자가 서로 다른 timestamp라도 같은 관찰 시각을 기준으로 Frame을 골랐기 때문에 동기화된 것이며, 미래 Frame을 고를지 과거 Frame을 유지할지는 분석 목적에 따른 선택 문제라고 설명했다.

### 타임라인 Event 마커 (2026-09-16)

- 이벤트 위치 비율은 `event.timestampMs / durationMs * 100`이다. `12_400ms`는 전체 `15_000ms`의 `82.666…%`이므로 마커의 CSS `left` 값도 같은 비율을 사용한다.
- 재생 손잡이는 `currentTimeMs` state에 따라 계속 움직이지만 이벤트 마커는 로그에 기록된 고정 사건 시각을 나타낸다.
- 마커 위치는 Event 데이터와 시나리오 길이에서 다시 계산할 수 있는 파생값이다. 별도 state에 같은 값을 복제하지 않아 원본 이벤트와 표시 위치가 어긋날 가능성을 만들지 않는다.
- 파생값은 컴포넌트가 렌더링될 때 다시 계산될 수 있지만 입력값이 같으면 결과도 같은 `82.666…%`다. 계산된 값이라는 사실보다 독립적으로 변경할 원본 상태가 아니라는 점이 state가 필요 없는 핵심 이유다.
- `mockScenario.events.map()`을 사용하므로 이벤트 배열에 항목이 추가되면 같은 규칙으로 마커가 추가된다.
- 마커 레이어의 좌우 여백을 range 손잡이 반지름과 맞춰 비율의 양 끝이 손잡이 중심의 실제 이동 범위와 일치하게 했다.
- 마커는 `pointer-events: none`으로 드래그를 가로막지 않으며 이벤트 종류와 시각을 화면 문구, `title`과 접근성 이름으로 제공한다.
- 사용자가 이벤트 발생 시각을 전체 프로그램 길이에 대한 백분율로 바꿔 위치를 표시하며, 고정된 계산값이므로 별도 state가 필요 없다고 설명했다.

### 선택된 센서 Frame의 실제 화면 반영 (2026-09-16)

- LiDAR Frame마다 `BufferGeometry`를 새로 만들지 않고, 최대 Frame인 숫자 63개·포인트 21개 크기의 `Float32Array`와 `BufferAttribute`를 마운트 시 한 번 생성한다.
- 선택된 Frame이 바뀔 때 `positions`를 기존 배열 앞부분에 복사하고 `needsUpdate = true`로 다음 렌더의 GPU Buffer 갱신을 요청한다.
- `drawRange`는 Buffer의 최대 용량과 이번 Frame에서 실제로 그릴 포인트 수를 분리한다. 15개 Frame 뒤에 남는 6개 포인트의 초기값이나 이전값을 그리지 않고 앞의 15개만 draw call에 사용하게 한다.
- 사용자가 최대 크기의 배열에서 실제 데이터가 15개뿐이면 뒤쪽 값이 남을 수 있으므로 그리지 않을 범위를 알려 주는 것이 `drawRange`라고 설명했다.
- 선택된 LiDAR Frame 객체는 500ms마다 바뀌므로 좌표 갱신 effect도 재생 시간 state의 100ms 변경마다 실행되지 않고 선택 결과가 바뀔 때만 실행된다.
- `computeBoundingSphere()`는 GPU에 구를 전송하는 함수가 아니다. JavaScript/CPU에서 `position` Attribute를 순회해 경계 구를 다시 계산하고, Three.js가 Camera frustum과 비교해 객체 전체를 draw call에 넣을지 먼저 판정할 때 사용한다.
- bounding sphere 계산은 `drawRange`가 아닌 전체 Attribute 수를 기준으로 하므로 남은 좌표 때문에 실제 표시 범위보다 큰 구가 될 수 있다. 이는 불필요하게 그릴 가능성은 늘려도 보여야 할 점을 잘못 제거하지 않는 보수적 판정이다.
- Camera는 선택된 `imageUrl` 문자열만 정보 카드에 표시하고 실제 이미지는 아직 요청하지 않는다. Object Detection도 객체 수와 `pedestrian-1` ID만 표시하며 3D 박스는 Phase 5에서 만든다.
- 실제 타임라인 입력을 `0ms`에서 `11_000ms`로 이동해 Camera URL, LiDAR 포인트 수, 객체 ID가 함께 갱신되고 WebGL 포인트 draw count가 15개에서 21개로 바뀌는 것을 확인했다.

### 보행자 3D 바운딩 박스 (2026-09-17)

- `pedestrian`은 Three.js 용어가 아니라 `ObjectDetection.category`에서 객체 종류가 보행자임을 나타내는 문자열 값이다.
- 단위 크기 `BoxGeometry(1, 1, 1)`와 wireframe `MeshBasicMaterial`을 한 번 생성하고, 선택 Frame이 바뀔 때 같은 Mesh의 위치·크기·회전·표시 여부만 바꾼다.
- 데이터의 `center: [x, y, z]`는 Mesh의 `position`에 그대로 대응한다. `size: [width, length, height]`는 X가 좌우, Y가 높이, Z가 진행 방향인 장면 축에 맞춰 `scale(width, height, length)` 순서로 재배치한다.
- Y가 수직축이므로 yaw는 `rotation.y`에 적용한다. 현재 mock의 yaw는 0이지만 같은 경로로 이후 회전값을 반영할 수 있다.
- 현재 보행자 중심 `y=0.9`와 높이 `1.8`은 중심이 높이의 절반이어서 박스 아래가 `y=0`에 닿는다. 렌더러가 바닥 높이를 계산한 것이 아니며 center가 달라지면 박스도 그 위치로 이동한다.
- 11초 전에는 선택된 Object Detection Frame에 보행자가 없어 `visible = false`이고, 11초부터 같은 `pedestrian-1` 데이터로 `visible = true`가 된다.
- Geometry와 Material은 Frame마다 재생성하지 않으며 컴포넌트 cleanup에서 각각 `dispose()`한다.
- 사용자가 Three.js 박스 축이 X·Y·Z 순서이므로 데이터의 width·length·height를 장면 축에 맞게 넣어야 하며, 현재 데이터가 지면에 붙는 위치를 가정하고 있다고 설명했다.
- `null`은 매번 새 주소에 할당되는 객체가 아니라 JavaScript 원시값이다. React effect 의존성은 `Object.is`로 비교하므로 선택 결과가 계속 `null`이면 `null → null`은 변화가 아니며 effect가 다시 실행되지 않는다.
- Frame 선택 함수 자체는 `currentTimeMs`에 따른 React 렌더마다 호출된다. 현재 mock에는 0초부터 Object Detection Frame이 있어 선택 결과는 `null`이 아니라 객체 배열이 빈 Frame이고, Frame 참조가 1초마다 바뀔 때 박스 갱신 effect가 실행된다.
- 빈 배열에서 보행자를 찾고 `visible = false`를 다시 지정하는 현재 비용은 작다. 실제 데이터에서 병목으로 측정될 때만 선택된 보행자를 별도 파생값으로 분리하는 최적화를 검토한다.
- 사용자가 Detection이 없을 때도 Geometry를 메모리에 유지하고 `visible`로 draw call만 제어하면 Frame마다 객체와 GPU 리소스를 생성·해제하는 비용을 피할 수 있다고 설명했다.

### 차량 3D 바운딩 박스 (2026-09-17)

- Vehicle State는 시간에 따라 변하는 위치·yaw·속도·가속도를 보관하지만 차량 크기는 고정값이므로 `ScenarioData.egoVehicleSize`에 한 번만 저장한다.
- 보행자와 차량은 모두 단위 박스에서 크기만 달라지므로 `BoxGeometry(1, 1, 1)` 하나를 공유하고, 주황색과 초록색을 구분하기 위한 Material은 각각 소유한다.
- 현재 Vehicle State의 `position`은 3D 박스 중심이 아니라 지면 위 차량 footprint 중심이다. 차량 Mesh 중심 Y는 `groundY + height / 2`로 올려 하부가 지면에 닿게 한다.
- 보행자 Detection의 `center`는 이미 박스 중심이지만 Vehicle State 위치는 지면 기준점이므로 같은 숫자 배열 형태라도 의미에 따라 적용 방식이 다르다.
- `findLatestFrameAtOrBefore`로 현재 시각 이하의 최신 Vehicle State를 선택해 미래 상태를 미리 보여 주지 않는다. 선택된 Frame 참조가 바뀔 때 같은 차량 Mesh의 transform만 갱신한다.
- 보간은 단순한 화면 효과가 아니라 두 Frame 사이 목표 시각의 위치와 yaw를 계산하는 작업이다. 부드러운 움직임은 계산된 중간 위치를 매 재생 시각에 반영한 결과이며 현재 단계에는 넣지 않았다.
- 사용자가 차량 위치를 높이 절반만큼 올려야 하부가 지면에 닿는다고 설명하고, 보간이 부드러운 움직임인지 차량 위치 계산인지 질문해 두 개가 원인과 결과 관계임을 확인했다.

### 예상 주행 경로 3D 선 (2026-09-17)

- 현재 재생 시각 이하의 최신 `TrajectoryFrame`은 그 시점에 분석 가능한 Planning 스냅샷이다. Frame의 `timestampMs`보다 미래에 생성된 계획을 미리 선택하지 않는다.
- `TrajectoryPoint.position`은 공통 시나리오 좌표계의 절대 위치이고, `offsetMs`는 좌표에 더하는 값이 아니라 계획 생성 시점부터 몇 ms 뒤의 위치인지 나타낸다. 예상 절대 시각은 `TrajectoryFrame.timestampMs + offsetMs`다.
- 최대 4개 점을 담는 재사용 Buffer에 선택 계획의 좌표를 복사하고 `needsUpdate`로 GPU 전송을 예약하며 `drawRange`로 현재 점 개수만 그린다.
- 경로는 Grid와 겹쳐 깜빡이는 z-fighting을 피하기 위해 화면에서만 Y를 0.05m 올린다. 분석용 원본 위치는 바꾸지 않는다.
- 서로 다른 Planning Frame을 보간하면 플래너가 실제로 출력하지 않은 중간 경로를 만들어 로그의 의사결정 변화를 흐릴 수 있으므로 현재는 계획 스냅샷을 그대로 전환한다.
- 12.0초 계획의 14.0초 예상 위치 Z 20m와 14.0초 실제 Vehicle State Z 15.6m는 4.4m 차이가 난다. 이 오차는 계획 추종·예측 평가에 중요한 값이지만, 12.4초에 보행자를 반영한 새 급제동 계획이 생성됐으므로 기존 계획이 폐기된 맥락까지 함께 봐야 한다.
- 사용자가 당시 Planning의 예상 위치와 이후 같은 시각의 실제 측정 위치를 비교하는 작업이 계획 품질을 판단하는 중요한 지표라고 설명했다.

### 충돌 예상 구간 강조 (2026-09-17~19)

- `TrajectoryPoint`는 떨어진 점 표본이므로 충돌은 점 일치만 비교하지 않고 인접한 두 점 사이의 선분을 검사해야 한다. 양 끝점이 영역 밖이어도 가운데가 통과할 수 있다.
- 현재 가상 시나리오는 차량과 보행자의 yaw가 0이고 보행자가 정지해 있다고 가정한다. XZ 평면에서 보행자 footprint를 차량 반폭·반길이만큼 확장하면 차량 박스 전체 대신 차량 중심 경로를 검사할 수 있다.
- 보행자 폭·길이 0.6m와 차량 폭 1.8m·길이 4.5m로 만든 확장 영역은 X `[-1.2, 1.2]`, Z `[17.45, 22.55]`다.
- 선분을 `P(t) = start + t(end - start)`로 표현하고 X·Z 각 축에서 영역 안에 있는 `t` 범위의 교집합을 구하는 slab clipping을 사용한다. 이 비율로 XYZ를 보간해 실제로 겹친 일부의 양 끝점을 얻는다.
- 12.0초 계획은 마지막 선분 Z `16 → 20` 중 `17.45 → 20`이 충돌 구간이고, 12.4초 급제동 계획은 최대 Z 15.6에서 멈춰 충돌 구간이 없다.
- 전체 경로는 노란 `Line`으로 유지하고 충돌 부분만 빨간 `LineSegments`로 덮는다. 불연속 충돌 구간끼리 자동으로 연결하지 않으며, 최대 18개 숫자의 Buffer를 Frame 사이에서 재사용한다.
- 충돌 결과는 선택된 Trajectory와 보행자에서 계산되는 파생값이므로 별도 React state로 복제하지 않는다. 두 선택 객체가 바뀔 때만 effect가 Buffer를 갱신한다.
- 일반적인 회전·커브 충돌에서는 미래 시각별 차량과 객체의 OBB를 SAT로 비교하고 샘플 사이 움직임에는 연속 충돌 판정이 필요하다. 현재 Trajectory에는 미래 차량 yaw와 보행자 미래 예측이 없어 이번 범위에는 포함하지 않는다.
- 사용자가 확장 사각형 방식은 yaw가 맞는 조건을 전제로 한다는 점을 짚고 실제 충돌 판정에서 회전과 커브를 어떻게 다루는지 질문했다.
- 사용자가 Planning 경로는 이미 인접점 사이의 최소 선분 집합이고, 서로 떨어진 충돌 조각은 `LineSegments`의 독립된 선분 쌍으로 그려야 한다고 설명했다. 원래 Planning 선분 전체가 아니라 slab clipping으로 확장 영역 안에 들어온 일부만 빨간 선분이 된다는 점을 보완했다.
- 축 정렬 사각형 두 개는 각 축의 중심 거리와 반크기 합을 비교해 겹침을 보장할 수 있고, 선분은 X·Z에서 허용되는 `t` 구간의 교집합이 비지 않을 때만 충돌한다. 이 수학적 보장은 yaw 0·정지 객체·선형 구간이라는 모델 안에서 정확하며, 모델 가정 자체가 실제 세계의 한계다.
- 사용자가 충돌 여부만 응용하는 것보다 판정 수식이 왜 성립하고 어떤 조건에서 보장되는지 이해하고 함수를 만드는 과정도 학습의 핵심이라고 밝혔다. 이후 기하 알고리즘은 구현과 함께 성립 이유와 한계를 설명한다.
- `t`는 실제 좌표값이 아니라 한 원본 선분 안의 진행 비율이다. `t=0`은 시작점, `t=1`은 끝점이며 `clipSegmentToBounds`를 새 선분에 호출할 때마다 후보 구간을 `[0, 1]`로 다시 초기화한다.
- 한 축의 좌표식 `value(t) = startValue + t(endValue - startValue)`에 경계값을 넣고 정리하면 `t = (boundary - startValue) / (endValue - startValue)`가 된다. 이 식으로 최소·최대 경계에 닿는 두 비율을 구한다.
- X와 Z에서 각각 허용되는 비율 구간이 있어도 같은 `t`에서 두 축을 동시에 만족해야 충돌이다. 그래서 진입값들의 최댓값과 이탈값들의 최솟값을 사용하며, 최종 진입값이 이탈값보다 크면 교집합이 없다.

### 보행자 선택 (2026-09-19, 이해 확인 대기)

- Canvas click의 `clientX`, `clientY`를 `getBoundingClientRect()` 안의 비율로 만든 뒤 NDC `[-1, 1]`로 변환한다. DOM Y는 아래로 증가하고 WebGL NDC Y는 위로 증가하므로 Y 부호를 뒤집는다.
- `Raycaster.setFromCamera()`는 Camera 위치에서 NDC가 가리키는 3D 방향으로 광선을 만들고, 보행자 Mesh의 `BoxGeometry` 삼각형 면과 교차하는지 검사한다. `wireframe`은 렌더링 방식이라 선 사이의 면도 선택 영역이다.
- 현재 Three.js Raycaster는 `visible = false`를 검사하지 않으므로 숨긴 보행자를 handler에서 먼저 제외한다. 클릭 직전에 Camera와 Mesh의 world matrix를 갱신해 seek 직후 첫 렌더 전에도 최신 transform을 사용한다.
- React는 Frame 객체나 Three.js Mesh 대신 안정적인 `ObjectDetection.id`를 선택 state로 가진다. click handler는 Mesh `userData`의 최신 ID를 읽어 오래된 Frame closure를 피한다.
- 같은 ID가 다음 Detection Frame에도 있으면 선택을 유지하고, 빈 공간을 클릭하거나 대상이 사라지면 해제한다. Three.js는 기존 Material 색만 바꾸며 새 GPU 리소스를 만들지 않는다.
- Canvas click listener는 마운트 시 한 번 등록하고 cleanup에서 같은 함수 참조로 제거한다. Raycaster와 Vector2는 JavaScript 계산 객체라 별도 `dispose()`가 필요 없다.

### 선택 객체 정보 표시 (2026-09-22, 사용자 이해 확인 대기)

- `Raycaster.intersectObject()`는 교차 지점 배열을 반환하므로 `.length > 0`은 지정한 Mesh와 한 번 이상 교차했는지 확인한다. `recursive: false`는 자식 객체 검사만 제외한다. 사용자가 배열 결과에서 `hit.object`를 직접 사용할 수 있는지 질문했고, 여러 객체를 검사할 때는 그 객체의 ID를 읽는 방법이 유용함을 설명했다.
- React에는 안정적인 객체 ID만 선택 state로 저장하고, 패널에 필요한 신뢰도·크기·인식 시각은 현재 Detection Frame에서 같은 ID의 객체를 찾아 표시한다. 이 방식은 Frame이 바뀔 때 오래된 객체 정보를 고정해 두지 않는다.
- 브라우저에서 선택 후 12초 96%에서 11초 90%로 갱신되며, 빈 곳 클릭과 대상 소멸 시 안내 문구로 돌아오는 것을 확인했다. 사용자가 이 파생 데이터 흐름을 설명할 수 있는지는 아직 확인하지 않았다.

### 가상 전방 카메라 패널 (2026-09-23, 사용자 이해 확인 대기)

- `CameraFrame`은 촬영 시각과 직렬화 가능한 이미지 URL만 보관한다. React가 선택된 URL을 `<img src>`에 반영하면 브라우저가 정적 파일 요청·디코딩·표시를 담당한다.
- `public/mock-camera/*.svg`는 앱에서 `/mock-camera/*.svg` URL로 접근할 수 있다. 가상 SVG에 고정 16:9 크기를 주어 Frame 전환 시 레이아웃이 흔들리지 않게 했다.
- 카메라 주기가 1초이므로 재생 시각 12.4초에는 12초 Camera Frame이 최신 과거 값이다. 13초 급제동 Frame을 미리 표시하지 않는 인과적 동기화가 브라우저 검사에서 유지됐다.
- 카메라 패널은 React UI이며 Three.js Texture가 아니다. 따라서 새 Geometry·Material·Texture와 `dispose()` 대상이 추가되지 않았다.
- 사용자가 URL 데이터와 실제 브라우저 이미지 객체의 책임 차이를 설명할 수 있는지는 아직 확인하지 않았다.

### Viewer 책임 분리 리팩터링 (2026-09-23, 사용자 이해 확인 완료)

- Custom Hook은 기능을 숨기는 이름표가 아니라 서로 함께 변하는 state와 effect의 책임 경계다. `usePlayback`은 시간 진행 규칙을, `useObjectSelection`은 선택 ID와 최신 Frame 조회 규칙을 묶는다.
- `selectScenarioFrames`는 React state를 만들지 않는 순수 함수다. 같은 시나리오와 같은 시각을 넣으면 같은 선택 규칙으로 결과를 만들기 때문에 동기화 정책을 UI와 분리해서 읽을 수 있다.
- `ViewerCanvas`는 702줄에서 78줄로 줄었고, 현재는 데이터와 기능을 조립하는 역할만 한다. 표시 전용 컴포넌트는 받은 props를 화면으로 바꾸며 Three.js 객체를 직접 다루지 않는다.
- `useThreeViewer`는 여전히 큰 Hook이지만 Scene과 GPU 리소스의 생성·재사용·해제를 같은 소유자 안에서 추적하려고 한곳에 유지했다. 줄 수만 줄이려고 여러 Hook으로 나누면 같은 Geometry를 누가 생성하고 누가 `dispose()`하는지 오히려 흩어질 수 있다.
- `ViewerCanvas`의 `"use client"` 아래에서 import되는 컴포넌트와 Hook도 Client Component 그래프에 포함된다. 브라우저 API를 쓰는 모든 파일에 지시문을 반복할 필요는 없다.
- 주석은 `무엇을 하는 코드인지`를 문법 그대로 반복하기보다 `왜 Buffer를 재사용하는지`, `왜 DOM Y를 뒤집는지`, `왜 공유 Geometry를 한 번만 정리하는지`처럼 코드만으로 알기 어려운 이유와 책임을 설명해야 한다.
- 구조를 바꿔도 동작이 같아야 리팩터링이다. TypeScript와 build뿐 아니라 실제 Canvas 클릭, seek 뒤 ID 유지, Buffer draw count, 카메라의 인과적 Frame 선택과 화면 이탈 cleanup을 회귀 검사했다.
- 사용자가 Three.js 관련 객체와 기능을 `useThreeViewer`에 모아 생성부터 메모리·GPU 리소스 정리까지 같은 Hook이 맡게 한 구조라고 설명했다. 순수 충돌 계산은 Three.js 런타임 책임이 아니므로 `_analysis`에 남는다는 경계도 함께 확인했다.

### LiDAR 현재 Frame 캐시와 GPU Buffer (2026-09-23~24, 사용자 이해 확인 완료)

- `LidarFrame.positions`의 `Float32Array`는 CPU에 있는 LiDAR 점 좌표 `[x, y, z, ...]`다. Trajectory 선의 Buffer나 차량 Mesh를 뜻하지 않는다.
- 재생 시각에서 필요한 LiDAR timestamp를 찾는 과정은 계속 필요하다. 캐시는 그 timestamp의 Frame을 이미 로딩했는지 확인해 같은 Frame과 좌표 배열을 재사용한다.
- Three.js의 `lidarPositionAttributeRef`는 화면에 점을 그리기 위해 마운트 시 한 번 만든 BufferAttribute다. CPU 캐시가 Frame을 돌려주면 좌표를 이 기존 배열에 복사하고 `needsUpdate`로 GPU 전송을 예약한다.
- 현재 mock 데이터는 모든 원본 Frame을 이미 메모리에 두므로 이 캐시는 로더 중복 호출을 보여 주는 학습 모델이다. 0초 miss → 12초 miss → 0초 hit를 브라우저에서 확인했지만 메모리 절감이나 실제 파일 로딩 속도 개선을 측정한 것은 아니다.
- 빠른 seek에서는 이전 로딩 완료가 현재 선택을 덮어쓰지 않게 하며, 컴포넌트 해제 시 Map을 비워 참조를 끊는다. 캐시 크기 제한과 축출은 다음 학습 단계다.
- CPU 캐시에는 timestamp별 `LidarFrame`과 `Float32Array`가 여러 개 있을 수 있지만, Three.js는 현재 표시할 LiDAR 좌표용 BufferAttribute와 GPU Buffer 하나를 재사용한다. 12초를 그린 뒤 캐시된 0초로 돌아가도 GPU Buffer에는 12초 좌표가 있으므로 0초 좌표를 다시 복사하고 업로드해야 한다.
- `Float32Array`는 CPU 메모리의 좌표 표현이고 `WebGLBuffer`는 GPU 메모리의 바이트 저장 공간이다. `needsUpdate = true`가 Attribute 버전을 올리면 Three.js Renderer가 다음 렌더에서 내부적으로 `gl.bufferSubData()`를 호출한다.
- `geometry.setDrawRange(start, count)`는 Geometry의 `drawRange` 속성을 설정해 Draw Call이 사용할 점 범위를 정한다. `BufferAttribute.addUpdateRange(start, count)`는 기존 GPU Buffer 중 CPU에서 다시 전송할 데이터 범위를 정하며 새 `Float32Array`나 GPU Buffer를 만들지 않는다.
- `updateRange`로 점 20개에 해당하는 Float 60개만 전송해도 `drawRange`가 10,000점이면 렌더링은 10,000점을 다시 수행한다. 사용자가 update 범위는 전송량을, draw 범위는 그릴 점 범위를 줄인다고 설명해 두 개념의 차이를 확인했다.

### LiDAR 이전·다음 Frame prefetch (2026-09-24, 사용자 이해 확인 대기)

- 현재 Frame을 화면에 전달한 뒤 양옆 timestamp를 CPU 캐시에 미리 넣는다. 캐시에 미래 Frame이 있어도 화면 선택은 계속 `currentTimeMs` 이하의 최신 Frame만 사용한다.
- 완료된 Frame 캐시와 별도로 진행 중 Promise를 timestamp별로 보관하면 현재 로딩과 prefetch가 겹칠 때 같은 요청을 공유할 수 있다.
- prefetch는 현재 표시 Frame이나 hit·miss 판정을 바꾸지 않고 캐시 항목 수만 갱신한다. 캐시 최대 크기와 축출 정책은 다음 단계다.

### LiDAR 캐시 최대 크기와 LRU 축출 (2026-09-28, 사용자 이해 확인 완료)

- 완료된 CPU Frame 캐시는 최대 5개로 제한했다. 현재·이전·다음 prefetch 작업 집합 3개를 유지하면서 최근에 탐색한 Frame 2개도 남길 수 있는 학습용 크기다.
- JavaScript `Map`은 삽입 순서를 유지한다. cache hit로 `get()`한 항목을 삭제 후 다시 넣으면 맨 뒤의 최근 사용 위치로 이동하고, 새 Frame을 넣은 뒤 맨 앞 timestamp를 지우면 가장 오래 사용하지 않은 항목을 제거할 수 있다.
- 진행 중 Promise는 완성된 `LidarFrame`이나 좌표 배열이 아니므로 Frame 캐시 항목 수에 포함하지 않는다. Promise가 완료돼 Frame이 저장될 때 LRU 최대 크기를 적용한다.
- LRU는 최근 접근 패턴을 기준으로 재사용 가능성이 높은 Frame을 남기지만 실제 LiDAR Frame의 메모리 크기나 사용자 seek 패턴을 측정해 정한 최적값은 아니다. 실제 데이터 연결 뒤 용량 5가 적절한지 다시 측정해야 한다.
- `drawRange`와 GPU Buffer 재사용은 CPU Frame 캐시 축출과 별개다. CPU 캐시에서 Frame이 제거되어도 현재 Three.js Buffer에 복사된 좌표는 다음 Frame 갱신 전까지 렌더 리소스에 남을 수 있다.
- 사용자가 용량 3의 `[0, 500, 1000]`에서 `get(0)`이 0을 맨 뒤로 옮기고, 이후 `set(1500)`이 맨 앞의 500을 제거한다고 설명해 LRU 순서 갱신을 확인했다.
- `Map`의 순서 그림은 JavaScript 배열 저장 구조를 뜻하지 않는다. ECMAScript는 관찰 가능한 삽입 순서를 보장하고 실제 해시 저장과 순서 관리 방식은 엔진이 결정하므로 배열 `shift()`와 같은 전체 요소 복사를 가정하지 않는다.

### LiDAR Frame 로딩 시간 (2026-09-28, 사용자 이해 확인 대기)

- `performance.now()`는 브라우저에서 단조 증가하는 고해상도 시각을 제공한다. 모의 로더 호출 직전과 Promise 완료 직후의 차이로 검색·비동기 경계·좌표 배열 복사에 걸린 시간을 측정한다.
- cache hit에서는 로더를 호출하지 않으므로 새로운 로딩 시간이 존재하지 않는다. Metrics는 0ms로 오해하게 표시하지 않고 `캐시로 생략`이라고 구분한다.
- prefetch가 시작한 Promise를 현재 요청이 함께 기다리면 동일한 Frame과 측정 시간을 공유한다. prefetch만 완료된 경우에는 현재 화면의 로딩 시간 state를 바꾸지 않는다.
- Node의 모의 1포인트 Frame에서는 약 `0.10ms`가 측정됐지만 실제 파일 I/O나 대규모 LiDAR 파싱을 포함하지 않으므로 Worker 필요성을 판단할 근거가 아니다.

### Viewer 레이아웃 안정성 (2026-09-24)

- 내용 크기를 따라가는 flex 오버레이에서는 `측정 중`·숫자 FPS와 `loading`·`hit`·`miss`처럼 길이가 다른 문자열이 바뀔 때 상자의 폭도 바뀐다. 고정 폭 grid와 같은 크기의 열을 사용하면 값은 갱신되어도 주변 배치가 밀리지 않는다.
- 자주 함께 보는 Canvas와 타임라인은 DOM 순서도 가깝게 두어야 긴 카메라·객체 정보 패널을 지나 이동하지 않고 장면을 바로 seek할 수 있다.
- 이번 변경은 표시 위치와 크기만 조정했다. 캐시 상태 전환을 숨기거나 이전 LiDAR Frame을 로딩 중에 유지하는 데이터 정책 변경은 포함하지 않았다.

### DriveScope 디스크 포맷과 외부 JSON 검증 (2026-09-29)

- TypeScript 타입은 컴파일되는 코드의 형태를 검사하지만 Python이 생성한 JSON의 런타임 값까지 보장하지 않는다. 외부 JSON을 `unknown`으로 받고 필드와 범위를 검사한 뒤 manifest 타입으로 좁혀야 한다.
- LiDAR 좌표를 JSON 숫자 배열 대신 `x, y, z` Float32 바이너리로 두면 각 포인트는 12바이트이며 기대 파일 크기는 `pointCount × 12`바이트로 확인할 수 있다.
- manifest의 자산 경로를 manifest 기준 상대 경로로 제한하면 시나리오 디렉터리 전체를 다른 정적 배포 위치로 옮겨도 내부 경로를 유지할 수 있다.
- 원본 microsecond timestamp의 차이를 먼저 구한 뒤 1,000으로 나누고 내림하면 모든 센서를 0부터 시작하는 공통 정수 millisecond 시간축에 놓을 수 있다.
- nuScenes 좌표 보정과 Viewer 축 변환을 Python에서 한 번 끝내면 브라우저 로더는 동일한 `Float32Array` 데이터 경계만 다루고 Three.js 런타임은 좌표계 변환 책임을 갖지 않는다.
- Python 변환기는 최종 사용자가 브라우저에서 실행하는 기능이 아니라, 원본 nuScenes를 웹 제공용 데이터로 정규화하는 오프라인 ingestion 단계다. 실제 서비스에서는 같은 변환기를 업로드 뒤의 작업 큐·서버 Worker가 자동 실행할 수 있다.
- `timestampOriginUs`는 센서 주기가 아니라 선택한 센서 Frame 중 가장 이른 절대 시각이다. Python이 이를 기준으로 상대 `timestampMs`를 만들며 Viewer 재생은 작은 상대 시간만 사용한다.
- Node 검증 스크립트는 `readFileSync → JSON.parse → parseDriveScopeManifest` 순서로 fixture를 검사한다. 미래 브라우저 로더는 파일 시스템 대신 `fetch → response.json → parseDriveScopeManifest` 순서를 사용하고 같은 순수 parser를 재사용한다.
- 정적 배포 파일도 첫 접근에는 HTTP 로딩이 있다. DriveScope CPU Frame 캐시, 브라우저 HTTP cache, CDN cache, 원본 서버 순서의 여러 캐시 계층 가운데 먼저 hit한 위치에서 데이터를 얻는다.
- 카메라와 LiDAR의 timestamp 선택과 네트워크 준비 완료는 서로 다른 문제다. 연속 재생에서는 센서를 독립적으로 갱신하고, 정지·seek 분석에서는 센서별 timestamp와 loading 상태를 함께 보여주는 방향으로 설계한다.

### nuScenes mini 첫 scene 변환 (2026-09-30, 사용자 이해 확인 대기)

- 실무에서도 원본 로그의 복잡한 테이블·좌표·파일 형식을 서비스 내부 계약으로 정규화하는 오프라인 ingestion/ETL 변환기를 둔다. 공식 devkit은 nuScenes를 읽는 책임을 맡고 DriveScope Python CLI는 제품 전용 manifest·축·바이너리 계약으로 바꾸는 얇은 어댑터다.
- 첫 scene은 sample 39개이며 각 sample의 keyframe `LIDAR_TOP`과 `CAM_FRONT`만 변환했다. `sweeps`에는 중간 센서 Frame이 더 많지만, 첫 실제 연결에서 시간·메모리 범위를 작게 유지하려고 아직 집계하지 않았다.
- 점 하나는 `sensor → 현재 ego → global → 첫 LiDAR ego` 순서로 이동한다. 행렬을 코드에 쓰면 오른쪽의 sensor 변환부터 점에 적용되므로 `scenarioFromGlobal @ globalFromCurrentEgo @ currentEgoFromSensor` 순서가 된다.
- 첫 Camera timestamp가 첫 LiDAR보다 35ms 빠르므로 공통 origin은 Camera가 되고 LiDAR 배열은 `35ms`부터 시작한다. 공통 시간축의 origin과 좌표계 원점으로 선택한 센서 pose는 서로 다른 개념이다.
- 실제 `scene-0061`은 LiDAR 39개·Camera 39개, 총 1,354,112 LiDAR 포인트와 `19,185ms` 길이로 변환됐다. TypeScript parser가 manifest를 검증하고 각 LiDAR 파일 크기가 `pointCount × 12`인지, 모든 카메라 파일이 존재하는지 교차 확인했다.
- 생성 결과는 원본 데이터와 마찬가지로 개발용 대용량 자산이므로 Git 소스에 포함하지 않는다. 저장소에는 재현 가능한 변환 코드·의존성·포맷·검증 절차만 남긴다.

### 실제 ego vehicle 궤적 보존 (2026-09-30)

- 사용자가 LiDAR 점군을 첫 차량 기준의 공통 좌표로 옮겼다면 정적인 환경뿐 아니라 그 안에서 이동하는 실제 차량 궤적도 함께 있어야 한다고 설명했다.
- 각 Frame의 ego pose를 점군 변환에 사용하는 것과 그 pose를 Viewer용 데이터로 보존하는 것은 별개의 책임이다. v1은 변환 계산 뒤 pose를 버렸기 때문에 실제 차량 Mesh를 움직일 정보가 없었다.
- 첫 LiDAR ego pose의 역변환을 현재 ego pose에 곱하면 첫 차량은 원점·yaw 0이 되고 이후 pose는 첫 차량으로부터의 상대 위치와 방향이 된다. 같은 행렬을 LiDAR와 ego vehicle에 적용해야 둘이 하나의 시나리오 좌표계에서 맞는다.
- 위치와 yaw는 nuScenes pose에서 직접 얻을 수 있지만 속도와 가속도는 현재 입력에 명시적으로 포함하지 않았으므로 추정값을 manifest에 사실처럼 저장하지 않는다.

### 반응형 Viewer 셸과 런타임 경계 (2026-09-30, 사용자 이해 확인 대기)

- React 컴포넌트와 Hook의 소유권을 유지한 채 상위 DOM 그룹과 CSS Grid만 바꾸면 재생 state, LiDAR 캐시와 Three.js Canvas 런타임을 다시 설계하지 않고도 넓은 화면의 병렬 비교와 좁은 화면의 한 열 흐름을 만들 수 있다.
- grid track을 `minmax(0, 1fr)`로 두고 축소돼야 하는 자식에도 `min-width: 0`을 적용해야 긴 상태 문자열과 파일 경로가 열 너비를 밀어내지 않는다. 모바일 실측에서 문서 `scrollWidth`와 `clientWidth`가 같고 viewport 밖으로 나간 요소가 없음을 확인했다.
- 빌드 성공은 인터랙션 보존을 증명하지 않는다. 실제 브라우저에서 재생·정지, `12초` seek, 센서 동기화와 Raycaster 객체 선택을 다시 실행해 표시 계층 변경 뒤에도 기존 상태·Three.js 경계가 동작함을 확인했다.
- 초록색 상태 표시는 단순 장식이 아니라 데이터가 실제로 존재한다는 의미여야 한다. 로딩 전이나 누락 Frame에도 성공색을 고정하면 사용자가 동기화 성공으로 오해하므로 상태 텍스트와 색은 같은 사실을 표현해야 한다.

### 표시 포맷과 계산 로직의 분리 (2026-09-30)

- 여러 컴포넌트가 같은 밀리초 값을 소수점 첫째 자리의 초 문자열로 보여준다면 변환 규칙을 공통 함수로 두어 정밀도와 표기를 한곳에서 유지할 수 있다.
- 화면 표시용 문자열 변환과 위치·속도 등에 사용하는 숫자 계산은 책임이 다르다. 이번에는 표시 중복만 `formatSeconds()`로 모으고 시나리오 좌표 계산은 그대로 유지했다.

### 로컬 산출물과 브라우저 사이의 HTTP 경계 (2026-10-01)

- 웹 페이지의 JavaScript는 사용자 PC의 임의 `C:\...` 경로를 직접 읽지 못한다. 로컬 개발에서는 Next.js Route Handler가 서버 권한으로 파일을 읽고, 브라우저는 same-origin HTTP로만 요청하도록 나눈다.
- `DRIVESCOPE_DATA_ROOT`는 `NEXT_PUBLIC_` 접두사가 없어 서버에서만 읽힌다. 개인 절대 경로는 `.env.local`에만 두고 Git과 브라우저 bundle에 넣지 않는다.
- Route Handler가 설정 루트 아래의 manifest와 LiDAR 패턴만 허용하면 브라우저가 API 경로를 임의의 로컬 파일 읽기로 바꾸지 못하게 한다. 패턴 확인과 `path.relative()` 루트 내부 확인을 둘 다 적용했다.
- manifest를 먼저 읽어야 각 Frame의 timestamp·상대 경로·포인트 수를 알 수 있다. 이 메타데이터로 재생 시각에 필요한 바이너리만 요청하면 전체 39개 Frame을 처음부터 메모리에 올리지 않는다.
- `ArrayBuffer.byteLength === pointCount × 3 × 4`를 확인한 뒤에만 `Float32Array`로 바꾸면 잘못된 파일을 GPU Buffer에 전달하기 전에 중단할 수 있다. 현재 Windows 환경은 little-endian이므로 복사 없이 typed array view를 쓰고, 다른 endian은 `DataView.getFloat32(..., true)` 경로로 보정한다.
- CPU Frame 캐시는 실제 파일 로더를 주입받아도 Promise 공유·prefetch·LRU 책임을 그대로 유지할 수 있다. 캐시가 데이터가 어디서 오는지까지 알면 모의·HTTP 로더마다 중복 구현하게 된다.
- 배포된 Next.js 서버는 개발자 PC의 디스크를 볼 수 없다. 배포에서는 산출물을 정적 파일 서버·CDN·오브젝트 스토리지에 두고 같은 manifest 상대 경로 계약을 유지해야 한다.

### 실제 ego pose와 추적 Camera (2026-10-01)

- 사용자가 공통 시나리오 좌표는 그대로 두고 가상 Camera가 차량을 따라가야, 정적인 환경과 이동하는 차량의 관계를 보존하면서 긴 장면도 계속 관찰할 수 있다고 설명했다.
- 실제 manifest에는 위치와 yaw만 있으므로 최소 계약을 `EgoPoseFrame`으로 분리했다. 가상 `VehicleStateFrame`은 여기에 속도·가속도를 더하지만, 실제 데이터에는 측정하지 않은 값을 만들지 않는다.
- 당시 v2 Viewer의 yaw 0은 +Z 진행 방향이었고 전방 단위 벡터는 `[sin(yaw), 0, cos(yaw)]`였다. 2026-10-03 좌우 반전 수정 후 실제 v3는 -Z 전방·`[-sin(yaw), 0, -cos(yaw)]`로 바뀌었다. Camera 위치는 `차량 위치 - 전방 벡터 × 후방 거리`, 주시점은 `차량 위치 + 전방 벡터 × 앞보기 거리`라는 관계를 유지한다.
- ego pose를 차량 로컬 원점으로 매 Frame 빼서 점군을 움직이는 방식은 ego 중심 센서 화면에 가깝다. 이번 분석 화면은 첫 LiDAR ego 기준 월드 안의 실제 궤적을 보여주므로 점군과 차량 좌표는 유지하고 Camera만 움직인다.
- 실제 첫 ego pose가 `35ms`에 있으므로 그 이전 `0~34ms`에는 차량을 숨기고 기본 Camera를 유지한다. 존재하지 않는 과거 pose를 미래에서 당겨 쓰지 않는 인과적 Frame 선택이다.
- 데이터 상태는 `로딩 중 / 실제 데이터 준비 / 실제 로딩 실패 후 mock fallback`의 세 가지다. `actualDataSource === null`만으로 mock을 표시하면 로딩 중 잠깐 가상 차량과 카메라가 나타나는 flash가 생기므로 실패가 확정된 경우에만 mock을 사용한다.
- 브라우저 seek 검사에서 `12.4초`와 `19.1초`의 실제 점군이 모두 화면에 남았고 차량 wireframe draw call도 유지됐다. 현재 pose와 Camera는 keyframe마다 즉시 이동하며 보간과 smoothing은 별도 개선 항목이다.

### 실제 전방 이미지와 센서별 시각 (2026-10-03, 사용자 이해 확인 대기)

- manifest의 이미지 상대 경로를 응답 URL 기준으로 해석하면 서버 로컬 경로를 브라우저에 노출하지 않고 HTTP 이미지 URL을 만들 수 있다. React는 `<img>`의 URL을 지정하고 브라우저가 파일 요청과 디코딩을 담당한다.
- 같은 재생 시각을 사용해도 센서 촬영 시각은 같지 않을 수 있다. 실제 12.4초 탐색에서 Camera는 12,050ms, LiDAR는 12,085ms였으며 각각 목표 시각 이전의 최신 Frame이었다.
- 이미지 로딩은 Frame 선택과 별개인 비동기 작업이다. 선택 URL 확인과 실제 이미지 디코딩 확인을 함께 수행했으며, 다운로드 실패·재시도 상태는 별도로 처리해야 한다.

### 오른손 좌표와 디코딩 완료 후 이미지 교체 (2026-10-03, 사용자 이해 확인 대기)

- 축 이름만 `오른쪽·위·앞`으로 정했다고 오른손 좌표가 되는 것은 아니다. `[-y, z, x]`의 determinant는 -1인 반사이고 `[-y, z, -x]`는 +1인 회전이다. 실제 전방을 -Z로 두면 위쪽 +Y·오른쪽 +X와 Three.js 추적 Camera의 화면 오른쪽을 함께 맞출 수 있다. 축 변환을 바꿀 때 점군만 아니라 ego 위치·yaw와 Camera 진행 벡터도 같은 계약으로 바꿔야 한다.
- v3의 로컬 전방 `[0, 0, -1]`을 Three.js Y축 yaw로 회전하면 `[-sin(yaw), 0, -cos(yaw)]`가 된다. 변환된 전방에서 역으로 yaw를 구하는 식은 `atan2(-forwardX, -forwardZ)`다. Python의 다섯 방향 검사와 Three.js의 네 방향 화면 투영으로 부호를 확인했다.
- `key={imageUrl}`은 URL이 바뀔 때 기존 img DOM을 교체한다. URL만 준비됐다고 사진 픽셀이 준비된 것은 아니므로 이전 사진을 제거하면 다운로드·디코딩 동안 검은 배경이 보일 수 있다. 고정된 img 두 개 중 숨긴 쪽을 먼저 `decode()`하고 활성 슬롯을 바꾸면 이미 디코딩된 사진을 교체할 수 있다.
- 목표 Frame과 표시 Frame은 비동기 준비 때문에 잠시 다르다. 이전 사진을 유지할 때 timestamp도 이전 사진의 값을 유지해야 동기화 패널이 아직 도착하지 않은 사진을 보여준다고 오해하게 하지 않는다. 뒤로 seek할 때 이전 사진은 목표보다 늦을 수도 있으므로 준비 중 문구와 실제 시간 차이를 함께 보여준다.
- effect cleanup의 `cancelled` 플래그는 네트워크 요청 전체를 반드시 취소하는 API가 아니라 폐기된 비동기 완료 결과가 state를 덮어쓰지 못하게 하는 장치다. 이 구현은 숨긴 img의 src 변경 시 브라우저의 기존 이미지 요청 취소도 이용한다. Chrome 지연·빠른 탐색·실패 재현에서 첫 표시 후 빈 active 이미지와 DOM 교체가 발생하지 않았다.
- 의미가 달라진 바이너리에 기존 schema version을 유지하면 다른 컴퓨터의 오래된 산출물이 정상처럼 읽혀 잘못 렌더링될 수 있다. 좌표 계약을 v3로 구분하고 v2 결과를 보존하면서 다시 생성했다.

### 비동기 로딩 오류와 수동 재시도 (2026-10-03, 사용자 이해 확인 대기)

- 사용자가 요청 번호의 값 변화가 effect 의존성 변화를 만들고 내부 요청을 다시 실행한다는 원리를 직접 설명했다. 오류 처리의 다른 세부 원리는 별도 이해 확인 대상으로 남긴다.
- 비동기 Promise의 실패는 error state로 옮겨야 화면에서 안내할 수 있다. 현재 LiDAR 요청에 catch를 연결해 누락 파일·잘린 바이너리를 실패 문구로 바꾸고 같은 시점 재시도와 다음 정상 Frame 복구를 Chrome에서 확인했다.
- 같은 URL·timestamp를 유지한 채 effect를 다시 실행하려면 의존성으로 요청 번호를 사용할 수 있다. retry가 번호를 증가시키면 기존 effect cleanup 후 새 요청이 실행된다. manifest는 AbortController, LiDAR·이미지는 폐기 플래그로 오래된 결과의 표시를 차단한다.
- 현재 Frame 로딩과 주변 prefetch는 실패가 화면에 미치는 영향이 다르다. Promise.allSettled로 주변 실패를 처리하면 현재 정상 Frame은 유지되며, 실패한 주변 Frame을 실제로 선택했을 때 현재 요청의 오류 안내를 표시한다.
- 실패한 Promise를 finally에서 진행 중 요청 Map에서 지우면 다음 재시도가 실패 Promise를 계속 재사용하지 않는다. 실제 LiDAR 404를 두 번 받은 뒤 같은 timestamp에서 파일을 다시 받아 복구되는 것을 확인했다.
- timestamp만 비교하면 소스 전환 중 같은 timestamp의 다른 데이터가 잠깐 표시될 수 있다. 캐시 표시 state에 source 참조도 저장해 같은 source·timestamp인 결과만 화면에 전달한다.
- 이미지 decode 실패만으로 HTTP 상태나 정확한 파일 오류를 알 수는 없다. 화면에는 파일·연결 확인 안내를 제공하고, 재시도에서도 이전 img와 timestamp를 유지한 뒤 디코딩 완료 후 교체한다. manifest parser 오류는 검증 이유를 상세 영역에 표시한다.

### 가상·실제 데이터 성능 비교 (2026-10-03, 로딩 지표 사용자 이해 확인)

- 같은 화면·탐색 순서·캐시 정책으로 가상과 실제 데이터를 측정해도 로더가 하는 일이 다르면 수치의 의미를 구분해야 한다. 가상은 메모리 원본 검색·배열 복사이고 실제는 HTTP·파일 읽기·바이너리 해석까지 포함한다.
- 현재 요청의 cache miss와 prefetch·cache hit를 구분해 로딩 시간을 비교했다. 가상·실제 각각 15개 miss의 중앙값은 0.3ms·13.9ms였고 직전 Frame으로 돌아왔을 때 각 3회 모두 hit·로더 생략을 확인했다.
- 비동기 Promise 시작부터 완료까지의 경과 시간은 메인 스레드가 멈춘 시간이 아니다. HTTP 대기가 포함되므로 그 수치를 Worker가 줄일 파싱 비용으로 간주할 수 없다.
- 사용자가 실제 13.9ms에는 API 응답 시간이 포함돼 순수 렌더링 시간으로 보기 어렵다고 설명해 측정 범위를 확인했다.
- benchmark는 FPS UI가 약 1초마다 갱신되므로 2.2초 준비 후 1초 간격으로 10회 읽고 각 모드를 3회 반복한다. 이 샘플링 간격은 센서 Frame 수집 주기와 별개이며 짧은 순간 정지를 직접 측정하지 않는다. 로딩 시간은 주기적으로 화면을 찍어서 계산하지 않고 각 로더 요청의 시작·완료 시각 차이를 읽는다.
- 포인트 수가 15~21개와 약 34,700개로 달라도 이번 환경의 표시 FPS는 모두 75였다. FPS는 rAF 실행 주기와 반올림에도 영향을 받으므로 같은 FPS를 같은 처리 비용이나 충분한 GPU 여유의 증거로 삼지 않는다.
- production·viewport·device scale·브라우저·실제 WebGL renderer와 실행 순서를 함께 기록했다. Headless Chrome에서도 이번 실행의 renderer는 GTX 1050 Ti Direct3D11이었으므로 소프트웨어 GPU라고 가정하지 않았다.
- 기준선의 자세한 조건·개별 값·다시 실행하는 방법은 [PERFORMANCE.md](./PERFORMANCE.md)에 기록했다. 측정한 결과를 일반 장치나 장시간 재생 성능으로 확대하지 않는다.

### 실제·가상·연결 중 Viewer 표시 (2026-10-03, 사용자 이해 확인 대기)

- 데이터 소스의 연결 상태와 특정 시점의 Frame 존재는 다른 정보다. 실제 manifest를 받았어도 0초에는 첫 LiDAR·ego Frame인 35ms가 아직 과거에 없으므로 빈 상태를 표시한다. Chrome에서 재생·탐색 후 정상 Frame으로 갱신되는 것을 확인했다.
- 실제 로그에 객체 인식·급제동 이벤트를 연결하지 않았다는 사실은 객체나 사건이 없었다는 뜻이 아니다. 실제 모드에는 현재 연결된 차량 pose를 표시하고 가상 급제동 정보·선택 안내·분석 범례는 가상 모드에만 둔다.
- `sourceState`와 표시 분기는 기존 소스·오류에서 파생한다. 표시용 state를 따로 복제하면 연결 상태와 문구가 어긋날 수 있다. 서버 페이지의 고정 헤더에는 중립 문구를 쓰고 브라우저 요청 결과는 Client Viewer가 표시한다.
- `EgoPosePanel`은 manifest의 위치를 그대로 표시하고 yaw 라디안을 `yawRadians × 180 / Math.PI`로 도 단위로 바꾼다. 실제 manifest의 선택 Frame과 표시 위치·방향이 일치함을 브라우저에서 확인했다.
- 연결 중에는 아직 모르는 재생 길이·Frame 수를 확인 중으로 표시하고 재생 입력을 차단한다. 가상 모드는 인식 객체 없음과 선택 대기 안내를 구분하며, 실제 모드·모바일 표시와 가상 Raycaster 선택을 함께 검증했다.

### 반복 loading 안내와 표시 컴포넌트 분리 (2026-10-04, 사용자 이해 확인 대기)

- 이미지 버퍼가 이전 사진을 유지해도 loading 문구를 매번 이미지 위에 올리면 다른 시각적 변화가 생긴다. 첫 이미지가 없는 로딩과 이미 사진을 표시하면서 다음 사진을 준비하는 로딩을 구분하고, 후자의 짧은 준비에는 안내를 표시하지 않는다.
- 표시 사진이 loading으로 500ms 유지될 때만 헤더 안내를 제공했다. timer의 의존성을 목표 Frame이 아니라 표시 Frame과 status로 두면, 아직 같은 사진을 표시하는 동안 목표가 바뀌어도 지연 타이머를 재시작하지 않는다. 목표를 바꿔가며 JPEG 요청을 보류한 브라우저 검사에서 이를 확인했다.
- 지연 state는 해당 표시 Frame의 참조만 기록한다. 현재 Frame과 동일하고 status가 loading인 경우만 문구를 표시하며, effect cleanup은 timeout을 취소한다. 완료·취소 뒤 오래된 안내가 다시 나타나지 않는 것과 250ms 지연 교체·재생에서 안내가 없는 것을 확인했다.
- 지연 문구 공간을 미리 확보하면 문구 등장 시에도 헤더 높이·이미지 시작 위치·timestamp 위치를 유지할 수 있다. 지연 전후 DOM 위치를 비교해 같은 값임을 확인했다.
- 길어진 조합 컴포넌트에서 제목·요약과 3D 표시 마크업을 두 파일로 옮겼다. `ViewerCanvas`에는 소스·재생 시계·센서 선택·Hook 연결 흐름을 남기고, 표시 컴포넌트에는 필요한 props와 children을 전달한다. 줄 수는 365에서 242로 줄었지만 목적은 기능별 탐색과 책임 구분이다.
- `ViewerSceneStage` 안의 children은 부모가 전달한 `ViewerMetrics` JSX다. 이렇게 통계의 props 연결은 조합 지점에서 확인하고 Canvas·범례의 마크업은 해당 표시 파일에서 찾을 수 있다. 분리한 컴포넌트는 기존 Canvas ref를 연결하며 Three.js 리소스를 생성하지 않는다.
- 화면 검사 6개·오류 복구 10개와 지연·빠른 seek·재생 검사를 통과했다. 첫 사진 표시 이후 rAF 샘플 541회에서 빈 활성 이미지와 img DOM 교체가 없었다.

### 실행 문서와 데이터 준비 경계 (2026-10-04, 사용자 이해 확인 대기)

- 실제 데이터 설정이 없는 첫 실행에서도 가상 데모를 사용할 수 있다. Route Handler는 미설정 manifest에 503을 반환하고 Viewer는 오류 안내와 가상 fallback을 보여준다. 개인 환경 파일 대신 테스트 프로세스의 설정을 비워 홈 이동·보행자 선택·재생을 브라우저에서 확인했다.
- 원본 데이터 루트, 변환 출력 루트와 브라우저에 제공할 scene 루트는 서로 다르다. `--dataroot`는 `v1.0-mini`를 포함한 원본 디렉터리이고, `--output-root` 아래에 scene 디렉터리가 생성된다. `DRIVESCOPE_DATA_ROOT`는 그 scene의 manifest가 들어 있는 디렉터리를 가리킨다.
- 원본을 새로 변환할 때 Python이 필요하지만 이미 v3 scene 전체를 복사했다면 Viewer 실행에는 Python이 필요 없다. Python CLI는 오프라인 전처리이고 TypeScript 로더는 HTTP 제공된 파일을 요청한다.
- 경로 없이 `validate:manifest`를 실행하면 작은 fixture와 검증 규칙을 검사한다. 실제 manifest 경로를 넘겨야 해당 카메라 파일 존재와 LiDAR 바이너리 크기도 확인한다. 두 명령을 실행해 fixture 각 2개와 실제 각 39개의 Frame 계약·자산을 확인했다.
- 가상 급제동 시각은 12.4초지만 1초 주기의 Camera는 해당 시각에서 12초 사진을 유지하고 13초에서 다음 사진을 표시한다. 이는 최신 과거 Frame 선택의 결과다. README 예시를 브라우저에서 그대로 탐색해 확인했다.
- 같은 프로젝트의 dev 서버를 포트만 바꿔 동시에 실행하려 하면 현재 Next.js가 기존 dev 서버를 안내하고 종료한다. 사용자 서버를 유지하면서 첫 실행 상태는 별도 production 서버로 검사했다.
- README의 내부 파일 링크 21개와 코드 블록 짝, 설치·타입·build·Python 테스트·가상/실제 재현을 검증했다. 문서의 검증 환경은 Windows이며 다른 OS나 새 원본 변환을 이번 단계에서 검증했다고 확대하지 않는다.

### 최종 데이터 흐름과 리소스 소유권 (2026-10-04, 사용자 이해 확인 대기)

- 현재 코드에서 오프라인 전처리, 서버 파일 제공, 브라우저 데이터 로딩과 화면 표시가 각각 다른 책임임을 확인했다. Python은 좌표·시간을 한 번 변환하고 브라우저는 manifest와 선택 자산을 HTTP로 요청한다.
- CPU 캐시에는 Frame별 Float32Array가 있고 Three.js에는 별도의 표시 배열·BufferAttribute가 있다. 선택 Frame을 표시 배열에 복사한 뒤 needsUpdate로 GPU 전송을 요청하며, 캐시 hit도 현재 표시가 바뀌면 이 복사 경로를 거친다.
- 캐시 최대 5개는 완료된 항목 수다. 진행 중 Promise Map과 GPU Buffer·가상 원본 배열은 별도로 존재하므로 이 수치를 전체 메모리나 동시 요청 제한으로 해석하지 않는다.
- 같은 런타임에서는 포인트 Buffer를 재사용하지만 초기화 effect는 빈 의존성 배열이 아니다. manifest의 최대 포인트 용량이 달라지면 cleanup 뒤 새 런타임을 만들고, 단순 재생 시간·FPS state 갱신은 재생성하지 않는다.
- 재생 시각·센서 기록 시각·브라우저 경과 시간은 용도가 다르다. 100ms UI 갱신과 rAF 렌더링을 분리하며, 완료된 Frame 참조를 state에 보관하는 것과 매 rAF마다 좌표 배열을 state에 복사하는 것을 구분한다.
- 카메라 두 슬롯은 선택한 URL을 준비해 표시하는 구조다. 항상 시간상 다음 사진을 선로딩하는 것은 아니며, 실제 표시 사진의 timestamp를 유지해야 준비 중 동기화 정보를 정확히 보여준다.
- manifest의 abort와 LiDAR·이미지의 완료 결과 차단은 다른 동작이다. 현재 LiDAR fetch에는 AbortSignal이 없어 오래된 HTTP 요청이 완료될 수 있지만 현재 표시 state를 덮어쓰지 못하게 한다.
- scene.clear는 참조 관계를 끊고 Geometry·Material dispose는 GPU 해제를 요청한다. rAF·리스너가 남긴 closure 참조를 먼저 끊어야 런타임 JS 객체도 GC 대상이 될 수 있다.

### Vercel 앱 배포와 데이터 제공 경계 (2026-10-04, 사용자 이해 확인 대기)

- 사용자가 Vercel에 이미 웹앱을 배포했다고 확인했다. 저장소의 현재 로더는 로컬 API를 요청하고 API는 서버 디스크를 읽으므로 앱 배포와 실제 데이터 공개 연결은 별도 작업이다.
- 공개 환경변수는 Next.js build에서 브라우저 코드에 들어간다. manifest URL 설정을 바꾸면 해당 값으로 새 build가 필요하다. 이 경계는 설치된 가이드와 공식 문서를 대조했다.
- packageManager의 pnpm 11.24.0 지정, lockfile 9.0과 Vercel의 자동 버전 선택을 구분한다. 실제 사용 버전은 로그로 확인하며 Vercel은 Corepack을 켜 packageManager 기준으로 선택하는 절차를 제공한다.
- CORS는 데이터를 제공하는 origin의 응답 정책이다. 원격 파일 URL이 열리는 것과 브라우저 fetch로 JSON·bin을 읽는 것은 다른 확인 항목이다. 실제 원격 파일 응답은 아직 검사하지 않았다.
- 연결 오류에 따른 fallback과 사용자 데모 선택은 다른 상태다. 현재 코드에서 가상 인식·경로·이벤트는 actualDataError가 있을 때만 표시되므로 실제 연결 성공 후에는 가상 데모의 선택 입구가 필요하다.
- 로컬 commit과 원격 push·Vercel deployment는 별도 결과다. 시작 시 원격보다 9개 앞선 상태와 로컬 build 성공을 확인했으나 현재 실사이트가 같은 commit을 실행하는지는 미확인이다.

### 공개 사이트 확인과 manifest URL 설정 (2026-10-04, 사용자 이해 확인 대기)

- 실제 Vercel 주소에서 홈·Viewer의 HTTP 200과 manifest API의 미설정 503을 확인했다. 웹 페이지를 제공하는 상태와 센서 파일을 제공하는 상태는 따로 검증해야 한다. 이번 확인은 HTTP 응답이며 브라우저 WebGL·센서 재생 검증으로 확대하지 않는다.
- 로더의 시작 주소에 NEXT_PUBLIC_DRIVESCOPE_MANIFEST_URL의 trim 값과 기존 API fallback을 적용했다. 같은 상수를 가져오는 Hook과 manifest 응답 URL을 기준으로 만드는 자산 경로를 그대로 연결한다. build·타입·fixture manifest 검증이 통과했다.
- Blob 저장소 생성, 파일 업로드, 공개 manifest URL 확보와 앱 환경변수 설정은 각각 다른 결과다. 저장소가 생겼다고 현재 로컬 폴더가 자동 업로드되는 것은 아니다. 현재 공식 생성 안내와 사용자 화면을 대조했다.
- 새 공개 URL을 브라우저 코드에서 사용하려면 해당 설정으로 새 build가 필요하다. 현재 원격 파일·CORS는 아직 확인하지 않았으며 실제 공개 파일을 준비한 뒤 검증한다.

### Public Blob 업로드와 브라우저 읽기 (2026-10-04, 사용자 이해 확인 대기)

- `.mjs` 업로드 도구는 Node.js에서 실행한다. scene의 파일을 로컬 검사한 뒤 SDK로 Blob에 복사하며 브라우저 재생 중에는 실행하지 않는다. 실제로 파일 79개·약 22MB의 업로드를 완료했다.
- 업로드용 BLOB_READ_WRITE_TOKEN과 Viewer가 읽는 공개 manifest URL은 다른 값이다. Node 업로드는 토큰으로 인증했고 이후 원격 파일 GET·배포 origin의 Chrome fetch에는 토큰을 전달하지 않았다.
- manifest의 상대 경로를 그대로 사용하려면 scene prefix 아래 자산 경로를 유지해야 한다. addRandomSuffix를 false로 설정해 파일 이름을 보존했고 manifest 응답 URL로 계산한 모든 자산 URL을 확인했다.
- 업로드 전에 파일 누락·bin 크기 오류를 검출한다. 모든 참조 자산을 먼저 준비하고 센서 파일 뒤에 manifest를 올렸다. 같은 prefix의 기존 파일은 업로드 전에 중단하며 중간 실패를 원자적 rollback으로 처리하지 않는다.
- 파일이 HTTP 200이어도 내용이 같다는 보장은 없으므로 모든 공개 응답을 로컬 원본과 SHA-256으로 비교했다. CORS `*` 헤더 확인 뒤 실제 배포 origin의 Chrome에서 manifest·bin fetch와 JPEG decode도 성공했다.
- 공개 파일 준비와 앱 환경 설정·새 deployment의 Viewer 재생은 별도의 검증 결과다. 이번에는 파일 경계를 확인했고 배포 Viewer의 실제 재생 검증은 남겼다.

### 공개 설정과 실제 배포 재생 (2026-10-04, 사용자 이해 확인 대기)

- NEXT_PUBLIC_는 브라우저에 공개할 환경변수 prefix다. 사용자의 등록 화면에서 Secret 선택은 이 prefix와 충돌했고 공개 manifest URL을 Config로 바꿔 등록하도록 안내했다. 사용자 설정 완료 뒤 배포 Viewer가 해당 공개 주소를 요청하는 것을 확인했다.
- Vercel은 웹앱을 제공하고 Blob은 센서 파일을 제공한다. 배포의 기존 로컬 API가 DRIVESCOPE_DATA_ROOT 미설정 503이어도 공개 Viewer는 그 API를 요청하지 않고 Blob에서 manifest·JPEG·bin을 직접 읽었다. 이번 검증기는 로컬 데이터 루트·업로드 토큰 없이 실행됐다.
- manifest의 수집 시각과 UI 재생 시각이 다르다는 기존 규칙을 공개 데이터에서도 확인했다. 12.4초에는 Camera 12,050ms·LiDAR/ego 12,085ms를 선택했고 차량 위치·yaw와 34,752포인트가 manifest와 일치했다.
- 기존 사진·표시 timestamp 유지는 원격 요청에서도 동작했다. JPEG를 650ms 보류하고 오래된 요청 뒤 다른 시점으로 이동해 준비 중 유지·완료 후 교체·오래된 완료 차단을 확인했다. rAF 표본 352개에서 빈 활성 이미지·DOM 교체는 0이었다.
- 배포 서버를 수정하지 않고 검증 브라우저의 요청만 실패시켜 JPEG·LiDAR 재시도와 manifest fallback·재연결을 검사했다. 원격 정상 동작과 의도적으로 주입한 오류를 구분한다.
- 실제 Chrome 페이지의 재생·센서 표시·모바일 에뮬레이션·WebGL을 확인하는 것과 HTTP 200만 확인하는 것은 검증 범위가 다르다. 이번 실행에서는 화면도 확인했지만 Preview·실제 모바일 기기·장시간 성능까지 검증한 것으로 기록하지 않는다.

### 데모 선택과 세션 초기화 (2026-10-04, 사용자 이해 확인 대기)

- 선택 `mode`와 표시 결과 `sourceState`는 다르다. 실제를 골라도 manifest 실패 시 가상 fallback을 표시할 수 있으므로 선택은 실제로 유지하고 오류·retry를 제공한다. 수동 가상 선택에서는 요청·연결 오류 없이 가상 데이터를 사용한다.
- `ViewerSession key={mode}`의 key가 바뀌면 React는 이전 세션을 해제하고 새로 만든다. 각 Hook의 초기 state가 다시 적용돼 재생 0초·정지, 선택 null, 새 센서 캐시·사진 슬롯이 함께 시작된다. 같은 key에서 재생 시각만 바꾸면 세션을 유지한다.
- Hook을 조건문 안에서 호출하지 않는다. `useDriveScopeDataSource(mode === "actual")`는 항상 호출하고 effect 내부의 `if (!enabled) return`으로 HTTP 요청을 생략한다. 가상 전환 후 새 manifest 요청이 없는 것을 브라우저에서 확인했다.
- 세션 교체는 기존 Three.js cleanup을 실행한다. 실제→가상에서 이전 WebGL draw 중지와 Buffer·Program 삭제를 관찰했고 반복 전환에도 Canvas는 1개였다. 재생 Frame마다 Scene을 새로 만드는 동작과는 호출 시점이 다르다.
- 보류된 manifest·JPEG 뒤 가상으로 전환해 오래된 완료의 표시 차단을 확인했다. manifest는 AbortController를 사용하고 이미지·LiDAR는 완료 결과 반영을 차단하므로 모든 자산 요청이 취소된다고 해석하지 않는다.
- 선택 radio를 세션 밖에 두면 키보드 focus를 유지하면서 센서 세션만 교체할 수 있다. 방향키 전환과 320/390px 표시를 실제 Chrome에서 확인했다.

### 선택 UI의 로컬 검증과 공개 검증 (2026-10-04, 사용자 이해 확인 대기)

- 원격 main의 push와 실제 공개 UI 실행은 따로 확인한다. 원격 commit이 `0dae393`인 것을 확인한 뒤 공개 Chrome에서 selector·전환·retry까지 직접 검사했다. 계정 deployment commit 표시·빌드 로그는 이번에 조회하지 않았다.
- 공개 검사에서는 로컬 환경 파일·업로드 토큰·센서 폴더가 필요 없었다. Blob manifest·JPEG·bin을 읽었고 로컬 API 요청은 0개였다. 가상 직접 선택은 공개 환경에서도 실제 manifest 요청을 생략했다.
- 개발 시 cleanup만 보고 추측하지 않고 공개 브라우저에서도 전환 뒤 이전 draw 중지·GPU Buffer·Program 삭제와 늦은 완료의 표시 차단을 관찰했다. 이 표본을 모든 HTTP 취소·장시간 메모리 회수·실제 모바일 기기 검증으로 확대하지 않는다.

### 모드 state·key와 영상 설명 준비 (2026-10-04)

- 사용자가 “상태의존에따라서 초기화를 진행하기때문”이라고 상태 변경과 초기화 관계를 설명했다. 이 구현은 mode가 key를 바꿔 이전 ViewerSession을 해제하고 새로 만든다는 점을 보충 설명했다. 일반 state 변경의 재렌더링과 effect 의존성 변경은 key에 의한 컴포넌트 교체와 구분한다. 사용자가 key 생명주기·enabled guard까지 직접 재설명한 것으로 기록하지 않는다.
- 영상의 60초 편집 시간과 Viewer의 0~15초·0~19.185초 로그 시간은 다른 시간축이다. 촬영 대본은 영상 구간마다 어떤 로그 시각과 조작을 보여줄지 정했다. 실제 낭독·녹화 길이는 아직 측정하지 않았다.
- 공개 리허설에서 가상 12.0초의 빨간 충돌 선과 12.4초 새 계획에서의 제거를 확인했다. 그 시점에도 Camera·LiDAR·Object Detection은 12.0초·-400ms를 표시했다. 센서의 최신 과거 Frame 선택과 이벤트·계획 갱신은 서로 다른 주기를 사용할 수 있다.
- 실제 1초부터 점군을 보여주고, 가상 11초에 객체를 클릭하고, 선택 패널 크기 변경 후 촬영 스크롤을 맞추는 순서를 검증했다. native 방향키는 타임라인을 100ms씩 바꾸고 12.5→12.4초 탐색은 캐시 재사용 표시를 만들었다.
- 내레이션은 공개 실행으로 확인한 기능과 코드의 역할을 설명한다. 로딩 ms를 순수 렌더 시간으로 부르거나 로컬 기준선 수치를 공개 서비스 보장으로 설명하지 않는다. 실제 인식·Planning·급제동은 미연결이므로 가상 분석과 구분한다.

### 자막 영상 촬영·편집에서 확인한 내용 (2026-10-04)

- Chrome CDP의 연속 화면 캡처는 공개 Viewer의 렌더 결과를 JPEG로 전달한다. 받은 화면을 일정 간격으로 FFmpeg 입력에 보내면 동영상이 된다. 개인 데스크톱을 촬영할 필요가 없다.
- 영상의 60초와 Viewer의 로그 시각은 다른 시간축이다. 완성본은 실제 재생·임의 탐색·가상 장면 비교를 편집해 연결했다. 촬영 15fps와 출력 30fps는 앱의 rAF FPS 지표와도 별개이며, 프레임 반복으로 출력 fps를 높여도 새 움직임이 생기지 않는다.
- 마지막 페이지로 이동할 때 연속 캡처의 이전 JPEG가 남을 수 있었다. 이동 완료·새 DOM·폰트 준비를 기다린 뒤 고정 캡처해 링크 화면이 실제 영상에 포함됨을 확인했다.
- 자막·화면 확대는 영상 편집 단계에서 적용했다. 12.0초 빨간 충돌 예상 구간과 12.4초의 제거, 센서 12.0초·-400ms와 캐시 재사용 정보를 읽을 수 있게 했다. 앱의 분석 결과를 바꾸지 않았다.
- MP4 metadata만 확인하지 않고 전체 프레임 디코딩·브라우저 시작 재생·중간 탐색·종료를 검사했다. 60.000초·H.264·1920×1080·1,800프레임과 video error 0개를 확인했다. `public/demo` 파일은 로컬에서 `/demo` 경로로 제공되며 공개 사이트 반영에는 push와 build가 필요하다.
- nuScenes는 약 20초 scene 단위다. 다른 scene 선택은 볼 수 있는 상황을 늘리고, 여러 카메라는 같은 시각의 방향을 늘린다. 추가 scene·채널 기능은 구현하지 않았으며 사용자가 해당 설계까지 직접 설명한 것으로 기록하지 않는다.

### 포트폴리오 홈과 근거를 보여주는 방식 (2026-10-04, 사용자 이해 확인 대기)

- 구조·측정·영상 설명은 Server Component로 조합할 수 있다. 홈 전체에 `"use client"`를 붙이지 않고 작은 Frame 선택 예시에만 state·입력 처리 경계를 뒀다. Viewer의 기존 순수 함수를 가져와 같은 선택 규칙을 쓰며 센서 로더·Three.js는 가져오지 않는다.
- 실제 Chrome에서 초기 홈의 Canvas·센서 파일·MP4 요청이 없음을 확인했다. Viewer 링크의 prefetch를 생략하고 네이티브 `<video controls playsInline preload="none">`를 사용했다. 포스터 표시와 영상 다운로드는 별도이며 재생·seek는 브라우저가 처리한다.
- 코드 펼치기는 HTML details/summary로 Enter 조작이 가능했다. 입력 range의 방향키 여섯 번이 12.4→13.0초를 만들고 최신 과거 Frame·차이·설명 문장이 함께 바뀌었다. 이런 작은 조작 예시는 서버 설명 페이지에도 필요한 부분만 Client Component로 추가할 수 있다.
- 로컬 기준선 표에는 데이터 크기·표본 수·측정 환경·시간 구간을 함께 표시했다. cache miss 13.9ms는 Promise 완료까지의 시간이며 가상/실제 비교를 최적화 전후 향상률로 바꿀 수 없다. 동작 검증·GPU Buffer 재사용 구조·성능 개선량 측정은 서로 다른 근거다.
- 소개 페이지는 측정 기록과 원본 코드 링크로 구현 사실을 확인하게 한다. 아직 하지 않은 Worker·P95·장시간 메모리 측정은 계획으로 표현하고 실제 센서와 가상 분석의 범위를 구분한다. 브라우저 8개 검사 묶음·4개 반응형 너비와 영상 재생/탐색을 확인했으며 사용자가 이 원리를 직접 재설명한 것으로 기록하지 않는다.

### 밝은 홈과 영상 자막의 가독성 (2026-10-04, 사용자 이해 확인 대기)

- 홈의 색상은 CSS 변수로 함께 조정하고 반복되는 카드를 세로 설명으로 바꿨다. `html:has(.home)` 조건으로 홈에서만 루트의 light 설정을 적용하며, Viewer 왕복 검사에서 기존 dark 설정을 확인했다. 모바일 media 규칙은 해당 속성을 덮어쓰고 명시하지 않은 기존 속성은 유지한다. 사용자가 이 원리를 직접 재설명한 것으로 기록하지 않는다.
- SRT는 자막 내용·시각을, ASS는 글꼴·크기·굵기·위치를 표현한다. 이번 ASS의 `Fontsize: 52`, `Bold: -1`, `MarginV: 140`으로 큰 굵은 자막과 하단 거리를 만들었다. MP4에 들어간 자막은 CSS로 바뀌지 않아 자막 없는 촬영 원본에서 다시 출력했다.
- 글자를 위로 올리면 촬영된 앱의 타임라인을 덮을 수 있다. 영상 기본 화면을 1440×810으로 줄여 1080px 캔버스 아래 270px을 확보하고 센서 확대 화면도 그 영역을 피했다. SRT 13개의 내용·시각과 실제·가상 분석 범위는 유지했다.
- 모바일에서는 영상 자막이 함께 축소되지만 네이티브 재생 버튼은 같은 비율로 축소되지 않는다. `aspect-ratio: 5 / 4`, `min-height: 260px`, `object-fit: contain`으로 영상 주변에 여백을 확보했다. Chrome viewport 검사와 실제 모바일 기기의 동작은 구분한다.
- Next Image에 쿼리 포함 문자열 경로를 넣은 첫 시도는 설치된 버전의 localPatterns 제한으로 build가 실패했다. 포스터를 정적 import로 바꿔 해시가 포함된 URL을 사용했고 build·브라우저 요청으로 확인했다. 네이티브 MP4·포스터에는 별도로 `?v=2`를 사용해 이전 미디어 캐시와 구분한다.
- 수정 MP4의 모든 프레임 디코딩과 Chrome 재생·탐색·끝까지 재생을 확인했다. 홈 검사에서는 초기 센서·MP4 요청 없음과 작은 입력 예시·Viewer 이동을 다시 확인했다. 기존 13.9ms·FPS를 새로운 성능 향상 측정값으로 바꾸지 않았다.

### 실제 LiDAR 로딩 구간과 요청 주체 (2026-10-04, 사용자 이해 확인 대기)

- 사용자가 로딩 시간 세분화를 첫 후속 단계로 승인했다. `await fetch()` 완료는 Response를 얻는 시점이고 본문 전체 완료와 다르므로, `arrayBuffer()` 완료와 크기 검사·좌표 배열 준비 완료에도 시각을 기록했다. 각 구간은 `performance.now()`의 차이다. 사용자가 이 구간을 직접 재설명한 것으로 기록하지 않는다.
- 서버 처리·네트워크·브라우저 대기가 섞인 헤더 구간과 남은 다운로드·ArrayBuffer 준비를 포함한 본문 구간을 나눴다. 브라우저 계측만으로 서버 디스크 읽기나 GPU 시간을 독립 측정했다고 주장하지 않는다. 전체 시간에는 로더 앞뒤와 캐시 저장·Promise 처리가 있어 세 구간 합계와 정확히 같을 필요가 없다.
- 실제 로더는 `{ frame, timings }`를 반환하고 캐시는 센서 `frame`만 보관한다. 가상 로더는 HTTP 작업이 없어 세부 시간을 `null`로 반환한다. little-endian 좌표 해석은 바이너리를 참조하는 Float32Array view이며 매 좌표 변환·복사를 수행하지 않는다. `0.00ms` 표시를 비용이 전혀 없다는 뜻으로 해석하지 않는다.
- 요청을 실제로 시작한 시점에 `current` 또는 `prefetch`를 기록한다. Chrome에서 주변 요청을 멈춘 뒤 해당 시점으로 seek해 HTTP가 한 번만 발생하고 현재 표시의 측정도 `prefetch`로 남는 것을 확인했다. 그 시간은 사용자가 기다리기 시작한 시각이 아니라 최초 요청 시작부터다.
- 현재 목표의 성공 측정 하나와 마지막 완료 주변 묶음 최대 두 개만 표시한다. cache hit는 옛 측정값을 지우고 실패는 성공값을 만들지 않는다. 재시도·늦은 완료·모드 전환과 320/390px 표시를 검증했다. prefetch 완료가 현재 측정값을 바꾸지 않는 것도 확인했다.
- 로더 검증은 가짜 clock·fetch로 헤더 40ms와 본문 70ms를 따로 주어 구간을 확인하고 미존재 Frame·HTTP 실패·잘린 바이너리를 검사했다. 실제 성능 표본과 이 합성 검증값은 구분한다. 기존 13.9ms 기준선을 새 계측 결과나 최적화 향상률로 바꾸지 않는다.

### Frame 표시의 높이와 로딩 공백 (2026-10-04, 사용자 이해 확인 대기)

- 시간 오차에 따라 줄바꿈되거나 Frame 없음에서 설명 줄이 사라지면 재생 중에도 행 높이가 바뀔 수 있다. 숫자 폭을 맞추는 `tabular-nums`만으로 줄바꿈·빈 상태 공간까지 고정되지는 않는다. 두 줄 최소 높이·nowrap·오차 flex 크기를 함께 적용하고 실제·가상·여섯 화면 너비에서 확인했다.
- GPU Buffer를 재사용해도 React가 목표 변경 직후 `null`을 전달하면 Three.js의 `drawRange=0` 때문에 점군이 잠깐 사라질 수 있다. 캐시 hit에서도 effect 전의 빈 반환이 원인이 됐다. 같은 소스의 표시 Frame을 준비 중 유지하자 비교 재생 표본의 빈 POINTS 렌더가 변경 전 19/631에서 production 변경 후 0/629로 관찰됐다. 성능 향상률이나 모든 장치의 보장으로 해석하지 않는다.
- 로딩 목표와 실제 표시 Frame은 다르다. 이전 점군을 유지할 때 상태·계측은 목표 요청에 연결하고 포인트 수·동기화 시각은 표시 점군에 연결한다. 첫 Frame 이전·소스 변경·실패는 비우며, 늦은 완료 차단과 재시도를 따로 검증했다. 사용자 이해 확인을 완료한 것으로 기록하지 않는다.
- 카메라 두 슬롯은 한 장을 표시하면서 다른 장을 숨긴 상태로 decode하는 구조다. 검사 표본에서 슬롯은 시각이 증가하는 사진으로 교대했고 빈 활성 사진·시간 역행·활성 src 변경·DOM 교체는 0이었다. 준비 중 이전 사진을 유지하는 동작과 과거 사진이 다시 나타나는 역행은 구별해야 한다. 현재 Camera 39장의 약 0.5초 간격과 3D 시점의 즉시 이동은 다른 원인이며 이번에 보간을 구현하지 않았다.

### 실제 재생 중 3D Camera 추종 (2026-10-05, 사용자 이해 확인 대기)

- 현재 실제 ego pose는 39개·400~600ms 간격이며 인접 위치 변화는 최대 약 4.8m다. 기존 effect는 선택된 pose의 Camera 위치를 한 번에 바꿨다. 목표 위치·주시점은 effect에서 정하고, 실제 Camera 이동은 rAF에서 조금씩 갱신하도록 나눴다.
- `1 - exp(-deltaSeconds / 0.12)` 비율은 프레임 수 대신 경과 시간을 기준으로 이동한다. 실제 Three.js Camera와 TS 함수로 60Hz·75Hz·불규칙 간격의 1초 뒤 위치·주시점·방향 일치, 목표 수렴·역행 없음과 시간 0/음수를 확인했다. 0.12초는 표시용 추종 시간 상수이고 데이터의 시간 간격이나 정확한 도달 시간이 아니다.
- 재생 중 매 프레임 쓰는 위치·목표·주시점은 Three.js 런타임 Vector3다. React state에 보간 좌표를 넣지 않는다. 최초 표시·정지·seek는 지연 없이 기록된 pose로 맞추고, 가상 모드는 기존 고정 시점을 유지한다. cleanup에서 추종 참조와 rAF를 정리한다.
- 실제 production의 같은 약 8.5초 구간에서 시점 이동 표본은 변경 전 17/634, 변경 후 630/634였다. 한 렌더 간 최대 이동은 4.82m에서 0.51m로 관찰됐다. 셰이더 프로그램별 modelViewMatrix 캐시를 구분해 원점에 놓인 Points의 행렬에서 시점을 읽었다. FPS 향상이나 모든 GPU의 움직임 보장으로 해석하지 않는다.
- 표시용 Camera만 추종하므로 ego pose·차량 박스·센서 timestamp와 JPEG의 keyframe 간격은 바뀌지 않는다. 화면이 부드러워진 것과 센서의 시간 해상도가 높아진 것은 다른 결과다. 사용자 이해 확인을 완료한 것으로 기록하지 않는다.

### 평균·P95·메인 스레드 관찰 (2026-10-05, 사용자 이해 확인 대기)

- 비동기 로딩의 경과 시간과 메인 스레드가 작업을 실행한 시간은 다르다. 같은 seek·재생 구간에서 로더의 요청별 시간과 Long Tasks·타이머 지연·rAF 간격을 함께 관찰한다.
- nearest-rank P95는 정렬된 N개 중 `ceil(0.95 × N)`번째 표본이다. 표본 15개에서는 최대값이며, 빈 표본의 평균·P95는 0ms 대신 `null`로 기록한다.
- Long Tasks는 50ms 이상 UI 스레드 작업을 관찰한다. 0개가 나와도 더 짧은 작업이나 지연이 없다고 뜻하지 않는다. 의도적인 타이머 작업을 양성 대조로 사용하고 실제 데이터 통계에서는 제외한다. 사용자 이해 확인은 남아 있다.

### transferable Worker (2026-10-05, 사용자 이해 확인 대기)

- 전처리된 Float32 xyz는 little-endian에서 view만 만들므로 원본 포인트 변환이나 JSON 파싱처럼 무거운 작업이 아니다. 같은 함수를 메인 스레드와 Worker에서 실행하도록 만들고 효과는 다음 비교로 판단한다.
- transferable buffer는 복사 전달과 달리 소유권이 이동한다. Node의 실제 Worker 본문 검사에서 보내는 쪽의 입력/출력 buffer가 각각 byteLength 0이 됐고, production Chrome에서 돌아온 18개 전체 byte가 원본과 같았다.
- 한 세션의 동시 current/prefetch는 ID로 응답을 구분하고, 모드 전환은 Worker·HTTP·pending Promise·timeout을 정리한다. 오류/timeout 이후 재생성과 종료된 Worker의 늦은 오류 차단을 검사했다. Worker 내부 계산 시간과 메시지 왕복 경과 시간을 구분한다. 사용자 이해 확인은 남아 있다.

### Worker 비교와 기본 경로 판단 (2026-10-05, 사용자 이해 확인 대기)

- 같은 production build·실제 데이터·캐시·뷰포트에서 main/Worker를 교대 측정했다. 처음 시작한 요청과 이후 요청을 나누자 Worker 최초 준비 16.10~28.90ms와 warm 왕복 평균 0.57ms를 구분할 수 있었다. main warm view 준비는 평균 약 0.01ms다.
- 두 경로의 FPS는 75, seek/재생 Long Tasks는 0개로 Worker의 FPS 향상·장시간 작업 감소를 확인하지 못했다. HTTP 구간의 회차별 차이를 좌표 파싱 개선율로 해석하지 않는다.
- 현재 조건에서는 기본 main을 유지하고 Worker를 학습/재현 opt-in으로 남긴다. 압축 해제·원본 변환 등 실제 CPU 부하가 추가되면 판단이 달라질 수 있어 다시 측정해야 한다. 사용자 이해 확인은 남아 있다.

### Frame 선택 비용·cursor·이진 탐색 (2026-10-05, 사용자 이해 확인 대기)

- 실제 Camera·LiDAR·ego 목록은 각각 39개다. Node CPU 검사에서 기존 선택 평균은 약 0.12µs여서 현재 scene의 큰 FPS 병목이라는 근거는 없다. 실제 timestamp 목록·같은 시각/checksum을 사용해 전후를 비교했다. 묶음 평균과 개별 지연의 P95를 구분한다.
- 정렬 불변 목록의 snapshot은 소스별 한 번 만든다. 순차 재생은 cursor로 전진하고 새 seek/역행은 O(log n) 이진 탐색한다. 같은 시각은 같은 Frame을 반환하며 중복 timestamp의 첫 항목·첫 Frame 이전 null 규칙도 유지했다. 소스 변경은 새 selector로 초기화한다.
- 3910개 시각에서 선형 기준과 결과 참조가 같았다. 합성 100,000개와 중복 목록에서도 이진 탐색 읽기 상한을 확인했다. 최종 production의 실제/가상/홈/Worker·지연·실패·retry·모드 전환을 검사했다. Frame 탐색을 바꾼 것과 이전 3D 시점 추종·점군 유지로 표시를 안정화한 것은 다른 작업이다. 사용자 이해 확인은 남아 있다.

## 다음 단계에서 배울 내용

Phase 7의 센서 연결·성능 기준선·표시·README·아키텍처를 정리하고 공개 설정·Blob 업로드·배포 Viewer 실제 재생과 복구를 검증했다. 이어 두 데모 선택·세션 초기화와 1분 자막 영상, 데이터 처리·성능 측정을 강조하는 포트폴리오 홈을 완성했다. 소개 페이지에서 Server/Client 경계·Frame 시각·CPU 캐시·GPU Buffer·사진 교체·측정 범위를 확인한 뒤 후속 단계 하나를 정한다. 새 홈의 공개 반영 확인과 아래 이전 학습 항목의 사용자 이해 확인도 남아 있다.

- Canvas DOM 좌표를 NDC로 변환하는 식과 Y 부호를 뒤집는 이유
- Camera 광선과 Mesh 삼각형의 교차, `visible`과 wireframe이 선택 판정에 미치는 영향
- React의 객체 ID 선택 state와 Three.js Material 시각 피드백의 책임 분리
- `ViewerCanvas`, Custom Hook, 표시 컴포넌트와 Three.js 런타임 Hook 사이의 책임 분리
- manifest 상대 카메라 경로를 same-origin HTTP URL로 바꾸는 경계
