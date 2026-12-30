import { PerspectiveCamera, Vector3 } from "three";
import type { EgoPoseFrame } from "../_data/frame-types";
import { dampFollowCamera } from "../_utils/damp-follow-camera";

const DEFAULT_CAMERA_POSITION = [30, 25, -30] as const;
const DEFAULT_CAMERA_TARGET = [0, 0, -10] as const;
const FOLLOW_CAMERA_DISTANCE = 18;
const FOLLOW_CAMERA_HEIGHT = 12;
const FOLLOW_CAMERA_LOOK_AHEAD = 12;
const FOLLOW_CAMERA_TARGET_HEIGHT = 1.5;

// 센서 시계는 목표를 정하고, 렌더 루프는 실제 경과 시간에 맞춰 시점을 이동한다.
export function createViewerCamera() {
  const camera = new PerspectiveCamera(60, 1, 0.1, 1_000);
  const targetPosition = new Vector3();
  const targetLookAt = new Vector3();
  const currentLookAt = new Vector3(...DEFAULT_CAMERA_TARGET);
  let initialized = false;
  let smoothing = false;

  camera.position.set(...DEFAULT_CAMERA_POSITION);
  camera.lookAt(currentLookAt);

  function updateTarget(egoPoseFrame: EgoPoseFrame | null, isPlaying: boolean) {
    if (!egoPoseFrame) {
      camera.position.set(...DEFAULT_CAMERA_POSITION);
      camera.lookAt(...DEFAULT_CAMERA_TARGET);
      camera.updateMatrixWorld();
      currentLookAt.set(...DEFAULT_CAMERA_TARGET);
      initialized = false;
      smoothing = false;
      return;
    }

    const [positionX, groundY, positionZ] = egoPoseFrame.position;
    // 실제 v3 데이터의 로컬 전방 -Z를 Three.js Y축 yaw로 회전한 벡터다.
    const forwardX = -Math.sin(egoPoseFrame.yawRadians);
    const forwardZ = -Math.cos(egoPoseFrame.yawRadians);

    targetPosition.set(
      positionX - forwardX * FOLLOW_CAMERA_DISTANCE,
      groundY + FOLLOW_CAMERA_HEIGHT,
      positionZ - forwardZ * FOLLOW_CAMERA_DISTANCE,
    );
    targetLookAt.set(
      positionX + forwardX * FOLLOW_CAMERA_LOOK_AHEAD,
      groundY + FOLLOW_CAMERA_TARGET_HEIGHT,
      positionZ + forwardZ * FOLLOW_CAMERA_LOOK_AHEAD,
    );
    smoothing = isPlaying && initialized;
    // 최초 표시·정지·seek는 기록 시점에 즉시 맞춰 재생 중의 추종 지연을 남기지 않는다.
    if (!smoothing) {
      camera.position.copy(targetPosition);
      currentLookAt.copy(targetLookAt);
      camera.lookAt(currentLookAt);
      camera.updateMatrixWorld();
    }
    initialized = true;
  }

  function advance(deltaSeconds: number) {
    if (smoothing) {
      dampFollowCamera(camera, currentLookAt, targetPosition, targetLookAt, deltaSeconds);
    }
  }

  return { camera, updateTarget, advance };
}
