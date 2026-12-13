// The circuitry of Colin's original Harrison Software mark, traced in its
// 546 × 544 design space. The flat mark and glass model share these contours.
function outline(x, y) {
  const points = [[x, y]];
  return {
    line(a, b) {
      points.push([a, b]);
      return this;
    },
    curve(cx, cy, a, b, steps = 10) {
      const [sx, sy] = points[points.length - 1];
      for (let i = 1; i <= steps; i++) {
        const t = i / steps, s = 1 - t;
        points.push([s*s*sx + 2*s*t*cx + t*t*a, s*s*sy + 2*s*t*cy + t*t*b]);
      }
      return this;
    },
    terminal(cx, cy, r, angle) {
      // Take the longer arc, leaving the circuit trace open at its end.
      const [a, b] = points[points.length - 1];
      const start = Math.atan2(b - cy, a - cx);
      const sweep = angle - start - Math.PI * 2;
      for (let i = 1; i <= 60; i++) {
        const t = start + sweep * i / 60;
        points.push([cx + r*Math.cos(t), cy + r*Math.sin(t)]);
      }
      return this;
    },
    points,
  };
}

function contact(cx, cy, r) {
  return Array.from({ length: 56 }, (_, i) => {
    const angle = i * Math.PI / 28;
    return [cx + r*Math.cos(angle), cy + r*Math.sin(angle)];
  });
}

export const contours = [
  // Upper left stem, curved crossbar and lower right stem.
  outline(0, 14).curve(0, 0, 14, 0).line(157, 0).curve(171, 0, 171, 14)
    .line(171, 249).curve(171, 262, 158, 262).line(128.2, 262)
    .terminal(90.5, 278.5, 41.15, 0.14)
    .line(179, 284.24).curve(197, 284.24, 213, 268).line(246, 235)
    .curve(290, 191, 351, 191, 24).line(392, 191)
    .curve(442, 191, 478, 227, 18).line(541, 290)
    .curve(546, 295, 546, 303).line(546, 530).curve(546, 544, 532, 544)
    .line(387, 544).curve(373, 544, 373, 530).line(373, 301)
    .curve(373, 288, 386, 288).line(438, 288).curve(451, 288, 451, 301)
    .line(451, 351.3).terminal(461.5, 388, 38.2, -1.292)
    .line(472, 280).curve(472, 266, 458, 266).line(352, 266)
    .curve(330, 266, 315, 281).line(262, 334).curve(225, 371.5, 178, 371.5, 20)
    .line(119, 371.5).curve(86, 371.5, 60, 345.5, 18).line(5, 290.5)
    .curve(0, 285.5, 0, 278).points,
  outline(373, 14).curve(373, 0, 387, 0).line(532, 0).curve(546, 0, 546, 14)
    .line(546, 243).curve(546, 265, 530, 249).line(494, 213)
    .curve(450, 169, 392, 169, 20).line(386, 169).curve(373, 169, 373, 156).points,
  outline(0, 341).curve(0, 319, 16, 335).line(44, 363)
    .curve(75, 394, 119, 394, 18).line(158, 394).curve(171, 394, 171, 407)
    .line(171, 530).curve(171, 544, 157, 544).line(14, 544).curve(0, 544, 0, 530).points,
  contact(90.5, 278.5, 19.5),
  contact(461.5, 388, 17.8),
];

export const markPath = contours.map(points =>
  "M" + points.map(([x, y]) => Math.round(x) + " " + Math.round(y)).join("L") + "Z"
).join("");
