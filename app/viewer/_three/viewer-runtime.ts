import { GridHelper, Scene, WebGLRenderer } from "three";
import type { ScenarioData } from "../_data/frame-types";
import { createBoundingBoxes } from "./bounding-boxes";
import { createSensorGeometry } from "./sensor-geometry";
import { createViewerCamera } from "./viewer-camera";

const FPS_SAMPLE_INTERVAL_MS = 1_000;

type ViewerOptions = {
  canvas: HTMLCanvasElement;
  scenario: ScenarioData;
  lidarPositionCapacity: number;
  onSelect: (id: string | null) => void;
  onFps: (fps: number) => void;
};

// 한 Canvas에서 함께 생성하고 해제할 리소스를 이곳에서 조립한다.
export function createViewerRuntime({
  canvas,
  scenario,
  lidarPositionCapacity,
  onSelect,
  onFps,
}: ViewerOptions) {
  const renderer = new WebGLRenderer({ canvas });
  const scene = new Scene();
  const grid = new GridHelper(80, 16);
  const view = createViewerCamera();
  const { camera } = view;
  const sensors = createSensorGeometry(scenario, lidarPositionCapacity);
  const boxes = createBoundingBoxes(scenario.egoVehicleSize);

  scene.add(
    grid,
    sensors.pointCloud,
    boxes.pedestrianBox,
    boxes.vehicleBox,
    sensors.path,
    sensors.collisionLines,
  );

  function handleResize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function handleCanvasClick(event: MouseEvent) {
    onSelect(boxes.pickPedestrian(event, canvas.getBoundingClientRect(), camera));
  }

  handleResize();
  window.addEventListener("resize", handleResize);
  canvas.addEventListener("click", handleCanvasClick);
  const stopRendering = startRenderLoop((deltaSeconds) => {
    view.advance(deltaSeconds);
    renderer.render(scene, camera);
  }, onFps);

  function dispose() {
    // 먼저 외부 호출을 끊어 해제된 객체가 다음 프레임이나 클릭에 쓰이지 않게 한다.
    stopRendering();
    window.removeEventListener("resize", handleResize);
    canvas.removeEventListener("click", handleCanvasClick);
    boxes.dispose();
    sensors.dispose();
    grid.dispose();
    scene.clear();
    renderer.dispose();
  }

  return { boxes, sensors, view, dispose };
}

// 재생이 멈춰도 크기·선택 변경은 계속 그린다. React로는 1초마다 FPS만 전달한다.
function startRenderLoop(draw: (deltaSeconds: number) => void, onFps: (fps: number) => void) {
  let previousTime: number | null = null;
  let sampleStart: number | null = null;
  let frameCount = 0;

  function renderFrame(timestamp: number) {
    const deltaSeconds = previousTime === null ? 0 : (timestamp - previousTime) / 1_000;
    previousTime = timestamp;
    draw(deltaSeconds);

    // 첫 렌더는 기준 시각으로만 쓰고 이후 완료된 프레임 간격을 센다.
    if (sampleStart === null) {
      sampleStart = timestamp;
    } else {
      frameCount += 1;
      const elapsedMs = timestamp - sampleStart;
      if (elapsedMs >= FPS_SAMPLE_INTERVAL_MS) {
        onFps(Math.round((frameCount * 1_000) / elapsedMs));
        frameCount = 0;
        sampleStart = timestamp;
      }
    }
    animationFrameId = window.requestAnimationFrame(renderFrame);
  }

  let animationFrameId = window.requestAnimationFrame(renderFrame);
  return () => window.cancelAnimationFrame(animationFrameId);
}
