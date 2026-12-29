export interface Circle {
  x: number;
  y: number;
  radius: number;
}

export function circlesOverlap(
  circle: Circle,
  otherX: number,
  otherY: number,
  otherRadius: number,
): boolean {
  'worklet';
  const deltaX = circle.x - otherX;
  const deltaY = circle.y - otherY;
  const radiusSum = circle.radius + otherRadius;
  return deltaX * deltaX + deltaY * deltaY <= radiusSum * radiusSum;
}
