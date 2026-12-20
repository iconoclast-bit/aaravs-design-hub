/**
 * Fit-out: a room corner, two walls on a floor slab, with its furniture
 * hovering over the dashed outlines of where each piece belongs. The pointer
 * points at a spot on the floor; the piece that belongs there sets down onto
 * it and takes the bright edge, while the others rise a little more to make
 * room, staggered outwards from it. At rest the table is the bright mark.
 * The slider is how high the pieces hover, in world units.
 *
 * The pattern: one of many. Tweens, a stagger by distance, and a hit test on
 * the ground plane against each piece's landed footprint, which never moves.
 */
const {
  Cam, clamp, facing, fit, open, poly, prism, proj, ringAt, rings, unproj,
  tween, tset, tval, tdone, disposer, mk, pointer, put, register, solid,
} = HL;

const FX = 124, FY = 100, WALL = 44, WT = 4;

// Each piece: its solids as [x0, y0, x1, y1, r, b, z0, z1], the footprint it
// lands on, and its rest hover as a share of the slider's height.
const PIECES = [
  { name: "rug", rest: 0.3, foot: [34, 30, 110, 90], parts: [[34, 30, 110, 90, 3, 1, 0, 1.4]] },
  {
    name: "sofa", rest: 0.62, foot: [6, 22, 34, 84],
    parts: [
      [6, 26, 13, 80, 2.4, 1, 0, 21],
      [10, 22, 34, 28, 2.4, 1, 0, 14],
      [12, 28, 34, 78, 3, 1.2, 0, 9],
      [10, 78, 34, 84, 2.4, 1, 0, 14],
    ],
  },
  {
    name: "lamp", rest: 0.82, foot: [11, 87, 25, 101],
    parts: [
      [14, 90, 22, 98, 4, 1, 0, 1.6],
      [17.2, 93.2, 18.8, 94.8, 0.8, 0.3, 1.6, 33],
      [11, 87, 25, 101, 7, 1, 33, 43],
    ],
  },
  {
    name: "table", rest: 1, foot: [54, 44, 90, 72],
    parts: [
      [62, 51, 82, 65, 3, 1, 0, 10],
      [54, 44, 90, 72, 5, 1.2, 10, 12.6],
    ],
  },
];
const REST_MARK = 3, ROOM = 1.3, STEP = 45, NEAR = 9;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let L = value;

  // Fitted with every piece at its highest, so nothing leaves the frame at intensity 1.
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[0, 0, -5], [FX, FY, -5], [FX, 0, -5], [0, FY, -5], [0, 0, WALL], [18, 94, 43 + 34 * 0.82 * ROOM]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [fr, fi] = rings(0, 0, FX, FY, 4, 1.6);
  put(solid(g), prism(P, front, fr, fi, -5, 0));
  for (const w of [[0, 0, WT, FY], [0, 0, FX, WT]]) {
    const [r, i] = rings(w[0], w[1], w[2], w[3], 1.6, 0.7);
    put(solid(g), prism(P, front, r, i, 0, WALL));
  }

  // Where each piece lands: dashed outlines on the floor, painted before every piece.
  for (const pc of PIECES) {
    const [r] = rings(pc.foot[0], pc.foot[1], pc.foot[2], pc.foot[3], 3, 1);
    mk("path", { d: poly(ringAt(P, r, 0.2)), class: "nf dash" }, g);
  }

  // Pieces, back to front; the rug lies under the rest, so it comes first.
  const pieces = PIECES.map((pc) => ({
    ...pc,
    solids: pc.parts.map((p) => ({ p, rr: rings(p[0], p[1], p[2], p[3], p[4], p[5]), el: solid(g) })),
    z: tween(pc.rest * L),
    drawn: NaN,
  }));

  function draw(pc, lift) {
    if (Math.abs(lift - pc.drawn) < 0.01) return;
    pc.drawn = lift;
    for (const s of pc.solids) put(s.el, prism(P, front, s.rr[0], s.rr[1], s.p[6] + lift, s.p[7] + lift));
  }

  /** The piece whose landed footprint is under the point on the floor; the smallest wins where they overlap. */
  function hit([sx, sy]) {
    const [x, y] = unproj(C, sx, sy, 0);
    let best = -1, bd = NEAR, area = Infinity;
    pieces.forEach((pc, i) => {
      const [x0, y0, x1, y1] = pc.foot;
      const d = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
      const a = (x1 - x0) * (y1 - y0);
      if (d < bd || (d === 0 && bd === 0 && a < area)) { best = i; bd = d; area = a; }
    });
    return best;
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const pc of pieces) { draw(pc, tval(pc.z, now)); if (!tdone(pc.z, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  let act = null;
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : REST_MARK;
    act = a;
    pieces.forEach((pc, i) => {
      const to = a < 0 ? pc.rest * L : i === a ? 0 : clamp(pc.rest * L * ROOM, 0, 60);
      tset(pc.z, to, now, Math.abs(i - from) * STEP);
      const lit = a < 0 ? i === REST_MARK : i === a;
      for (const s of pc.solids) s.el.sil.classList.toggle("hi", lit);
    });
    read.textContent = a < 0 ? "rest" : pieces[a].name;
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { L = v; setActive(act, true); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "fitout",
  means: "A room corner whose furniture hovers over where it belongs: point at a spot and that piece sets down.",
  rules: [1, 2, 5, 6],
  range: [12, 24, 34],
  tour: [[214, 186], [138, 160], [256, 220], null],
  mount,
});
