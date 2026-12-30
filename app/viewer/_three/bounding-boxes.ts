import { BoxGeometry, Mesh, MeshBasicMaterial, Raycaster, Vector2 } from "three";
import type { Camera } from "three";
import type { BoxSize, EgoPoseFrame, ObjectDetection } from "../_data/frame-types";

const PEDESTRIAN_DEFAULT_COLOR = 0xf97316;
const PEDESTRIAN_SELECTED_COLOR = 0xe879f9;

export function createBoundingBoxes(egoVehicleSize: BoxSize) {
  // 두 박스는 같은 단위 정육면체를 공유하고, 크기와 색상만 따로 관리한다.
  const geometry = new BoxGeometry(1, 1, 1);
  const pedestrianBox = new Mesh(
    geometry,
    new MeshBasicMaterial({ color: PEDESTRIAN_DEFAULT_COLOR, wireframe: true }),
  );
  const vehicleBox = new Mesh(
    geometry,
    new MeshBasicMaterial({ color: 0x22c55e, wireframe: true }),
  );
  pedestrianBox.visible = false;
  vehicleBox.visible = false;

  function updatePedestrian(pedestrian: ObjectDetection | null) {
    pedestrianBox.visible = pedestrian !== null;
    if (!pedestrian) {
      delete pedestrianBox.userData.objectId;
      return;
    }

    // 데이터의 크기는 너비·길이·높이 순서이고, Three.js에서는 Y가 높이다.
    const [width, length, height] = pedestrian.size;
    pedestrianBox.position.set(...pedestrian.center);
    pedestrianBox.scale.set(width, height, length);
    pedestrianBox.rotation.set(0, pedestrian.yawRadians, 0);
    pedestrianBox.userData.objectId = pedestrian.id;
  }

  function highlightPedestrian(selected: boolean) {
    pedestrianBox.material.color.setHex(
      selected ? PEDESTRIAN_SELECTED_COLOR : PEDESTRIAN_DEFAULT_COLOR,
    );
  }

  function updateVehicle(pose: EgoPoseFrame | null) {
    vehicleBox.visible = pose !== null;
    if (!pose) return;

    // 차량 위치는 지면 기준이므로 박스 중심을 높이의 절반만큼 올린다.
    const [x, groundY, z] = pose.position;
    const [width, length, height] = egoVehicleSize;
    vehicleBox.position.set(x, groundY + height / 2, z);
    vehicleBox.scale.set(width, height, length);
    vehicleBox.rotation.set(0, pose.yawRadians, 0);
  }

  const raycaster = new Raycaster();
  const pointerPosition = new Vector2();

  function pickPedestrian(event: MouseEvent, bounds: DOMRect, camera: Camera) {
    if (bounds.width === 0 || bounds.height === 0 || !pedestrianBox.visible) {
      return null;
    }

    // DOM의 아래 방향 Y를 WebGL의 위 방향 Y로 뒤집어 NDC [-1, 1]로 변환한다.
    pointerPosition.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    camera.updateMatrixWorld();
    pedestrianBox.updateWorldMatrix(true, false);
    raycaster.setFromCamera(pointerPosition, camera);

    const objectId = pedestrianBox.userData.objectId;
    const hit = raycaster.intersectObject(pedestrianBox, false).length > 0;
    return hit && typeof objectId === "string" ? objectId : null;
  }

  function dispose() {
    geometry.dispose();
    pedestrianBox.material.dispose();
    vehicleBox.material.dispose();
  }

  return {
    pedestrianBox,
    vehicleBox,
    updatePedestrian,
    highlightPedestrian,
    updateVehicle,
    pickPedestrian,
    dispose,
  };
}
