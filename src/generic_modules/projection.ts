import { Point } from './math';

export function toIsometric(point: Point): Point {
  return {
    x: point.x - point.y,
    y: (point.x + point.y) / 2,
  };
}
