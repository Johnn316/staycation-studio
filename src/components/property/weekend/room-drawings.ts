import type { WeekendRoomId } from '../../../data/demo/weekend-home';
import { hair, people } from './weekend-people';

/*
 * Line drawings for the cutaway house, as SVG markup in each room's own coordinates (x from 0, the floor
 * at FLOOR). Colours come from the inherited --line, --cloth, --paper and --pane, so one drawing serves
 * day, dusk, lit and unlit. Classes: c cloth, p paper, g window glass, w water, s solid line colour, t dark screen.
 */
export const FLOOR = 117;

const fan = (x: number) =>
  `<path d="M${x} 0v13"/><path class="c" d="M${x} 15c-8-6-22-6-26 0 4 6 18 6 26 0zM${x} 15c8-6 22-6 26 0-4 6-18 6-26 0z"/>`;
const pendant = (x: number) => `<path d="M${x} 0v20"/><path class="c" d="M${x - 15} 34q0-14 15-14t15 14z"/>`;
const pane = (x: number, y: number, w: number, h: number) =>
  `<rect class="g" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}"/>`;

/** A lamp on a long cord for the enlarged card drawings; the dining room already has one, so only its cord grows. */
export const hangingLamp = (x: number | null) =>
  x === null ? '<path d="M70-260V0"/>' : `<path d="M${x}-260V-46"/><path class="c" d="M${x - 22}-26q0-20 22-20t22 20z"/><path class="p" d="M${x - 7}-25q0 8 7 8t7-8z"/>`;

/** A sleeping head, hidden until that many guests are coming. `berth` is the guest's place in the line. */
const sleeper = (berth: number, x: number, y: number, body = '') => {
  const person = people[berth];
  const size = person.scale < 0.8 ? 0.86 : 1.06;
  return `<g class="wh-sleeper" data-sleeper="${berth}">${body}<g transform="translate(${x} ${y}) scale(${size}) translate(-24 -21)"><circle class="face" cx="24" cy="21" r="10"/><path class="s" d="${hair[person.hair]}"/><path d="M18 22q2 2.2 4 0M26 22q2 2.2 4 0M22.5 27q1.5 1 3 0"/></g></g>`;
};

/** A double or queen bed seen from its foot: headboard, two pillows, turned-down blanket. */
const bed = (x: number, w: number, berth: number) => {
  const pillow = (w - 22) / 2;
  const left = x + 8;
  const right = x + w - 8 - pillow;
  return (
    `<path class="c" d="M${x} 112V54q0-10 10-10h${w - 20}q10 0 10 10v58z"/>` +
    `<rect class="p" x="${left}" y="56" width="${pillow}" height="20" rx="8"/><rect class="p" x="${right}" y="56" width="${pillow}" height="20" rx="8"/>` +
    sleeper(berth, left + pillow / 2, 62) +
    sleeper(berth + 1, right + pillow / 2, 62) +
    `<path class="p" d="M${x - 4} 80q0-7 7-7h${w - 6}q7 0 7 7v30H${x - 4}z"/><path d="M${x - 4} 86h${w + 8}M${x + 3} 110v7M${x + w - 3} 110v7"/>`
  );
};

/** A bunk seen from the side: two mattresses, a ladder, one sleeper on each. */
const bunk = (x: number, w: number, berth: number) => {
  const level = (top: number, place: number) =>
    `<rect class="c" x="${x}" y="${top}" width="${w}" height="10" rx="3"/><rect class="p" x="${x + 4}" y="${top - 7}" width="22" height="7" rx="3.5"/>` +
    sleeper(place, x + 17, top - 11, `<path class="p" d="M${x + 25} ${top}q0-15 13-15h20q12 0 14 15z"/>`);
  return `${level(100, berth)}${level(54, berth + 1)}<path d="M${x} 26v91M${x + w} 26v91M${x + w - 14} 64v36M${x + w - 14} 76h14M${x + w - 14} 88h14"/>`;
};

export const drawings: Record<WeekendRoomId, string> = {
  main:
    pane(8, 30, 30, 38) +
    '<rect class="t" x="175" y="44" width="30" height="20" rx="2"/>' +
    bed(58, 96, 0) +
    '<path class="p" d="M50 14h26q0 34-20 46-2 26-6 34zM162 14h-26q0 34 20 46 2 26 6 34z"/><path d="M50 117V14M162 117V14M46 14h120M46 14q15 12 30 0t30 0 30 0 30 0"/>',
  family: pane(88, 8, 36, 28) + bed(14, 84, 2) + bed(115, 84, 4),
  bunk: pane(94, 30, 25, 36) + bunk(9, 78, 6) + bunk(126, 78, 8),
  living:
    fan(50) +
    pane(94, 20, 42, 34) +
    '<path class="c" d="M24 108V72q0-9 9-9h86q9 0 9 9v36z"/><path d="M76 63v28"/>' +
    '<path class="p" d="M36 91V79q0-4 4-4h12q4 0 4 4v12z"/>' +
    '<rect class="p" x="24" y="90" width="52" height="15" rx="5"/><rect class="p" x="76" y="90" width="52" height="15" rx="5"/>' +
    '<path class="c" d="M12 110V86q0-7 7-7t7 7v24zM126 110V86q0-7 7-7t7 7v24z"/><path d="M18 110v7M134 110v7M26 110h100"/>',
  dining:
    pendant(70) +
    pane(102, 26, 28, 34) +
    '<path d="M14 58v59M14 90h18v27M126 66v51M126 90h-18v27"/><path class="c" d="M18 78h104v7H18z"/><path d="M44 85v32M96 85v32"/>' +
    '<path class="p" d="M52 78q1-11 18-11t18 11z"/><path d="M34 78v-9M106 78v-9M30 69h8M102 69h8"/>',
  kitchen:
    '<rect class="p" x="9" y="38" width="32" height="79" rx="4"/><path d="M9 66h32M16 50v8M16 76v12"/>' +
    pane(52, 24, 32, 36) +
    '<path d="M94 46h46"/><path class="c" d="M98 46V33h11v13zM115 46V29h12v17zM130 46V35h8v11z"/>' +
    '<path class="p" d="M47 84h93v33H47z"/><path class="c" d="M44 78h98v7H44z"/><path d="M80 85v32M114 85v32M72 94v6M122 94v6"/>' +
    '<path class="p" d="M98 76V64h26v12z"/><path d="M94 66h34M111 64v-4"/>',
  garden:
    bed(20, 96, 10) +
    '<path class="g" d="M143 117V28h50v89z"/><path d="M168 28v89M143 74h50M162 80v6M174 80v6"/>' +
    '<path d="M135 30q-3 24 2 46M201 30q3 24-2 46M131 24h74"/>',
  shower:
    '<path class="c" d="M40 136c-24-30-14-62 4-78 16 22 16 54-4 78zM160 136c24-26 18-52 4-66-16 18-18 46-4 66z"/><path d="M41 130V82M160 130V90"/>' +
    '<rect class="p" x="62" y="10" width="76" height="126" rx="5"/><path d="M82 116V38q0-12 12-12h6q8 0 8 8"/><path class="s" d="M96 42q0-9 12-9t12 9z"/>' +
    '<path d="M99 52v8M108 54v10M117 52v8M103 72v8M113 72v8"/><circle class="c" cx="82" cy="88" r="6"/>',
  pool:
    '<path class="w" d="M58 66h152q16 0 11 13l-16 44q-4 11-18 11H32q-16 0-11-13l17-44q5-11 20-11z"/><path d="M62 88q9-8 18 0t18 0 18 0 18 0M86 110q9-8 18 0t18 0 18 0 18 0"/>' +
    '<path d="M178 92V56q0-9 8-9t8 9M198 92V56q0-9 8-9t8 9M178 72h20"/>' +
    '<path class="c" d="M22 46h38l20-20 6 5-22 23H22zM94 46h38l20-20 6 5-22 23H94z"/><path d="M30 54v9M58 54v9M102 54v9M130 54v9"/>',
  grill:
    '<path d="M78 98l-12 38M122 98l12 36M74 116h52"/><circle class="p" cx="134" cy="131" r="6"/><path class="c" d="M62 68h76q-1 36-38 36T62 68z"/><path class="p" d="M62 65q2-31 38-31t38 31z"/><path d="M91 34q0-8 9-8t9 8M138 70h26M152 70v16"/><path d="M84 18q-7-7 0-14M102 14q-7-7 0-14M120 18q-7-7 0-14"/>',
};
