import {
  BufferAttribute,
  BufferGeometry,
  DynamicDrawUsage,
  Line,
  LineBasicMaterial,
  LineSegments,
  Points,
  PointsMaterial,
} from "three";
import { findAxisAlignedTrajectoryCollisionSegments } from "../_analysis/find-axis-aligned-trajectory-collision-segments";
import type {
  LidarFrame,
  ObjectDetection,
  ScenarioData,
  TrajectoryFrame,
  TrajectoryPoint,
} from "../_data/frame-types";

// 바닥, 예상 경로, 충돌 구간이 겹쳐 깜빡이지 않도록 표시 높이를 다르게 둔다.
const TRAJECTORY_RENDER_HEIGHT = 0.05;
const COLLISION_RENDER_HEIGHT = TRAJECTORY_RENDER_HEIGHT + 0.02;

// 배열 용량은 XYZ 성분 수, drawRange는 정점 수다. 한 정점은 세 성분을 쓴다.
function createPositionBuffer(capacity: number) {
  const positions = new Float32Array(capacity);
  const attribute = new BufferAttribute(positions, 3).setUsage(DynamicDrawUsage);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", attribute);
  geometry.setDrawRange(0, 0);

  function draw(vertexCount: number) {
    // 짧은 프레임으로 바뀌어도 배열 뒤에 남은 이전 좌표는 그리지 않는다.
    geometry.setDrawRange(0, vertexCount);
    if (vertexCount === 0) return;

    attribute.needsUpdate = true;
    geometry.computeBoundingSphere();
  }

  return { geometry, positions, attribute, draw };
}

export function createSensorGeometry(scenario: ScenarioData, lidarPositionCapacity: number) {
  const lidarCapacity = scenario.lidarFrames.reduce(
    (max, frame) => Math.max(max, frame.positions.length),
    Math.max(0, lidarPositionCapacity),
  );
  const maxPoints = scenario.trajectoryFrames.reduce(
    (max, frame) => Math.max(max, frame.points.length),
    0,
  );
  // 점 N개는 경로 선분 N-1개를 만든다. 충돌은 각 선분의 양 끝점을 독립적으로 그린다.
  const maxSegments = Math.max(0, maxPoints - 1);
  const lidar = createPositionBuffer(lidarCapacity);
  const trajectory = createPositionBuffer(maxPoints * 3);
  const collisions = createPositionBuffer(maxSegments * 2 * 3);

  const pointCloud = new Points(
    lidar.geometry,
    new PointsMaterial({ color: 0x38bdf8, size: 0.18 }),
  );
  const path = new Line(trajectory.geometry, new LineBasicMaterial({ color: 0xfacc15 }));
  const collisionLines = new LineSegments(
    collisions.geometry,
    new LineBasicMaterial({ color: 0xef4444 }),
  );

  function updateLidar(frame: LidarFrame | null) {
    if (!frame) return lidar.draw(0);

    lidar.positions.set(frame.positions);
    lidar.draw(frame.positions.length / 3);
  }

  function updateTrajectory(frame: TrajectoryFrame | null) {
    if (!frame) return trajectory.draw(0);

    frame.points.forEach(({ position: [x, y, z] }, index) => {
      trajectory.attribute.setXYZ(index, x, y + TRAJECTORY_RENDER_HEIGHT, z);
    });
    trajectory.draw(frame.points.length);
  }

  function writeEndpoint(index: number, [x, y, z]: TrajectoryPoint["position"]) {
    collisions.attribute.setXYZ(index, x, y + COLLISION_RENDER_HEIGHT, z);
  }

  function updateCollisions(frame: TrajectoryFrame | null, pedestrian: ObjectDetection | null) {
    if (!frame || !pedestrian) return collisions.draw(0);

    const segments = findAxisAlignedTrajectoryCollisionSegments(
      frame.points,
      pedestrian,
      scenario.egoVehicleSize,
    );
    segments.forEach(({ start, end }, index) => {
      writeEndpoint(index * 2, start);
      writeEndpoint(index * 2 + 1, end);
    });
    collisions.draw(segments.length * 2);
  }

  function dispose() {
    for (const object of [pointCloud, path, collisionLines]) {
      object.geometry.dispose();
      object.material.dispose();
    }
  }

  return {
    pointCloud,
    path,
    collisionLines,
    updateLidar,
    updateTrajectory,
    updateCollisions,
    dispose,
  };
}
