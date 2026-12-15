// ====================================================================
// figures.js - Motor de figuras animadas (esqueleto articular + IK)
// Cada ejercicio define: equipo estático, huesos, articulaciones y una
// función pose(p) donde p ∈ [0,1] recorre el ciclo del movimiento.
// ====================================================================

// ---------- Utilidades matemáticas ----------
const lerp = (a, b, t) => a + (b - a) * t;
const lerpP = (A, B, t) => [lerp(A[0], B[0], t), lerp(A[1], B[1], t)];

// Rotar un punto p alrededor del origen o por un ángulo en grados (SVG)
function rotP(p, o, deg) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const dx = p[0] - o[0], dy = p[1] - o[1];
  return [o[0] + dx * c - dy * s, o[1] + dx * s + dy * c];
}

// IK de 2 huesos: devuelve la posición del codo/rodilla
// ax,ay = raíz (hombro/cadera) · bx,by = destino (mano/pie)
function ik2(ax, ay, bx, by, l1, l2, sign) {
  const dx = bx - ax, dy = by - ay;
  let d = Math.hypot(dx, dy) || 0.01;
  const dMax = l1 + l2 - 0.01;
  const dc = Math.min(d, dMax);
  const a = (l1 * l1 - l2 * l2 + dc * dc) / (2 * dc);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / d, uy = dy / d;
  const mx = ax + ux * a, my = ay + uy * a;
  return [mx + sign * -uy * h, my + sign * ux * h];
}

// ---------- Temporizaciones del ejercicio ----------
const easeIO = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// Tempo científico: 3s excéntrico (bajada) · 0,5s pausa · 1s concéntrico (subida)
function phaseFor(rig, t) {
  const mode = rig.timing || 'tempo';
  if (mode === 'walk') return (t * 0.6) % 1;                     // marcha continua
  if (mode === 'pulse') return (Math.sin(t * 2.2) + 1) / 2;      // respiración / plancha
  if (mode === 'oscillate') return (Math.sin(t * 2.6) + 1) / 2;  // oscilación izq-der
  const T = t % 4.5;
  if (T < 3) return easeIO(T / 3);
  if (T < 3.5) return 1;
  return 1 - easeOut((T - 3.5) / 1);
}

// ---------- Catálogo de figuras animadas ----------
const FIGURES = {

  // 1 · Flexiones con déficit
  def_pushup: {
    static: `
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3" stroke-dasharray="4"/>
      <rect x="52" y="122" width="46" height="18" fill="#e2e8f0" rx="3" stroke="#94a3b8" stroke-width="2"/>
      <text x="75" y="135" font-size="8" fill="#0f172a" text-anchor="middle" font-weight="bold">LIBROS</text>
      <path d="M 40 62 L 40 96" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="40,102 36,92 44,92" fill="#10b981"/>
      <text x="48" y="58" font-size="9" fill="#10b981" font-weight="bold">Baja 3s</text>
      <text x="190" y="34" font-size="8" fill="#94a3b8" text-anchor="middle">Pecho por debajo de las manos</text>`,
    bones: [
      ['toe', 'hip', '#f8fafc', 7],
      ['hip', 'shoulder', '#10b981', 10],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 4, c: '#f97316' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const ang = -8 * p, pivot = [250, 136];
      const shoulder = rotP([90, 72], pivot, ang);
      return {
        toe: pivot,
        hip: rotP([170, 100], pivot, ang),
        shoulder,
        head: rotP([66, 62], pivot, ang),
        hand: [75, 122],
        elbow: ik2(shoulder[0], shoulder[1], 75, 122, 28, 24, -1)
      };
    }
  },

  // 2 · Sentadilla búlgara
  bulgarian_squat: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <rect x="212" y="80" width="58" height="9" fill="#475569" rx="2"/>
      <line x1="218" y1="89" x2="218" y2="145" stroke="#64748b" stroke-width="4"/>
      <line x1="264" y1="89" x2="264" y2="145" stroke="#64748b" stroke-width="4"/>
      <text x="241" y="72" font-size="8" fill="#94a3b8" text-anchor="middle">SILLA / SOFÁ</text>
      <text x="60" y="46" font-size="9" fill="#10b981" font-weight="bold">Baja lento · rodilla 90°</text>`,
    bones: [
      ['hip', 'frontKnee', '#10b981', 8],
      ['frontKnee', 'frontFoot', '#10b981', 8],
      ['hip', 'backKnee', '#94a3b8', 6],
      ['backKnee', 'backFoot', '#94a3b8', 6],
      ['hip', 'neck', '#10b981', 9],
      ['neck', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'frontKnee', r: 4, c: '#10b981' },
      { j: 'backKnee', r: 4, c: '#94a3b8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const hip = lerpP([145, 70], [145, 104], p);
      const neck = lerpP([142, 36], [138, 68], p);
      const shoulder = [neck[0], neck[1] + 7];
      const hand = [shoulder[0] - 20 + 10 * p, shoulder[1] + 38];
      return {
        hip, neck, shoulder, hand,
        head: [neck[0] - 2, neck[1] - 15],
        frontFoot: [100, 145], backFoot: [232, 80],
        frontKnee: ik2(hip[0], hip[1], 100, 145, 47, 47, 1),
        backKnee: ik2(hip[0], hip[1], 232, 80, 47, 47, 1),
        elbow: ik2(shoulder[0], shoulder[1], hand[0], hand[1], 21, 21, -1)
      };
    }
  },

  // 3 · Remo invertido bajo mesa
  table_row: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <rect x="60" y="49" width="180" height="14" fill="#64748b" rx="2"/>
      <rect x="70" y="63" width="12" height="82" fill="#475569"/>
      <rect x="218" y="63" width="12" height="82" fill="#475569"/>
      <text x="150" y="40" font-size="9" fill="#94a3b8" text-anchor="middle" font-weight="bold">TABLERO MESA ROBUSTA</text>
      <path d="M 260 100 L 260 74" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="260,68 256,78 264,78" fill="#10b981"/>
      <text x="248" y="112" font-size="9" fill="#10b981" text-anchor="end" font-weight="bold">Tira con codos</text>`,
    bones: [
      ['shoulder', 'hip', '#10b981', 9],
      ['hip', 'heels', '#f8fafc', 7],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 4, c: '#f97316' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const shoulder = lerpP([116, 74], [110, 105], p);
      const heels = [232, 140];
      const hip = [
        lerp(shoulder[0], heels[0], 0.5),
        lerp(shoulder[1], heels[1], 0.5) + 10 * (1 - p)
      ];
      return {
        shoulder, hip, heels,
        head: [shoulder[0] - 16, shoulder[1] - 4],
        hand: [130, 49],
        elbow: ik2(shoulder[0], shoulder[1], 130, 49, 32, 30, 1)
      };
    }
  },

  // 4 · Curl femoral con toalla
  towel_curl: {
    static: `
      <line x1="10" y1="140" x2="290" y2="140" stroke="#38bdf8" stroke-width="3"/>
      <text x="150" y="155" font-size="8" fill="#38bdf8" text-anchor="middle">SUELO LISO DESLIZANTE</text>
      <path d="M 205 118 L 245 118" stroke="#10b981" stroke-width="2" stroke-dasharray="4" fill="none"/>
      <polygon points="252,118 242,114 242,122" fill="#10b981"/>
      <text x="200" y="110" font-size="9" fill="#10b981" font-weight="bold">Desliza</text>`,
    bones: [
      ['shoulder', 'hip', '#10b981', 9],
      ['hip', 'knee', '#10b981', 8],
      ['knee', 'heel', '#10b981', 8],
      ['shoulder', 'head', '#f8fafc', 6],
      ['towelA', 'towelB', '#e2e8f0', 9]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'knee', r: 4, c: '#10b981' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const heel = lerpP([162, 132], [192, 132], p);
      const hip = lerpP([118, 94], [112, 110], p);
      const shoulder = [55, 128];
      return {
        hip, shoulder, heel,
        head: [40, 118],
        knee: ik2(hip[0], hip[1], heel[0], heel[1], 44, 44, -1),
        towelA: [heel[0] - 16, heel[1] + 8],
        towelB: [heel[0] + 16, heel[1] + 8]
      };
    }
  },

  // 5 · Plancha abdominal activa
  plank: {
    timing: 'pulse',
    static: `
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3"/>
      <text x="200" y="60" font-size="9" fill="#10b981" font-weight="bold">Glúteo y abdomen</text>
      <text x="200" y="74" font-size="9" fill="#10b981" font-weight="bold">bloqueados</text>
      <line x1="176" y1="80" x2="164" y2="96" stroke="#10b981" stroke-width="2"/>`,
    bones: [
      ['toe', 'hip', '#f8fafc', 7],
      ['hip', 'shoulder', '#10b981', 10],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'core', r: 7, c: '#10b981', pulse: true },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const lift = Math.sin(p * Math.PI * 2) * 2;
      return {
        toe: [240, 128],
        hip: [160, 100 - lift],
        shoulder: [92, 92],
        head: [72, 86],
        elbow: [92, 128],
        hand: [64, 128],
        core: [126, 96 - lift * 0.5]
      };
    }
  },

  // 6 · Remo unilateral con mochila
  backpack_row: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <rect x="38" y="78" width="44" height="8" fill="#475569" rx="2"/>
      <line x1="43" y1="86" x2="43" y2="145" stroke="#64748b" stroke-width="4"/>
      <line x1="77" y1="86" x2="77" y2="145" stroke="#64748b" stroke-width="4"/>
      <text x="60" y="70" font-size="8" fill="#94a3b8" text-anchor="middle">SILLA</text>
      <path d="M 150 100 L 150 78" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="150,72 146,82 154,82" fill="#10b981"/>
      <text x="160" y="66" font-size="9" fill="#10b981" font-weight="bold">Codo a la cadera</text>`,
    bones: [
      ['shoulder', 'hip', '#10b981', 9],
      ['hip', 'knee', '#f8fafc', 7],
      ['knee', 'foot', '#f8fafc', 7],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'sElbow', '#94a3b8', 5],
      ['sElbow', 'supportHand', '#94a3b8', 5],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5],
      ['packTop', 'packBot', '#f97316', 18]
    ],
    dots: [
      { j: 'hip', r: 4, c: '#f97316' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const shoulder = [115, 58], hip = [165, 62];
      const hand = lerpP([140, 74], [134, 104], p);
      return {
        shoulder, hip, hand,
        knee: [192, 105], foot: [212, 145],
        head: [97, 50], supportHand: [78, 78],
        sElbow: ik2(115, 58, 78, 78, 27, 25, 1),
        elbow: ik2(115, 58, hand[0], hand[1], 28, 28, -1),
        packTop: [hand[0], hand[1] + 4],
        packBot: [hand[0], hand[1] + 38]
      };
    }
  },

  // 7 · Pistol squat asistida a silla
  assisted_pistol: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <rect x="178" y="85" width="52" height="8" fill="#475569" rx="2"/>
      <line x1="184" y1="93" x2="184" y2="145" stroke="#64748b" stroke-width="4"/>
      <line x1="224" y1="93" x2="224" y2="145" stroke="#64748b" stroke-width="4"/>
      <text x="204" y="76" font-size="8" fill="#94a3b8" text-anchor="middle">SILLA</text>
      <path d="M 60 66 L 60 104" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="60,110 56,100 64,100" fill="#10b981"/>
      <text x="68" y="62" font-size="9" fill="#10b981" font-weight="bold">3s de bajada</text>`,
    bones: [
      ['hip', 'knee', '#10b981', 8],
      ['knee', 'foot', '#10b981', 8],
      ['hip', 'freeKnee', '#94a3b8', 6],
      ['freeKnee', 'freeFoot', '#94a3b8', 6],
      ['hip', 'neck', '#10b981', 9],
      ['neck', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'knee', r: 4, c: '#10b981' },
      { j: 'freeKnee', r: 4, c: '#94a3b8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const hip = lerpP([170, 60], [168, 94], p);
      const neck = lerpP([174, 28], [164, 60], p);
      const shoulder = [neck[0], neck[1] + 7];
      const freeFoot = lerpP([96, 102], [84, 116], p);
      const hand = lerpP([134, 46], [126, 64], p);
      return {
        hip, neck, shoulder, hand, freeFoot,
        head: [neck[0] - 3, neck[1] - 15],
        foot: [135, 145],
        knee: ik2(hip[0], hip[1], 135, 145, 48, 48, 1),
        freeKnee: ik2(hip[0], hip[1], freeFoot[0], freeFoot[1], 46, 44, 1),
        elbow: ik2(shoulder[0], shoulder[1], hand[0], hand[1], 22, 20, -1)
      };
    }
  },

  // 8 · Flexiones declinadas (pies en silla)
  decline_pushup: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <rect x="218" y="85" width="48" height="9" fill="#475569" rx="2"/>
      <line x1="224" y1="94" x2="224" y2="145" stroke="#64748b" stroke-width="4"/>
      <line x1="260" y1="94" x2="260" y2="145" stroke="#64748b" stroke-width="4"/>
      <text x="242" y="76" font-size="8" fill="#94a3b8" text-anchor="middle">SILLA</text>
      <path d="M 62 96 L 62 128" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="62,134 58,124 66,124" fill="#10b981"/>
      <text x="70" y="92" font-size="9" fill="#10b981" font-weight="bold">Foco pecho alto</text>`,
    bones: [
      ['foot', 'hip', '#f8fafc', 7],
      ['hip', 'shoulder', '#10b981', 10],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 4, c: '#f97316' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const pivot = [230, 85], ang = -8 * p;
      const shoulder = rotP([100, 98], pivot, ang);
      return {
        foot: pivot,
        hip: rotP([165, 91], pivot, ang),
        shoulder,
        head: rotP([76, 88], pivot, ang),
        hand: [105, 145],
        elbow: ik2(shoulder[0], shoulder[1], 105, 145, 26, 24, -1)
      };
    }
  },

  // 9 · Puente de glúteo unilateral
  single_glute_bridge: {
    static: `
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3"/>
      <path d="M 92 136 L 92 104" stroke="#f97316" stroke-width="2.5" fill="none"/>
      <polygon points="92,98 88,108 96,108" fill="#f97316"/>
      <text x="52" y="94" font-size="9" fill="#f97316" font-weight="bold">Eleva cadera</text>
      <text x="180" y="60" font-size="8" fill="#94a3b8">Aprieta 2s arriba</text>`,
    bones: [
      ['shoulder', 'hip', '#10b981', 9],
      ['hip', 'knee', '#10b981', 8],
      ['knee', 'foot', '#10b981', 8],
      ['hip', 'freeFoot', '#94a3b8', 6],
      ['shoulder', 'head', '#f8fafc', 6]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'knee', r: 4, c: '#10b981' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const hip = lerpP([116, 92], [116, 122], p);
      return {
        hip,
        shoulder: [55, 128],
        head: [38, 120],
        foot: [162, 140],
        freeFoot: lerpP([206, 52], [214, 72], p),
        knee: ik2(hip[0], hip[1], 162, 140, 44, 44, -1)
      };
    }
  },

  // 10 · Paseo granjero con mochila
  suitcase_carry: {
    timing: 'walk',
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <line x1="122" y1="24" x2="122" y2="140" stroke="#10b981" stroke-width="2" stroke-dasharray="4"/>
      <text x="114" y="20" font-size="9" fill="#10b981" text-anchor="end" font-weight="bold">Torso vertical</text>
      <text x="114" y="34" font-size="8" fill="#10b981" text-anchor="end">sin inclinarte</text>`,
    bones: [
      ['shoulder', 'hip', '#10b981', 9],
      ['hip', 'kneeA', '#f8fafc', 6],
      ['kneeA', 'footA', '#f8fafc', 6],
      ['hip', 'kneeB', '#94a3b8', 6],
      ['kneeB', 'footB', '#94a3b8', 6],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5],
      ['packTop', 'packBot', '#f97316', 20]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'kneeA', r: 4, c: '#f8fafc' },
      { j: 'kneeB', r: 4, c: '#94a3b8' },
      { j: 'footA', r: 4, c: '#f8fafc' },
      { j: 'footB', r: 4, c: '#94a3b8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const s = Math.sin(p * Math.PI * 2);
      const hip = [150, 94 - Math.abs(s) * 2];
      const shoulder = [150, 56];
      const hand = [178, 96 - s * 3];
      return {
        hip, shoulder, hand,
        head: [150, 40],
        footA: [150 + 26 * s, 145],
        footB: [150 - 26 * s, 145],
        kneeA: ik2(hip[0], hip[1], 150 + 26 * s, 145, 36, 36, 1),
        kneeB: ik2(hip[0], hip[1], 150 - 26 * s, 145, 36, 36, -1),
        elbow: ik2(150, 56, hand[0], hand[1], 26, 25, 1),
        packTop: [hand[0], hand[1] + 4],
        packBot: [hand[0], hand[1] + 40]
      };
    }
  },

  // 11 · Pike push-ups (flexiones en pica)
  pike_pushup: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <text x="228" y="60" font-size="9" fill="#10b981" font-weight="bold">Cadera alta</text>
      <text x="228" y="74" font-size="8" fill="#94a3b8">press militar casero</text>
      <path d="M 74 132 L 90 132" stroke="#38bdf8" stroke-width="2" fill="none"/>
      <polygon points="96,132 86,128 86,136" fill="#38bdf8"/>`,
    bones: [
      ['foot', 'hip', '#f8fafc', 7],
      ['hip', 'shoulder', '#10b981', 10],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5],
      ['foot', 'knee', '#f8fafc', 7],
      ['knee', 'hip', '#f8fafc', 7]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'knee', r: 4, c: '#10b981' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const foot = [210, 140], hip = [150, 58], hand = [100, 145];
      const shoulder = lerpP([103, 92], [112, 116], p);
      const dx = shoulder[0] - hip[0], dy = shoulder[1] - hip[1];
      const L = Math.hypot(dx, dy) || 1;
      return {
        foot, hip, shoulder, hand,
        head: [shoulder[0] + (dx / L) * 17, shoulder[1] + (dy / L) * 17],
        knee: [180, 99],
        elbow: ik2(shoulder[0], shoulder[1], 100, 145, 28, 26, -1)
      };
    }
  },

  // 12 · Zancadas inversas
  reverse_lunge: {
    static: `
      <line x1="10" y1="145" x2="290" y2="145" stroke="#334155" stroke-width="3"/>
      <path d="M 66 66 L 66 108" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="66,114 62,104 70,104" fill="#10b981"/>
      <text x="74" y="62" font-size="9" fill="#10b981" font-weight="bold">Paso atrás</text>
      <text x="180" y="52" font-size="8" fill="#94a3b8">Rodilla trasera casi toca suelo</text>`,
    bones: [
      ['hip', 'frontKnee', '#10b981', 8],
      ['frontKnee', 'frontFoot', '#10b981', 8],
      ['hip', 'backKnee', '#94a3b8', 6],
      ['backKnee', 'backFoot', '#94a3b8', 6],
      ['hip', 'neck', '#10b981', 9],
      ['neck', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'frontKnee', r: 4, c: '#10b981' },
      { j: 'backKnee', r: 4, c: '#94a3b8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const hip = lerpP([155, 72], [155, 106], p);
      const neck = lerpP([152, 38], [150, 72], p);
      const shoulder = [neck[0], neck[1] + 7];
      const hand = [shoulder[0] - 16, shoulder[1] + 38];
      return {
        hip, neck, shoulder, hand,
        head: [neck[0] - 2, neck[1] - 15],
        frontFoot: [110, 145], backFoot: [212, 140],
        frontKnee: ik2(hip[0], hip[1], 110, 145, 45, 45, 1),
        backKnee: ik2(hip[0], hip[1], 212, 140, 45, 45, 1),
        elbow: ik2(shoulder[0], shoulder[1], hand[0], hand[1], 21, 20, -1)
      };
    }
  },

  // 13 · Retracción escapular Y-T-W (manguito rotador)
  facepull_towel: {
    static: `
      <line x1="10" y1="138" x2="290" y2="138" stroke="#334155" stroke-width="3"/>
      <path d="M 112 118 L 112 96" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="112,90 108,100 116,100" fill="#10b981"/>
      <text x="120" y="88" font-size="9" fill="#10b981" font-weight="bold">Escápulas juntas</text>
      <text x="120" y="102" font-size="8" fill="#38bdf8">protección hombro tenis mesa</text>`,
    bones: [
      ['shoulder', 'hip', '#10b981', 9],
      ['hip', 'foot', '#f8fafc', 7],
      ['shoulder', 'head', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'shoulder', r: 4, c: '#f97316' },
      { j: 'hip', r: 4, c: '#f97316' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const shoulder = [95, 126];
      const hand = lerpP([46, 118], [96, 96], p);
      return {
        shoulder, hand,
        hip: [165, 130],
        foot: [228, 132],
        head: [76, 122],
        elbow: ik2(95, 126, hand[0], hand[1], 27, 25, 1)
      };
    }
  },

  // 14 · Giros rusos controlados
  russian_twist: {
    timing: 'oscillate',
    static: `
      <line x1="10" y1="140" x2="290" y2="140" stroke="#334155" stroke-width="3"/>
      <path d="M 96 58 A 26 26 0 0 1 146 66" stroke="#10b981" stroke-width="2.5" fill="none"/>
      <polygon points="152,68 142,62 144,74" fill="#10b981"/>
      <text x="90" y="50" font-size="9" fill="#10b981" font-weight="bold">Gira el pecho</text>
      <text x="176" y="104" font-size="8" fill="#94a3b8">sin rebote</text>`,
    bones: [
      ['hip', 'shoulder', '#10b981', 9],
      ['shoulder', 'head', '#f8fafc', 6],
      ['hip', 'knee', '#f8fafc', 6],
      ['knee', 'foot', '#f8fafc', 6],
      ['shoulder', 'elbow', '#38bdf8', 5],
      ['elbow', 'hand', '#38bdf8', 5]
    ],
    dots: [
      { j: 'hip', r: 5, c: '#f97316' },
      { j: 'knee', r: 4, c: '#10b981' },
      { j: 'elbow', r: 4, c: '#38bdf8' },
      { j: 'head', r: 9, c: '#f8fafc' }
    ],
    pose(p) {
      const hip = [120, 130];
      const ang = lerp(-14, 14, p);
      const shoulder = rotP([84, 94], hip, ang);
      const hand = rotP([106, 86], hip, ang * 0.7);
      return {
        hip, shoulder, hand,
        head: rotP([70, 84], hip, ang),
        knee: [152, 106], foot: [188, 122],
        elbow: ik2(shoulder[0], shoulder[1], hand[0], hand[1], 22, 20, 1)
      };
    }
  }
};

// ---------- Construcción del SVG animado ----------
function figureMarkup(ex) {
  const rig = ex && ex.rig;
  if (!rig) return (ex && ex.svg) || '';
  let s = `<svg viewBox="0 0 300 160" class="schematic-svg" data-rig="${ex.id}" xmlns="http://www.w3.org/2000/svg">${rig.static || ''}`;
  rig.bones.forEach((b, i) => {
    s += `<line class="f-bone" data-b="${i}" stroke="${b[2]}" stroke-width="${b[3]}" stroke-linecap="round"/>`;
  });
  (rig.dots || []).forEach((d, i) => {
    s += `<circle class="f-dot" data-d="${i}" r="${d.r}" fill="${d.c}"${d.pulse ? ' data-pulse="1"' : ''}/>`;
  });
  s += `</svg>`;
  return s;
}

// Vincula los SVGs del DOM con sus rigs (se llama tras cada render)
function bindFigures(scope) {
  if (typeof EXERCISES_DB === 'undefined') return;
  // Limpiar referencias a nodos ya desechados
  for (let i = figures.length - 1; i >= 0; i--) {
    if (!figures[i].svg.isConnected) figures.splice(i, 1);
  }
  (scope || document).querySelectorAll('svg.schematic-svg[data-rig]').forEach((svg) => {
    if (svg._bound) return;
    svg._bound = true;
    const rig = (EXERCISES_DB[svg.dataset.rig] || {}).rig;
    if (!rig) return;
    figures.push({
      svg, rig,
      bones: [...svg.querySelectorAll('.f-bone')].map((el) => ({ el, b: rig.bones[+el.dataset.b] })),
      dots: [...svg.querySelectorAll('.f-dot')].map((el) => ({ el, d: rig.dots[+el.dataset.d] }))
    });
  });
}

// Asocia los rigs a la base de ejercicios
function attachFigures() {
  if (typeof EXERCISES_DB === 'undefined') return;
  Object.keys(EXERCISES_DB).forEach((k) => {
    if (FIGURES[k]) EXERCISES_DB[k].rig = FIGURES[k];
  });
}

// Botón de pausa/reproducción por esquema
function toggleAnim(btn) {
  const box = btn.closest('.schematic-box');
  const paused = box.dataset.paused === '1';
  box.dataset.paused = paused ? '0' : '1';
  btn.textContent = paused ? '⏸' : '▶';
}

// ---------- Bucle de animación en tiempo real ----------
const figures = [];
let figClock = 0;
let lastFrame = 0;

function animateFigures(now) {
  if (!lastFrame) lastFrame = now;
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  figClock += dt;

  for (const f of figures) {
    const box = f.svg.closest('.schematic-box');
    if (box && box.dataset.paused === '1') continue;
    if (box && box.style.display === 'none') continue;
    const view = f.svg.closest('.tab-view');
    if (view && !view.classList.contains('active')) continue;

    const p = phaseFor(f.rig, figClock);
    const j = f.rig.pose(p);

    for (const { el, b } of f.bones) {
      const A = j[b[0]], B = j[b[1]];
      if (!A || !B) continue;
      el.setAttribute('x1', A[0].toFixed(1));
      el.setAttribute('y1', A[1].toFixed(1));
      el.setAttribute('x2', B[0].toFixed(1));
      el.setAttribute('y2', B[1].toFixed(1));
    }
    for (const { el, d } of f.dots) {
      const J = j[d.j];
      if (!J) continue;
      el.setAttribute('cx', J[0].toFixed(1));
      el.setAttribute('cy', J[1].toFixed(1));
      if (d.pulse) el.setAttribute('r', (d.r * (0.7 + 0.6 * p)).toFixed(1));
    }
  }
  requestAnimationFrame(animateFigures);
}

function startFigureLoop() {
  lastFrame = 0;
  requestAnimationFrame(animateFigures);
}
