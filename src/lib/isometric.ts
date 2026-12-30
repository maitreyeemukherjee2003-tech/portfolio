/** x runs down-right, y runs down-left, z runs up. */
export type Point3D = [x: number, y: number, z: number];

const COS_30 = 0.866;
const SIN_30 = 0.5;

function project([x, y, z]: Point3D) {
  return `${((x - y) * COS_30).toFixed(1)} ${((x + y) * SIN_30 - z).toFixed(1)}`;
}

/** SVG path data through 3D points. */
export function isoPath(points: Point3D[]) {
  return `M${points.map(project).join("L")}`;
}

/** Moves a drawing to a 3D point without skewing it. */
export function pointTransform(point: Point3D) {
  return `translate(${project(point)})`;
}

/** Lays flat drawings on the ground, raised by `height`. */
export function floorTransform(height = 0) {
  return `matrix(${COS_30} ${SIN_30} ${-COS_30} ${SIN_30} 0 ${-height})`;
}

/** Stands flat drawings upright, moved towards the viewer by `depth`. */
export function wallTransform(depth = 0) {
  return `matrix(${COS_30} ${SIN_30} 0 1 ${-depth * COS_30} ${depth * SIN_30})`;
}
