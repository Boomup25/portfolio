import { harrisonMesh, harrisonVertex, harrisonFragment } from "./harrisonGlass";

// A swept, twisting glass ribbon. The mesh carries surface coordinates only,
// so light and the cross section can move without uploading per-frame geometry.
const vertex = `
precision highp float;
attribute vec2 param;
uniform vec3 pose;
uniform float time;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vParam;

mat2 turn(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

vec3 surface(float u, float v) {
  float angle = mix(0.73, 5.59, u);
  vec2 radial = vec2(cos(angle), sin(angle));
  vec2 section = vec2(cos(v), sin(v));
  // Round the corners of a broad, nearly rectangular ribbon.
  section /= pow(dot(pow(abs(section), vec2(5.0)), vec2(1.0)), 0.2);
  float bevelDepth = clamp(min(u, 1.0-u) * 64.0, 0.0, 1.0);
  float bevel = sqrt(max(0.0, bevelDepth * (2.0-bevelDepth)));
  section *= vec2(0.435, 0.216) * bevel;
  float twist = 0.40 + 5.86*u + 0.29*sin(7.2*u + time*0.52);
  vec2 crossSection = turn(twist) * section;
  float distanceOut = 0.965 + crossSection.x + 0.05*cos(3.0*angle);
  vec3 pos = vec3(radial * distanceOut, 0.22*sin(2.0*angle+0.4) + crossSection.y);
  pos.yz = turn(pose.x) * pos.yz;
  pos.xz = turn(pose.y) * pos.xz;
  pos.xy = turn(pose.z) * pos.xy;
  return pos;
}

void main() {
  float u = param.x;
  float v = param.y;
  float mid = clamp(u, 0.00015, 0.99985);
  vec3 path = surface(mid+0.0001,v) - surface(mid-0.0001,v);
  vec3 edge = surface(mid,v+0.001) - surface(mid,v-0.001);
  vNormal = normalize(cross(path, edge));
  vPosition = surface(u,v);
  vParam = param;
  gl_Position = vec4(vPosition.xy / 1.75, -vPosition.z * 0.4, 1.0-vPosition.z*0.145);
}`;

const fragment = `
precision highp float;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vParam;
uniform float time;

float band(float value, float center, float size, float fade) {
  return 1.0-smoothstep(size, size+fade, abs(value-center));
}

// Long studio lights, a dark flag and a cool floor reflected by the glass.
vec3 studio(vec3 dir) {
  float h = dir.y + dir.x*0.37;
  vec3 color = mix(vec3(0.035,0.105,0.39), vec3(0.86,0.97,1.0), smoothstep(-0.6,0.8,h));
  color = mix(color, vec3(0.018,0.042,0.22), band(h,0.12,0.10,0.12));
  color += vec3(0.54,0.8,1.0)*band(h,-0.39,0.03,0.12);
  color += vec3(1.0,0.94,1.0)*band(h,0.37,0.036,0.078);
  color += vec3(1.0,1.0,1.0)*band(dir.x+dir.z*0.42,-0.57,0.012,0.04);
  color += vec3(0.72,0.88,1.0)*band(h,-0.91,0.08,0.16);
  return color;
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 eye = normalize(vec3(0.0,0.0,6.9) - vPosition);
  float face = abs(dot(n,eye));
  float fresnel = pow(1.0-face, 3.0);
  float u = vParam.x;
  float v = vParam.y;
  // Optical fluting follows the long axis of the folded material.
  float flute = v*58.0 + 3.0*sin(6.28*u);
  float ribs = smoothstep(0.22,0.68,abs(sin(v))) * smoothstep(0.06,0.55,face);
  float glint = pow(0.5 + 0.5*cos(flute), 5.0)*ribs;
  vec3 reflection = reflect(-eye,n);
  vec3 refraction = refract(-eye,n,0.68);
  float tilt = dot(n,normalize(vec3(-0.3,0.72,0.4)));
  float wave = 0.53+0.3*sin(u*13.0 + v*2.0 + tilt + time*0.35) + 0.14*refraction.x;
  vec3 ink = vec3(0.018,0.055,0.38);
  vec3 blue = vec3(0.065,0.255,0.97);
  vec3 aqua = vec3(0.26,0.82,1.0);
  vec3 material = mix(ink,blue,smoothstep(0.06,0.48,wave));
  material = mix(material,aqua,smoothstep(0.46,0.85,wave));
  material = mix(material, vec3(0.50,0.40,1.0), 0.58*band(u,0.38,0.04,0.17));
  vec3 light = studio(reflection);
  vec3 color = material * (0.53+0.66*light);
  color += 0.22 * studio(refraction) * vec3(0.45,0.83,1.0);
  color = mix(color,light,0.13+0.7*fresnel);
  color += vec3(0.69,0.85,1.0)*pow(max(0.0,light.b*0.64),4.0)*0.22;
  color += (0.15 + 0.18*light)*glint - 0.075*ribs;
  color += vec3(0.55,0.79,1.0)*band(face,0.15,0.014,0.065);
  color += vec3(0.74,0.88,1.0)*band(tilt,0.41,0.003,0.014);
  gl_FragColor = vec4(color,1.0);
}`;

function createMesh(steps, sides) {
  const vertices = new Float32Array((steps + 1) * (sides + 1) * 2);
  const indices = new Uint16Array(steps * sides * 6);
  let point = 0, index = 0;
  for (let i = 0; i <= steps; i++) {
    const u = (1 - Math.cos(Math.PI * i / steps)) / 2;
    for (let j = 0; j <= sides; j++) {
      vertices[point++] = u;
      vertices[point++] = j * 2 * Math.PI / sides;
      if (i < steps && j < sides) {
        const a = i * (sides + 1) + j, b = a + sides + 1;
        indices.set([a, b, a + 1, a + 1, b, b + 1], index);
        index += 6;
      }
    }
  }
  return { vertices, indices };
}

export function mountGlass(canvas, mark = "H") {
  const harrison = mark === "H";
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  const sources = [
    [gl.VERTEX_SHADER, harrison ? harrisonVertex : vertex],
    [gl.FRAGMENT_SHADER, harrison ? harrisonFragment : fragment],
  ];
  for (const [type, source] of sources) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const mesh = harrison ? harrisonMesh() : createMesh(176, 128);
  function upload(target, data) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return buffer;
  }
  const vertices = upload(gl.ARRAY_BUFFER, mesh.vertices);
  const indices = upload(gl.ELEMENT_ARRAY_BUFFER, mesh.indices);
  gl.useProgram(program);
  const coord = gl.getAttribLocation(program, "param");
  const pose = gl.getUniformLocation(program, "pose");
  const time = gl.getUniformLocation(program, "time");
  gl.vertexAttribPointer(coord, harrison ? 3 : 2, gl.FLOAT, false, harrison ? 24 : 0, 0);
  const normal = harrison ? gl.getAttribLocation(program, "normal") : -1;
  if (normal >= 0) {
    gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 24, 12);
    gl.enableVertexAttribArray(normal);
  }
  gl.enableVertexAttribArray(coord);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  let playing = false, visible = true;
  let frame, last, seconds = 0;
  let x = 0, y = 0, targetX = 0, targetY = 0;
  function draw() {
    gl.uniform1f(time, seconds);
    if (harrison) {
      gl.uniform3f(pose, 0.13 + y * 0.42 + 0.085 * Math.sin(seconds * 0.48),
        -0.27 + x * 0.58 + 0.16 * Math.sin(seconds * 0.52), 0.054 + 0.05 * Math.sin(seconds * 0.39));
    } else {
      gl.uniform3f(pose, 0.28 + y + 0.16 * Math.sin(seconds * 0.48),
        0.43 + x + 0.19 * Math.sin(seconds * 0.39), 0.14 + 0.09 * Math.sin(seconds * 0.62));
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (last != null && now - last < 1000 / 32) return;
    const delta = last == null ? 0 : Math.min(0.08, (now - last) / 1000);
    last = now;
    seconds += delta;
    const ease = 1 - Math.exp(-6 * delta);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    draw();
  }
  function schedule() {
    cancelAnimationFrame(frame);
    last = undefined;
    if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const size = Math.min(1200, Math.max(1, Math.round(canvas.clientWidth * window.devicePixelRatio)));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    draw();
  }
  function move(event) {
    if (event.pointerType !== "mouse" || !playing) return;
    const box = canvas.getBoundingClientRect();
    targetX = (event.clientX - box.left) / box.width - 0.5;
    targetY = (event.clientY - box.top) / box.height - 0.5;
  }
  function reset() { targetX = targetY = 0; }

  const viewport = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  viewport?.observe(canvas);
  const observer = window.ResizeObserver && new ResizeObserver(resize);
  observer?.observe(canvas);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", schedule);
  resize();

  return {
    play(value) { playing = value; schedule(); },
    dispose() {
      playing = false;
      cancelAnimationFrame(frame);
      viewport?.disconnect();
      observer?.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", schedule);
      gl.disableVertexAttribArray(coord);
      if (normal >= 0) gl.disableVertexAttribArray(normal);
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      gl.deleteProgram(program);
    },
  };
}
