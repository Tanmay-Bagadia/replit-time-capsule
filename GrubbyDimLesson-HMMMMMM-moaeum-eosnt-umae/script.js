let ang = 30, segs = 1, rec = 10;

function setup() {
  createCanvas(1000, 1000).parent("tree");
  strokeWeight(4);

  reDraw();
}

function reDraw() {
  background("#fef");
  branch(width / 2, height - 200, 100, ang * PI / 180, segs, rec);
}

document.querySelector(".ang").addEventListener("change", () => {
  ang = Number(document.querySelector(".ang").value);
  reDraw();
});

document.querySelector(".segs").addEventListener("change", () => {
  segs = Number(document.querySelector(".segs").value);
  reDraw();
});

document.querySelector(".rec").addEventListener("change", () => {
  rec = Number(document.querySelector(".rec").value);
  reDraw();
});

/**
 * If it was not the base, we rotate it by the theta param
 * (start here) The function works like this.
 * First, we make a line from (x, y), (x, y + h)
 * Then, we split it. This is acheived by calling itself. (go to first line)
 */
/**
 * Segs = how many more lines per line (1)
 * Ang = what do you think (PI / 6)
 */
function branch(x, y, h, theta = Math.PI / 6, segs = 1, max = 10, count = 0) {
  if (count > max) return;
  push();
  translate(x, y);
  if (count == 0) {
    rotate(PI);
    stroke("#552600");
    strokeWeight(8);
  } else {
    rotate(theta);
    stroke(0, map(count, 0, max, 50, 200), 0);
    strokeWeight(4);
  }
  line(0, 0, 0, h);
  for (let i = 1; i <= segs; i++) {
    branch(0, h, h / 1.3, -i * theta, segs, max, count + 1);
    branch(0, h, h / 1.3, i * theta, segs, max, count + 1);
  }
  pop();
}