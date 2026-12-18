const ink = ["#d4ea98", "#95bf66", "#4c804e", "#193e33"];

const tree = [
  "    3333    ",
  "  33111133  ",
  " 3100111113 ",
  "310011111123",
  "311111121223",
  " 3221122223 ",
  "  33333333  ",
  "     23     ",
  "     23     ",
];

export function drawSkyline(ctx: CanvasRenderingContext2D, page: number) {
  const cam = page * 69;
  ctx.setTransform(1, 0, 0, 1, 0, -48);
  function box(x: number, y: number, w: number, h: number, c: number) {
    ctx.fillStyle = ink[c];
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function sprite(
    lines: string[],
    x: number,
    y: number,
    flip = false,
    size = 1,
  ) {
    lines.forEach((row, i) => {
      for (let j = 0; j < row.length; j++) {
        if (row[j] !== " ")
          box(
            x + (flip ? row.length - j - 1 : j) * size,
            y + i * size,
            size,
            size,
            +row[j],
          );
      }
    });
  }
  box(0, 48, 160, 48, 0);
  for (let i = 0; i < 36; i++) {
    const x = i * 9 - Math.round(cam * 0.33);
    const y = 70 - ((i * 13) % 17);
    box(x, y, 8, 22, 1);
    box(x + 2, y - 3, 4, 4, 1);
    for (let k = 0; k < 3; k++) box(x + 2 + 2 * k, y + 3, 1, 2, 0);
  }
  for (let i = 0; i < 52; i++) {
    const x = i * 7 - cam * 0.52;
    const y = 70 + Math.round(5 * Math.sin(i * 0.8));
    box(x, y, 9, 25, 2);
    box(x + 1, y - 2, 7, 2, 2);
    box(x + 2, y + 1, 2, 1, 1);
  }
  for (const x of [1, 116, 252, 327, 446]) sprite(tree, x - cam, 56, false, 4);
  box(0, 91, 160, 17, 3);
  box(0, 92, 160, 2, 1);
  for (let i = 0; i < 62; i++) {
    const x = i * 8 - cam;
    box(x, 94, 6, 2, 2);
    box(x + 2, 99, 3, 2, 2);
    box(x + 5, 104, 2, 1, 2);
    if (i % 5 === 0) {
      box(x, 89, 1, 2, 3);
      box(x + 2, 88, 1, 3, 3);
    }
  }
}
