import earcut from "earcut";
import { contours } from "./harrisonMark";

// Sweep a quarter-circle bevel around both rims of each piece. All contours
// run clockwise in screen space. Their right-hand normals point inward.
export function harrisonMesh() {
  const vertices = [], indices = [];
  for (const points of contours) {
    const count = points.length;
    const base = vertices.length / 6;
    const inset = 7;
    const depth = 26;
    const bevelSteps = 7;
    const edges = points.map(([x, y], i) => {
      const [nextX, nextY] = points[(i + 1) % count];
      const length = Math.hypot(nextX - x, nextY - y);
      return [(nextY - y) / length, (x - nextX) / length];
    });
    const normals = edges.map(([x, y], i) => {
      const [a, b] = edges[(i + count - 1) % count];
      const length = Math.hypot(a + x, b + y);
      return [(a + x) / length, (b + y) / length];
    });

    const face = [];
    for (let row = 0; row <= 2 * bevelSteps + 1; row++) {
      const front = row <= bevelSteps;
      const arc = (front ? row : 2 * bevelSteps + 1 - row) * Math.PI / (2 * bevelSteps);
      const zSign = front ? 1 : -1;
      const rim = Math.sin(arc);
      const z = zSign * (depth - inset + inset * Math.cos(arc));
      const start = base + row * count;
      for (let i = 0; i < count; i++) {
        const [nx, ny] = normals[i];
        const x = points[i][0] - nx * inset * (1 - rim);
        const y = points[i][1] - ny * inset * (1 - rim);
        if (row === 0) face.push(x, y);
        vertices.push((x - 273) / 258, (272 - y) / 258, z / 258,
          nx * rim, -ny * rim, zSign * Math.cos(arc));
        if (row > 0) {
          const a = start + i, b = start + (i + 1) % count;
          indices.push(a - count, a, b, a - count, b, b - count);
        }
      }
    }
    const back = base + (2 * bevelSteps + 1) * count;
    const cap = earcut(face);
    for (let i = 0; i < cap.length; i += 3) {
      indices.push(base + cap[i], base + cap[i + 1], base + cap[i + 2],
        back + cap[i], back + cap[i + 2], back + cap[i + 1]);
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export const harrisonVertex = `
precision highp float;
attribute vec3 param;
attribute vec3 normal;
uniform vec3 pose;
varying vec3 local;
varying vec3 vPosition;
varying vec3 vNormal;

mat2 turn(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

vec3 orient(vec3 p) {
  p.yz = turn(pose.x) * p.yz;
  p.xz = turn(pose.y) * p.xz;
  p.xy = turn(pose.z) * p.xy;
  return p;
}

void main() {
  local = param;
  vPosition = orient(param);
  vNormal = orient(normal);
  gl_Position = vec4(vPosition.xy / 1.58, -vPosition.z * 0.45, 1.0 - vPosition.z * 0.175);
}`;

export const harrisonFragment = `
precision highp float;
varying vec3 local;
varying vec3 vPosition;
varying vec3 vNormal;
uniform float time;

float line(float d, float width, float blur) {
  return 1.0 - smoothstep(width, width + blur, abs(d));
}

void main() {
  vec2 p = local.xy;
  vec3 n = normalize(vNormal);
  vec3 eye = normalize(vec3(0.0,0.0,5.7) - vPosition);
  vec3 r = reflect(-eye, n);
  float edge = 1.0-abs(dot(n,eye));
  float bevel = 1.0 - smoothstep(0.073,0.101,local.z);
  float drift = 0.16*sin(time*0.53) + 0.32*r.x;

  // A cobalt core, clear facets, and two broad reflected softboxes. Their
  // highlights slide over the surface as the camera angle changes.
  float cut = p.y - p.x*0.72 + 0.27*sin(p.x*3.1 + time*0.32) + drift;
  float fold = p.y + 0.86*p.x + 0.13*cos(3.5*p.y + time*0.42) + 0.58*r.y;
  float depth = 0.49 + 0.26*p.x + 0.18*p.y - 0.23*sin(cut*4.6) + 0.09*cos(fold*6.1);
  vec3 navy = vec3(0.012,0.048,0.29);
  vec3 blue = vec3(0.032,0.275,0.91);
  vec3 sky = vec3(0.19,0.87,1.0);
  vec3 color = mix(navy,blue,smoothstep(0.02,0.63,depth));
  color = mix(color,sky,smoothstep(0.57,1.08,depth));
  float flash = line(cut-0.47,0.004,0.26);
  float shade = line(fold+0.19,0.005,0.31);
  color = mix(color,vec3(0.17,0.12,0.73),0.44*shade);
  color += vec3(0.29,0.43,0.56)*flash;
  color += vec3(0.32,0.65,0.96)*line(cut+0.91,0.001,0.14);
  color += vec3(0.22,0.38,0.55)*line(fold-1.03,0.003,0.26);
  float grain = 0.5+0.5*cos(179.0*p.x + 1.05*sin(p.y*5.0));
  color += pow(grain,4.0)*vec3(0.08,0.13,0.18)*smoothstep(0.45,1.1,abs(p.x));

  // Fine reflected edges make the cut glass legible against a pale ground.
  float h = 1.23*r.y + r.x*0.6 + 0.38*r.z + 0.24*sin(3.1*fold);
  vec3 rim = mix(navy,sky,smoothstep(-0.68,0.86,h));
  rim += vec3(0.52,0.74,1.0)*line(h+0.5,0.03,0.17);
  rim += vec3(0.95,0.97,1.0)*line(h-0.28,0.057,0.18);
  rim += vec3(0.20,0.19,0.66)*line(h+0.15,0.04,0.30);
  color = mix(color,rim,clamp(0.86*bevel+edge*0.56,0.0,1.0));
  color += vec3(0.65,0.81,1.0)*line(edge-0.41,0.02,0.09);
  color += vec3(0.46,0.71,1.0)*line(local.z-0.091,0.001,0.005);

  // Light runs from the first terminal, along the trace, to the second.
  float progress = fract(time*0.18+0.095)*1.82-0.91;
  float trace = 0.32*smoothstep(-0.4,0.4,p.x)-0.16-0.06;
  float current = line(p.y-trace,0.012,0.17)*line(p.x-progress,0.01,0.18);
  vec2 pin = p.x<0.0 ? vec2(-0.707,-0.025) : vec2(0.731,-0.45);
  float terminal = 1.0-smoothstep(0.051,0.10,distance(p,pin));
  color += vec3(0.45,0.78,1.0) * (current*0.77+terminal*(0.22+line(p.x-progress,0.01,0.22)));
  gl_FragColor = vec4(color,1.0);
}`;
