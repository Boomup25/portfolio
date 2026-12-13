import { harrisonMesh } from "./harrisonGlass";
import { contours } from "./harrisonMark";

test("all five pieces of the H use finite coordinates and valid mesh indices", () => {
  const { vertices, indices } = harrisonMesh();
  expect(contours).toHaveLength(5);
  const count = vertices.length / 6;
  expect(count).toBeLessThan(65536);
  expect(vertices.every(Number.isFinite)).toBe(true);
  expect(indices.length % 3).toBe(0);
  expect(indices.every(index => index < count)).toBe(true);
  expect(new Set(indices).size).toBe(count);
});
