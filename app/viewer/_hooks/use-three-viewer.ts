import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import type {
  EgoPoseFrame,
  LidarFrame,
  ObjectDetection,
  ScenarioData,
  TrajectoryFrame,
} from "../_data/frame-types";
import { createViewerRuntime } from "../_three/viewer-runtime";

type UseThreeViewerOptions = {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  scenario: ScenarioData;
  lidarFrame: LidarFrame | null;
  pedestrian: ObjectDetection | null;
  egoPoseFrame: EgoPoseFrame | null;
  followEgoVehicle: boolean;
  isPlaying: boolean;
  trajectoryFrame: TrajectoryFrame | null;
  selectedObjectId: string | null;
  setSelectedObjectId: (id: string | null) => void;
  lidarPositionCapacity: number;
};

export function useThreeViewer({
  canvasRef,
  scenario,
  lidarFrame,
  pedestrian,
  egoPoseFrame,
  followEgoVehicle,
  isPlaying,
  trajectoryFrame,
  selectedObjectId,
  setSelectedObjectId,
  lidarPositionCapacity,
}: UseThreeViewerOptions) {
  const viewer = useRef<ReturnType<typeof createViewerRuntime> | null>(null);
  const [framesPerSecond, setFramesPerSecond] = useState<number | null>(null);

  // 런타임을 다시 만들 조건만 묶는다. 재생 시각과 FPS는 장면을 재생성하지 않는다.
  const config = useMemo(
    () => ({ canvasRef, scenario, lidarPositionCapacity, onSelect: setSelectedObjectId }),
    [canvasRef, scenario, lidarPositionCapacity, setSelectedObjectId],
  );

  useEffect(() => {
    const canvas = config.canvasRef.current;
    if (!canvas) return;

    const runtime = createViewerRuntime({
      canvas,
      scenario: config.scenario,
      lidarPositionCapacity: config.lidarPositionCapacity,
      onSelect: config.onSelect,
      onFps: setFramesPerSecond,
    });
    viewer.current = runtime;

    return () => {
      runtime.dispose();
      viewer.current = null;
    };
  }, [config]);

  // 센서별 주기가 다르므로 바뀐 입력만 반영한다. 새 장면에는 같은 프레임도 다시 채운다.
  useEffect(() => {
    viewer.current?.sensors.updateLidar(lidarFrame);
  }, [config, lidarFrame]);

  useEffect(() => {
    viewer.current?.sensors.updateTrajectory(trajectoryFrame);
  }, [config, trajectoryFrame]);

  useEffect(() => {
    viewer.current?.sensors.updateCollisions(trajectoryFrame, pedestrian);
  }, [config, trajectoryFrame, pedestrian]);

  useEffect(() => {
    viewer.current?.boxes.updatePedestrian(pedestrian);
  }, [config, pedestrian]);

  useEffect(() => {
    const selected = selectedObjectId !== null && selectedObjectId === pedestrian?.id;
    viewer.current?.boxes.highlightPedestrian(selected);
  }, [config, selectedObjectId, pedestrian?.id]);

  useEffect(() => {
    viewer.current?.boxes.updateVehicle(egoPoseFrame);
  }, [config, egoPoseFrame]);

  useEffect(() => {
    viewer.current?.view.updateTarget(followEgoVehicle ? egoPoseFrame : null, isPlaying);
  }, [config, egoPoseFrame, followEgoVehicle, isPlaying]);

  return { framesPerSecond };
}
