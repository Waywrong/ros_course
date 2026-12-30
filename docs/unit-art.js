// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
// A sketch may add one looping motion after it is drawn: give an element a class that lib/units.css animates (swap-a,
// hop, orbit, ride, spin, tilt, breathe, ...), or add your own .seen .unit-art .NAME rule and keyframes in a <style> in index.html.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // W01 認識 ROS: four parts, the same plug on every side; they are pushed together and the data runs through.
    reset([0, 1, 2, 3].map(i => P(`M${236 + i * 92} 72h56v56h-56Z`) + (i < 3 ? P(`M${292 + i * 92} 90h12v20h-12M${328 + i * 92} 90h-12v20h12M${304 + i * 92} 95h12M${304 + i * 92} 105h12`, 'a') : '')).join('') +
      C(264, 100, 11) + P('M264 93v7l5 4') + P('M356 118c-14-16-11-30 0-30s14 14 0 30Z') + P('M434 114c10-24 18 4 28-22') + C(540, 100, 13) + P('M540 87v26M527 100h26') +
      `<rect class="t hop" x="-7" y="-5" width="14" height="10" rx="2" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M240 60H560')"/>`),
    // W03 ROS 1 和 ROS 2: the old house and the new one beside it, a bridge between them, a message going over.
    reset(P('M230 78L281 40L332 78M240 78v62h82v-62', 'a') + Tx(281, 116, 'ROS 1', 20, 'a', 'middle') + P('M488 78L539 40L590 78M498 78v62h82v-62') + Tx(539, 116, 'ROS 2', 20, '', 'middle') +
      P('M322 112H498') + P('M322 96H498M352 96v16M381 96v16M410 96v16M439 96v16M468 96v16', 'a') + P('M344 112L366 140M476 112L454 140') +
      `<rect class="t hop" x="-9" y="-6" width="18" height="12" rx="2" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M332 86H488')"/>`),
    // W04 第一個 ROS 2 程式: two nodes joined by the /chatter tube, a message riding from talker to listener.
    reset(P('M236 72h86v60h-86Z') + P('M498 72h86v60h-86Z') + P('M322 94H498M322 110H498', 'a') +
      Tx(279, 108, 'talker', 18, '', 'middle') + Tx(541, 108, 'listener', 18, '', 'middle') + Tx(410, 80, '/chatter', 20, '', 'middle') +
      `<rect class="t hop" x="-9" y="-6" width="18" height="12" rx="2" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M330 102H490')"/>`),
    // W05 從一般程式到 ROS node: a node with its timer (a clock), its topic renamed at run time (chatter:=cmd).
    reset(P('M236 70h96v64h-96Z') + Tx(284, 108, 'node', 18, '', 'middle') +
      C(372, 102, 20) + P('M372 102v-12M372 102h10') +
      P('M404 94H584M404 110H584', 'a') + Tx(494, 80, 'chatter:=cmd', 18, '', 'middle') +
      `<rect class="t hop" x="-9" y="-6" width="18" height="12" rx="2" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M412 102H576')"/>`),
    // W06 service: the client's request goes to the server's window, the response comes back.
    reset(P('M236 72h86v60h-86Z') + P('M498 72h86v60h-86Z') + P('M328 92H490M480 86L490 92L480 98') + P('M492 114H330M340 108L330 114L340 120', 'a') +
      Tx(279, 108, 'client', 18, '', 'middle') + Tx(541, 108, 'server', 18, '', 'middle') + Tx(410, 78, '2 + 3 ?', 20, '', 'middle') + Tx(410, 144, '5', 20, 'a', 'middle')),
    // W07 parameter: a node and its settings board, one row with a value and a dial.
    reset(P('M236 70h96v64h-96Z') + Tx(284, 108, 'node', 18, '', 'middle') + P('M332 102H372', 'a') +
      P('M372 62h212v80h-212Z') + P('M372 88H584', 'a') + Tx(478, 81, '/my_node04', 16, '', 'middle') +
      Tx(388, 122, 'period', 18) + P('M464 102h58v28h-58Z', 'a') + Tx(493, 122, '0.5', 18, '', 'middle') + C(554, 116, 12) + P('M554 116L546 110')),
    // W08 action: the client holds the bell; car by car the train of numbers grows, and each new car sends a photo back.
    reset(P('M236 72h86v60h-86Z') + Tx(279, 108, 'client', 18, '', 'middle') + P('M352 136H584', 'a') +
      [0, 1, 1, 2].map((n, i) => P(`M${360 + i * 46} 100h38v26h-38Z`) + Tx(379 + i * 46, 120, n, 18, '', 'middle') + C(370 + i * 46, 131, 4) + C(388 + i * 46, 131, 4)).join('') +
      P('M544 100h38v26h-38Z', 'a faint') + Tx(563, 120, '?', 18, 'a', 'middle') +
      P('M560 78H332M342 72L332 78L342 84', 'a') + Tx(446, 68, 'feedback', 18, '', 'middle')),
    // W09 launch: one list on a clipboard, and the three nodes on it come out together.
    reset(P('M236 66h112v78h-112Z') + P('M274 60h36v12h-36Z', 'a') + [88, 106, 124].map(y => P(`M250 ${y}h8`, 'a') + P(`M268 ${y}h64`)).join('') +
      [['talker', 74], ['listener', 102], ['my_node04', 130]].map(([n, y]) => P(`M356 ${y === 102 ? 102 : 104}L${440} ${y}M431 ${y - 5}L440 ${y}L431 ${y + 5}`, 'a') + P(`M448 ${y - 12}h136v24h-136Z`) + Tx(516, y + 6, n, 17, '', 'middle')).join('')),
    // W10 TF2: two frames, each with its x and y, joined by a rope that carries a tag.
    reset(P('M268 140V84M262 92L268 82L274 92') + P('M268 140H324M316 134L326 140L316 146') + Tx(256, 92, 'y', 18, 'a', 'middle') + Tx(334, 146, 'x', 18, 'a') +
      P('M288 124Q396 168 486 112', 'a') + P('M500 104L460 66M468 67L459 65L461 74') + P('M500 104L540 66M531 66L541 65L539 74') + Tx(450, 62, 'y', 18, 'a', 'middle') + Tx(552, 66, 'x', 18, 'a') +
      Tx(268, 166, 'map', 18, '', 'middle') + Tx(508, 130, 'base_link', 18, '', 'middle') + P('M352 84h72v28h-72Z') + Tx(388, 104, '3, 1', 18, '', 'middle')),
    // W12 Gazebo: a glass box with the car and pillars in it; the scan goes out through the window, the driver's speed comes back in.
    reset(P('M236 54h192v96h-192Z') + P('M246 80L266 60M246 96L282 60', 'a faint') + P('M256 100h40v26h-40Z') + C(286, 113, 6) + P('M296 110L340 90M296 113H376M296 116L340 130', 'a') +
      C(350, 86, 9) + C(350, 134, 9) + P('M376 98v30', 'a') + P('M418 76h22v52h-22Z') + P('M418 102h22') +
      P('M446 88H512M502 82L512 88L502 94', 'a') + P('M512 116H446M456 110L446 116L456 122', 'a') + Tx(479, 76, 'scan', 17, '', 'middle') + Tx(479, 140, 'cmd_vel', 17, '', 'middle') +
      C(554, 102, 28) + C(554, 102, 7) + P('M526 102H547M561 102H582M554 109V130') +
      `<rect class="t hop" x="-9" y="-6" width="18" height="12" rx="2" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M450 88H506')"/>`),
    // W13 SLAM: squared paper with a wall already inked, and the car's beam reaching the next cell of it.
    reset([0, 1, 2, 3, 4, 5].map(i => P(`M250 ${52 + i * 20}H570`, 'a faint')).join('') + [...Array(17).keys()].map(i => P(`M${250 + i * 20} 52V152`, 'a faint')).join('') +
      [[250, 112], [250, 92], [270, 72], [290, 52], [310, 52], [330, 52], [350, 52], [370, 52], [390, 52], [410, 52], [430, 52]].map(([x, y]) => `<rect class="t" style="--k:${k++}" x="${x}" y="${y}" width="20" height="20" fill="currentColor" stroke="none"/>`).join('') +
      P('M404 114h40v26h-40Z') + C(434, 127, 6) + P('M442 122L484 82', 'a') + P('M470 72h20v20h-20Z')),
    // W14 Nav2: a click puts the flag down; the path bends round the fattened pillars, and the car follows it.
    reset([[350, 96], [460, 112]].map(([x, y]) => C(x, y, 11) + C(x, y, 25, 'a')).join('') + P('M242 90h40v26h-40Z') + C(272, 103, 6) +
      P('M288 104C318 112 318 138 352 138S404 72 458 72S506 104 548 104', 'a') +
      `<circle class="t hop" r="5" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M288 104C318 112 318 138 352 138S404 72 458 72S506 104 548 104')"/>` +
      P('M560 122V72M560 72L586 82L560 92') + P('M548 122h24')),
    // W15 rosbridge: a web page and a node on two banks; a slip crosses the bridge between them, past the translator.
    reset(P('M236 62h92v72h-92Z') + P('M236 78h92', 'a') + C(245, 70, 2) + C(254, 70, 2) + P('M250 96h40v20h-40Z') + P('M492 62h92v72h-92Z') + Tx(538, 104, 'ROS', 22, '', 'middle') +
      P('M352 52q8 12 0 24t0 24M468 52q-8 12 0 24t0 24', 'a faint') + P('M340 134H480M340 146H480M356 134v12M384 134v12M410 134v12M436 134v12M464 134v12') +
      P('M396 74h28v22h-28Z') + C(404, 85, 2) + C(416, 85, 2) + P('M400 100h20v24h-20Z') + P('M404 124v10M416 124v10') + P('M328 104Q364 122 400 110M420 110H492', 'a') +
      `<rect class="t hop" x="-9" y="-6" width="18" height="12" fill="currentColor" stroke="none" style="--k:${k++};offset-path:path('M332 106Q364 122 396 111')"/>`),
    // W16 images: a small picture, one piece of it enlarged into squares with numbers, and the edge where the numbers jump.
    reset(P('M236 62h104v78h-104Z') + P('M254 128Q262 78 288 78T322 128') + P('M278 72h20v16h-20Z', 'a') + P('M298 72L392 58M298 88L392 142', 'a faint') +
      [0, 1, 2].map(r => [0, 1, 2, 3].map(c => P(`M${392 + c * 46} ${58 + r * 28}h46v28h-46Z`)).join('')).join('') +
      [[0, 0, 181, 255], [0, 45, 244, 244], [0, 145, 255, 200]].map((R, r) => R.map((n, c) => Tx(415 + c * 46, 78 + r * 28, n, 16, '', 'middle')).join('')).join('') +
      P('M484 58V86H438V142', 'a')),
  ];
})();
