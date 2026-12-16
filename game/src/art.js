// Hand-drawn SVG scenes for the three postal stations. One renderer draws
// both panels; `alt` flips exactly the authored differences, so the twins
// always align pixel for pixel. All art is original vector shapes.
const INK = '#2b1836';
const line = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const thin = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

function stars(n, seed, w = 800, h = 300, color = '#fff6e3') {
  let s = '', x = seed;
  const rnd = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  for (let i = 0; i < n; i++) {
    const cx = (rnd() * w).toFixed(0), cy = (rnd() * h).toFixed(0), r = (1.6 + rnd() * 2.6).toFixed(1);
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  return s;
}
function envelope(x, y, w, rot, seal) {
  const h = w * 0.66;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#fffaf0" ${thin}/>
    <path d="M${-w / 2} ${-h / 2} L0 ${h * 0.12} L${w / 2} ${-h / 2}" fill="none" ${thin}/>
    ${seal}</g>`;
}
const heart = (x, y, s, fill) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 10 C-16 -4 -10 -18 0 -9 C10 -18 16 -4 0 10Z" fill="${fill}" ${thin}/>`;
const starShape = (x, y, s, fill) => {
  let pts = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 8 : 17;
    pts += `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)} `;
  }
  return `<polygon transform="translate(${x} ${y}) scale(${s})" points="${pts}" fill="${fill}" ${thin}/>`;
};
function lantern(x, y, color, glow) {
  return `<g><line x1="${x}" y1="${y - 64}" x2="${x}" y2="${y - 26}" ${thin}/>
    <ellipse cx="${x}" cy="${y}" rx="27" ry="34" fill="${color}" ${line}/>
    <path d="M${x - 27} ${y} Q${x} ${y + 13} ${x + 27} ${y} M${x - 20} ${y - 24} Q${x} ${y - 11} ${x + 20} ${y - 24} M${x - 20} ${y + 24} Q${x} ${y + 37} ${x + 20} ${y + 24}" fill="none" ${thin} opacity=".55"/>
    <rect x="${x - 11}" y="${y - 40}" width="22" height="10" rx="3" fill="#8a5a2b" ${thin}/>
    <rect x="${x - 11}" y="${y + 31}" width="22" height="10" rx="3" fill="#8a5a2b" ${thin}/>
    <circle cx="${x}" cy="${y}" r="46" fill="${glow}" opacity=".16"/></g>`;
}
function flowers(x, y, n, colors) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const fx = x + i * 34, fy = y + (i % 2) * 12, c = colors[i % colors.length];
    s += `<path d="M${fx} ${fy + 26} Q${fx + 4} ${fy + 8} ${fx} ${fy}" fill="none" stroke="#2e7d4f" stroke-width="4"/>
      <g fill="${c}">${[0, 72, 144, 216, 288].map(a =>
        `<circle cx="${fx + 9 * Math.cos(a * Math.PI / 180)}" cy="${fy + 9 * Math.sin(a * Math.PI / 180)}" r="8"/>`).join('')}</g>
      <circle cx="${fx}" cy="${fy}" r="6" fill="#ffc94d" ${thin}/>`;
  }
  return s;
}

/* ---------------- Station 01 · Mushroom Mailroom ---------------- */
function mushroomScene(alt, p) {
  const bowtie = alt ? '#ffc94d' : '#e63e52';
  const vaneFlip = alt ? -1 : 1;
  const potX = alt ? 508 : 292;
  return `
  <defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fe3d4"/><stop offset=".55" stop-color="#c9f2c0"/><stop offset="1" stop-color="#fdf3c9"/>
    </linearGradient>
    <linearGradient id="${p}cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff7a5c"/><stop offset="1" stop-color="#d93b4e"/>
    </linearGradient>
    <radialGradient id="${p}sun"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffc94d"/></radialGradient>
  </defs>
  <rect width="800" height="600" fill="url(#${p}sky)"/>
  <circle cx="96" cy="84" r="44" fill="url(#${p}sun)" ${line}/>
  <g fill="#ffffff" opacity=".92">
    <ellipse cx="238" cy="78" rx="62" ry="24"/><ellipse cx="282" cy="64" rx="42" ry="22"/>
    <ellipse cx="648" cy="66" rx="70" ry="25"/><ellipse cx="700" cy="52" rx="44" ry="21"/>
  </g>
  <path d="M0 392 Q180 318 380 378 T800 362 V600 H0Z" fill="#57b368"/>
  <path d="M0 452 Q240 398 480 440 T800 430 V600 H0Z" fill="#3d9b57"/>
  <path d="M330 600 Q386 512 400 462 Q414 512 470 600Z" fill="#e8cf9e"/>
  ${[70, 150, 700, 758].map(x => `<g><path d="M${x} 452 L${x + 26} 372 L${x + 52} 452Z" fill="#2e7d4f" ${line}/>
    <path d="M${x + 8} 410 L${x + 26} 348 L${x + 44} 410Z" fill="#35945e" ${line}/>
    <rect x="${x + 19}" y="448" width="14" height="30" fill="#8a5a2b" ${thin}/></g>`).join('')}
  <!-- mushroom post office -->
  <path d="M292 470 Q300 330 336 268 L464 268 Q500 330 508 470Z" fill="#fff1d6" ${line}/>
  <path d="M168 286 Q196 138 400 118 Q604 138 632 286 Q520 322 400 306 Q280 322 168 286Z" fill="url(#${p}cap)" ${line}/>
  <g fill="#fff6e3">
    <ellipse cx="292" cy="196" rx="42" ry="26"/><ellipse cx="452" cy="168" rx="52" ry="30"/>
    <ellipse cx="540" cy="238" rx="34" ry="21"/><ellipse cx="238" cy="252" rx="27" ry="17"/>
    <ellipse cx="378" cy="238" rx="24" ry="15"/>
    ${alt ? '<ellipse cx="585" cy="168" rx="30" ry="19"/>' : ''}
  </g>
  <g transform="translate(400 96) scale(${vaneFlip} 1)">
    <line x1="0" y1="34" x2="0" y2="-30" ${line}/>
    <path d="M-6 -30 L52 -18 L-6 -6Z" fill="#ffc94d" ${line}/>
    <circle cx="-16" cy="-18" r="10" fill="#2ec4b6" ${thin}/>
  </g>
  <rect x="356" y="368" width="88" height="104" rx="40" fill="#8a5a2b" ${line}/>
  <rect x="368" y="380" width="64" height="92" rx="30" fill="#a9713a"/>
  <circle cx="424" cy="428" r="7" fill="#ffc94d" ${thin}/>
  <g><circle cx="322" cy="330" r="27" fill="#bdeffc" ${line}/>
     <path d="M295 330 H349 M322 303 V357" ${thin}/></g>
  <g><circle cx="478" cy="330" r="27" fill="#ffe9a8" ${line}/>
     <path d="M451 330 H505 M478 303 V357" ${thin}/></g>
  <g transform="translate(618 308)">
    <rect x="-52" y="-44" width="104" height="88" rx="10" fill="#fffaf0" ${line}/>
    <rect x="-42" y="-34" width="84" height="68" rx="6" fill="none" stroke="#2ec4b6" stroke-width="3" stroke-dasharray="7 6"/>
    ${alt ? starShape(0, -2, 1.5, '#ffc94d') : heart(0, -4, 1.9, '#e63e52')}
    <path d="M-30 30 H30" ${thin}/>
  </g>
  <line x1="566" y1="352" x2="566" y2="452" ${line}/><line x1="670" y1="352" x2="670" y2="452" ${line}/>
  ${alt ? '' : lantern(118, 252, '#ffb35c', '#ffc94d')}
  ${lantern(682, 252, '#ff8fab', '#ff8fab')}
  <path d="M118 188 Q400 128 682 188" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
  <!-- mailbox -->
  <g><rect x="98" y="452" width="13" height="66" fill="#8a5a2b" ${thin}/>
    <path d="M58 452 V414 Q58 384 104 384 Q150 384 150 414 V452Z" fill="#3a86c8" ${line}/>
    <rect x="74" y="414" width="60" height="12" rx="6" fill="${INK}"/>
    ${alt
      ? '<path d="M140 428 L140 462 L172 462 L172 444 L140 444Z" fill="#e63e52" ' + thin + '/>'
      : '<path d="M140 428 L140 388 L174 388 L174 408 L140 408Z" fill="#e63e52" ' + thin + '/>'}
    ${envelope(104, 400, 44, -8, heart(0, 0, 0.7, '#e63e52'))}
  </g>
  <!-- frog postmaster -->
  <g>
    <ellipse cx="196" cy="522" rx="52" ry="42" fill="#57c96b" ${line}/>
    <circle cx="196" cy="466" r="40" fill="#6fd67e" ${line}/>
    <circle cx="176" cy="436" r="15" fill="#6fd67e" ${line}/><circle cx="216" cy="436" r="15" fill="#6fd67e" ${line}/>
    <g class="blink"><circle cx="176" cy="436" r="7" fill="${INK}"/><circle cx="216" cy="436" r="7" fill="${INK}"/></g>
    <path d="M172 478 Q196 494 220 478" fill="none" ${line}/>
    <circle cx="158" cy="472" r="9" fill="#ff9db0" opacity=".8"/><circle cx="234" cy="472" r="9" fill="#ff9db0" opacity=".8"/>
    <path d="M196 502 L162 486 L162 518Z M196 502 L230 486 L230 518Z" fill="${bowtie}" ${thin}/>
    <circle cx="196" cy="502" r="8" fill="${INK}"/>
    <path d="M150 512 Q116 528 104 508 M242 512 Q272 496 284 518" fill="none" ${line}/>
    ${envelope(288, 524, 52, 12, heart(0, 0, 0.8, '#e63e52'))}
    <ellipse cx="158" cy="562" rx="24" ry="10" fill="#57c96b" ${thin}/><ellipse cx="236" cy="562" rx="24" ry="10" fill="#57c96b" ${thin}/>
  </g>
  <!-- snail courier -->
  <g>
    <path d="M576 528 Q640 492 706 516 Q742 528 736 548 Q730 566 690 564 L596 564 Q566 552 576 528Z" fill="#ffd9a0" ${line}/>
    <circle cx="716" cy="506" r="21" fill="#ffd9a0" ${line}/>
    <path d="M706 490 Q696 462 682 458 M722 488 Q724 460 738 452" fill="none" ${line}/>
    <circle cx="680" cy="456" r="8" fill="#fff" ${thin}/><circle cx="740" cy="450" r="8" fill="#fff" ${thin}/>
    <circle cx="680" cy="456" r="3.5" fill="${INK}"/><circle cx="740" cy="450" r="3.5" fill="${INK}"/>
    <path d="M704 514 Q716 522 728 514" fill="none" ${thin}/>
    <circle cx="648" cy="478" r="56" fill="#ff8fab" ${line}/>
    ${alt
      ? '<path d="M648 478 m-40 0 a40 40 0 1 0 40 40 a28 28 0 1 1 -28 -28 a16 16 0 1 0 16 16" fill="none" stroke="#c94f7c" stroke-width="7"/>'
      : '<path d="M648 478 m40 0 a40 40 0 1 1 -40 40 a28 28 0 1 0 28 -28 a16 16 0 1 1 -16 16" fill="none" stroke="#c94f7c" stroke-width="7"/>'}
    ${envelope(648, 404, 58, -6, starShape(0, 0, 0.8, '#ffc94d'))}
  </g>
  <!-- flowerpot (moves) -->
  <g transform="translate(${potX} 528)">
    <path d="M-30 -6 H30 L22 40 H-22Z" fill="#d96f4e" ${line}/>
    <rect x="-34" y="-18" width="68" height="15" rx="5" fill="#b8502f" ${thin}/>
    ${flowers(-22, -42, 2, ['#ff8fab', '#ffc94d'])}
  </g>
  <!-- big leaf + ladybug -->
  <path d="M668 396 Q742 312 796 330 Q792 416 712 428 Q674 424 668 396Z" fill="#2e9e5b" ${line}/>
  <path d="M680 412 Q740 374 786 342" fill="none" stroke="#1f7040" stroke-width="5"/>
  ${alt ? `<g transform="translate(706 372) rotate(-24)">
      <ellipse rx="24" ry="19" fill="#e63e52" ${line}/><path d="M-24 0 H24" ${thin}/>
      <circle cx="-9" cy="-8" r="4.5" fill="${INK}"/><circle cx="8" cy="8" r="4.5" fill="${INK}"/><circle cx="10" cy="-9" r="3.5" fill="${INK}"/>
      <circle cx="24" cy="0" r="8" fill="${INK}"/></g>` : ''}
  ${flowers(36, 540, 4, ['#ff8fab', '#fff', '#ffc94d', '#c39bff'])}
  ${flowers(560, 556, 3, ['#fff', '#ff8fab', '#ffc94d'])}
  <g fill="#2e7d4f">${[0,1,2,3,4,5,6,7].map(i =>
    `<path d="M${60 + i * 96} 592 q5 -26 12 -34 q3 20 10 34Z"/>`).join('')}</g>`;
}

/* ---------------- Station 02 · Cloud Harbor ---------------- */
function cloudScene(alt, p) {
  const stripe = alt ? '#ff6b5e' : '#2ec4b6';
  const cloudX = alt ? 566 : 262;
  const hourAngle = alt ? 130 : 70;
  return `
  <defs>
    <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4aa8e0"/><stop offset=".6" stop-color="#8fd8f2"/><stop offset="1" stop-color="#ffe3c2"/>
    </linearGradient>
    <linearGradient id="${p}brass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd97a"/><stop offset="1" stop-color="#d9932c"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#${p}sky)"/>
  ${stars(26, 4242, 800, 200)}
  <g fill="#ffffff">
    <ellipse cx="${cloudX}" cy="84" rx="54" ry="22"/><ellipse cx="${cloudX + 34}" cy="70" rx="36" ry="19"/>
    <ellipse cx="96" cy="150" rx="58" ry="21" opacity=".9"/><ellipse cx="716" cy="118" rx="64" ry="23" opacity=".9"/>
    <ellipse cx="452" cy="52" rx="48" ry="17" opacity=".8"/>
  </g>
  <!-- mail balloon -->
  <g class="ambient">
    <path d="M168 52 Q248 52 248 138 Q248 206 196 238 L140 238 Q88 206 88 138 Q88 52 168 52Z" fill="#ff8fab" ${line}/>
    <path d="M138 58 Q118 140 140 238 L196 238 Q218 140 198 58 Q168 48 138 58Z" fill="${stripe}" ${line}/>
    <path d="M168 52 V238" stroke="${INK}" stroke-width="3" opacity=".35"/>
    <path d="M128 238 L146 282 M208 238 L190 282" ${thin}/>
    <rect x="138" y="282" width="60" height="42" rx="8" fill="#a9713a" ${line}/>
    ${envelope(168, 282, 46, -6, heart(0, 0, 0.7, '#e63e52'))}
    <circle cx="168" cy="150" r="21" fill="#fff6e3" ${thin}/>
    ${envelope(168, 150, 30, 0, heart(0, 0, 0.5, '#e63e52'))}
  </g>
  <!-- sorting station -->
  <path d="M300 470 L316 300 L488 300 L504 470Z" fill="#fdf0d5" ${line}/>
  <path d="M282 308 L402 218 L522 308Z" fill="#7a4fa3" ${line}/>
  <rect x="380" y="402" width="44" height="68" rx="20" fill="#8a5a2b" ${line}/>
  <circle cx="402" cy="232" r="40" fill="#fffaf0" ${line}/>
  <g stroke="${INK}" stroke-width="4">${[0,90,180,270].map(a =>
    `<line x1="${402 + 30 * Math.cos(a * Math.PI / 180)}" y1="${232 + 30 * Math.sin(a * Math.PI / 180)}"
           x2="${402 + 35 * Math.cos(a * Math.PI / 180)}" y2="${232 + 35 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g>
  <line x1="402" y1="232" x2="${402 + 22 * Math.cos(hourAngle * Math.PI / 180)}" y2="${232 + 22 * Math.sin(hourAngle * Math.PI / 180)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <line x1="402" y1="232" x2="402" y2="202" stroke="#e63e52" stroke-width="5" stroke-linecap="round"/>
  <circle cx="402" cy="232" r="6" fill="${INK}"/>
  <g transform="translate(528 168)">
    ${alt
      ? starShape(0, 0, 2.1, '#ffc94d') + '<circle r="15" fill="#ffdf8a" ' + thin + '/>'
      : '<path d="M20 -30 A36 36 0 1 0 20 30 A28 28 0 1 1 20 -30Z" fill="#ffc94d" ' + line + '/>'}
  </g>
  <rect x="330" y="330" width="52" height="44" rx="9" fill="#bdeffc" ${line}/>
  <path d="M356 330 V374 M330 352 H382" ${thin}/>
  <rect x="424" y="330" width="52" height="44" rx="9" fill="#ffe9a8" ${line}/>
  <path d="M450 330 V374 M424 352 H476" ${thin}/>
  <!-- brass pipes -->
  <path d="M462 470 V420 H512" fill="none" stroke="url(#${p}brass)" stroke-width="20"/>
  <path d="M462 470 V420 H512" fill="none" ${thin}/>
  ${alt ? '<path d="M512 420 V462 H548" fill="none" stroke="#e0a83c" stroke-width="20"/><path d="M512 420 V462 H548" fill="none" ' + thin + '/>' : ''}
  <circle cx="462" cy="420" r="15" fill="#d9932c" ${thin}/>
  <circle cx="340" cy="470" r="17" fill="#d9932c" ${thin}/>
  <path d="M340 470 H462" stroke="#e0a83c" stroke-width="16"/>
  <!-- hanging parcels -->
  <line x1="238" y1="392" x2="352" y2="392" ${thin}/>
  ${[[252, '#ff8fab'], [292, '#2ec4b6'], [332, '#ffc94d']].filter((_, i) => !(alt && i === 1)).map(([x, c]) =>
    `<g><line x1="${x}" y1="392" x2="${x}" y2="416" ${thin}/>
     <rect x="${x - 21}" y="416" width="42" height="40" rx="6" fill="${c}" ${line}/>
     <path d="M${x} 416 V456 M${x - 21} 436 H${x + 21}" ${thin}/></g>`).join('')}
  <!-- windsock -->
  <g><line x1="104" y1="268" x2="104" y2="452" ${line}/>
    ${alt
      ? '<path d="M104 300 L40 314 L40 340 L104 336Z" fill="#ff6b5e" ' + line + '/><path d="M78 306 L78 334" ' + thin + '/>'
      : '<path d="M104 300 L168 314 L168 340 L104 336Z" fill="#ff6b5e" ' + line + '/><path d="M130 306 L130 334" ' + thin + '/>'}
    <circle cx="104" cy="262" r="8" fill="#ffc94d" ${thin}/></g>
  <!-- owl captain -->
  <g>
    <ellipse cx="628" cy="404" rx="56" ry="66" fill="#8a5a8e" ${line}/>
    <ellipse cx="628" cy="424" rx="36" ry="44" fill="#f3e2ff"/>
    <path d="M584 356 Q628 322 672 356 L664 330 Q628 306 592 330Z" fill="#5b3a8e" ${line}/>
    <rect x="584" y="348" width="88" height="14" rx="7" fill="#ffc94d" ${thin}/>
    <circle cx="606" cy="382" r="17" fill="#fff" ${thin}/><circle cx="650" cy="382" r="17" fill="#fff" ${thin}/>
    <g class="blink"><circle cx="606" cy="384" r="7" fill="${INK}"/><circle cx="650" cy="384" r="7" fill="${INK}"/></g>
    ${alt ? '' : '<circle cx="650" cy="382" r="24" fill="none" stroke="#d9932c" stroke-width="5"/><path d="M668 400 Q682 440 672 472" fill="none" stroke="#d9932c" stroke-width="3.5"/>'}
    <path d="M618 398 L638 398 L628 412Z" fill="#ff9d5c" ${thin}/>
    <path d="M576 404 Q540 430 552 462 M680 404 Q716 430 704 462" fill="none" ${line}/>
    <path d="M604 472 h18 M638 472 h18" stroke="#ff9d5c" stroke-width="7" stroke-linecap="round"/>
    ${envelope(552, 470, 48, -14, starShape(0, 0, 0.7, '#ffc94d'))}
  </g>
  <!-- little airship -->
  <g>
    <ellipse cx="648" cy="500" rx="82" ry="32" fill="#3a86c8" ${line}/>
    <path d="M588 484 Q648 464 708 484" fill="none" stroke="#bdeffc" stroke-width="9"/>
    <rect x="614" y="522" width="68" height="26" rx="9" fill="#a9713a" ${line}/>
    <circle cx="632" cy="500" r="10" fill="#ffe9a8" ${thin}/><circle cx="660" cy="500" r="10" fill="#ffe9a8" ${thin}/>
    <g transform="translate(738 500)">
      <line x1="-14" y1="0" x2="0" y2="0" ${line}/>
      <ellipse cx="0" cy="-34" rx="11" ry="34" fill="#ffc94d" ${thin}/>
      ${alt ? '' : '<ellipse cx="-32" cy="10" rx="30" ry="10" fill="#ffc94d" ' + thin + '/>'}
      <ellipse cx="32" cy="10" rx="30" ry="10" fill="#ffc94d" ${thin}/>
      <circle r="10" fill="#d9932c" ${thin}/>
    </g>
  </g>
  <!-- anchor / key -->
  <g transform="translate(540 482)">
    <line x1="0" y1="-58" x2="0" y2="-24" ${thin}/>
    ${alt
      ? '<circle cx="0" cy="-6" r="17" fill="none" stroke="#d9932c" stroke-width="9"/><path d="M0 11 V44 M0 30 H20 M0 44 H16" stroke="#d9932c" stroke-width="9" fill="none" stroke-linecap="round"/>'
      : '<circle cx="0" cy="-14" r="11" fill="none" stroke="#5b6b8c" stroke-width="7"/><path d="M0 -3 V38 M-26 14 H26 M-30 22 Q-28 46 0 46 Q28 46 30 22 M-30 22 l-4 -14 M-30 22 l14 -2 M30 22 l4 -14 M30 22 l-14 -2" fill="none" stroke="#5b6b8c" stroke-width="8" stroke-linecap="round"/>'}
  </g>
  <!-- cloud sea -->
  <g fill="#ffffff">
    <ellipse cx="90" cy="566" rx="150" ry="46"/><ellipse cx="300" cy="586" rx="170" ry="48"/>
    <ellipse cx="520" cy="570" rx="160" ry="46"/><ellipse cx="720" cy="588" rx="150" ry="46"/>
    <ellipse cx="196" cy="540" rx="110" ry="34" opacity=".92"/><ellipse cx="612" cy="538" rx="104" ry="32" opacity=".92"/>
  </g>
  <path d="M120 470 q10 -12 22 0 q12 -12 22 0 M636 250 q9 -11 20 0 q11 -11 20 0" fill="none" ${thin}/>`;
}

/* ---------------- Station 03 · Midnight Reef Express ---------------- */
function reefScene(alt, p) {
  const hat = alt ? '#57c96b' : '#9b5de5';
  const starX = alt ? 150 : 462;
  return `
  <defs>
    <linearGradient id="${p}sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#123a6e"/><stop offset=".6" stop-color="#0d2a5c"/><stop offset="1" stop-color="#081c42"/>
    </linearGradient>
    <radialGradient id="${p}glow"><stop offset="0" stop-color="#aef7ff" stop-opacity=".85"/><stop offset="1" stop-color="#aef7ff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="800" height="600" fill="url(#${p}sea)"/>
  ${stars(34, 777, 800, 520, '#aef7ff')}
  <path d="M120 0 L210 0 L130 330 L60 330Z M330 0 L400 0 L350 300 L290 300Z M560 0 L650 0 L600 320 L520 320Z" fill="#aef7ff" opacity=".07"/>
  <g fill="none" stroke="#aef7ff" stroke-width="3" opacity=".65">
    ${[[70,150],[96,108],[700,96],[728,140],[420,90],[448,58],[300,300],[760,430],[52,420]].map(([x,y],i) =>
      `<circle cx="${x}" cy="${y}" r="${6 + (i % 3) * 4}"/>`).join('')}
  </g>
  <path d="M0 520 Q200 486 420 512 T800 504 V600 H0Z" fill="#e8cf9e"/>
  <path d="M0 548 Q260 522 520 542 T800 536 V600 H0Z" fill="#d9b878"/>
  <!-- nautilus post palace -->
  <g>
    <path d="M330 470 Q316 300 428 252 Q540 300 526 470Z" fill="#ffe3ec" ${line}/>
    <path d="M352 470 Q346 330 428 292 Q510 330 504 470" fill="none" stroke="#e58bb1" stroke-width="9"/>
    <path d="M378 470 Q376 362 428 336 Q480 362 478 470" fill="none" stroke="#e58bb1" stroke-width="7"/>
    <path d="M428 252 Q470 196 540 210 Q596 222 588 272 Q580 314 528 306" fill="none" stroke="#ffb3c9" stroke-width="26"/>
    <path d="M428 252 Q470 196 540 210 Q596 222 588 272 Q580 314 528 306" fill="none" ${thin}/>
    <rect x="398" y="398" width="60" height="72" rx="28" fill="#7a4fa3" ${line}/>
    <circle cx="428" cy="362" r="24" fill="#ffe9a8" ${line}/><path d="M404 362 H452 M428 338 V386" ${thin}/>
  </g>
  <!-- octopus clerk -->
  <g>
    <path d="M378 330 Q378 258 428 252 Q478 258 478 330 Q478 362 452 356 Q446 384 428 366 Q410 384 404 356 Q378 362 378 330Z" fill="#ff8fab" ${line}/>
    <path d="M392 252 Q428 214 464 252Z" fill="${hat}" ${line}/>
    <rect x="386" y="246" width="84" height="15" rx="7" fill="#ffc94d" ${thin}/>
    <circle cx="408" cy="306" r="13" fill="#fff" ${thin}/><circle cx="448" cy="306" r="13" fill="#fff" ${thin}/>
    <g class="blink"><circle cx="408" cy="308" r="6" fill="${INK}"/><circle cx="448" cy="308" r="6" fill="${INK}"/></g>
    <path d="M414 332 Q428 342 442 332" fill="none" ${thin}/>
    <circle cx="390" cy="326" r="8" fill="#ff6b8a" opacity=".75"/><circle cx="466" cy="326" r="8" fill="#ff6b8a" opacity=".75"/>
    <path d="M382 344 Q338 366 330 404 M474 344 Q516 360 524 398" fill="none" stroke="#ff8fab" stroke-width="17" stroke-linecap="round"/>
    ${envelope(522, 414, 64, 8, alt ? heart(0, 0, 1, '#e63e52') : '<rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" fill="#2ec4b6" ' + thin + '/>')}
  </g>
  <!-- submarine -->
  <g>
    <path d="M76 424 Q76 376 150 372 L252 372 Q316 376 316 424 Q316 472 252 476 L150 476 Q76 472 76 424Z" fill="#ffc94d" ${line}/>
    <path d="M150 372 Q156 336 196 336 Q236 336 242 372" fill="#f5a623" ${line}/>
    <line x1="196" y1="336" x2="196" y2="308" ${line}/><circle cx="196" cy="302" r="9" fill="#ff6b5e" ${thin}/>
    <path d="M76 424 L38 392 L38 456Z" fill="#f5a623" ${line}/>
    ${[128, 176, 224, 268].filter((_, i) => !(alt && i === 3)).map(x =>
      `<circle cx="${x}" cy="424" r="17" fill="#bdeffc" ${line}/><circle cx="${x - 5}" cy="418" r="5" fill="#fff"/>`).join('')}
    <path d="M96 456 Q196 478 296 456" fill="none" stroke="#d9932c" stroke-width="8"/>
    ${envelope(196, 356, 40, -4, heart(0, 0, 0.6, '#e63e52'))}
  </g>
  <!-- jellyfish lamp -->
  <g class="ambient">
    <circle cx="656" cy="168" r="86" fill="url(#${p}glow)"/>
    <path d="M600 176 Q600 108 656 108 Q712 108 712 176 Q684 196 656 182 Q628 196 600 176Z" fill="#c39bff" ${line}/>
    <circle cx="634" cy="146" r="9" fill="#e6d4ff"/><circle cx="678" cy="138" r="7" fill="#e6d4ff"/>
    <g fill="none" stroke="#c39bff" stroke-width="8" stroke-linecap="round">
      <path d="M616 188 Q606 232 620 268"/><path d="M640 192 Q634 244 646 282"/>
      ${alt ? '' : '<path d="M664 192 Q670 244 658 282"/>'}
      <path d="M690 188 Q700 232 686 268"/>
    </g>
    <circle cx="642" cy="160" r="5" fill="${INK}"/><circle cx="670" cy="160" r="5" fill="${INK}"/>
    <path d="M646 172 Q656 179 666 172" fill="none" ${thin}/>
  </g>
  <!-- seahorse -->
  <g transform="translate(118 292) scale(${alt ? -1 : 1} 1)">
    <path d="M-8 -64 Q34 -70 36 -34 Q37 -12 16 -4 Q40 14 34 44 Q28 76 -8 78 Q-38 78 -36 52 Q-34 30 -12 34 Q4 37 2 52" fill="none" stroke="#ffb35c" stroke-width="27" stroke-linecap="round"/>
    <path d="M-8 -64 Q34 -70 36 -34 Q37 -12 16 -4 Q40 14 34 44 Q28 76 -8 78 Q-38 78 -36 52 Q-34 30 -12 34 Q4 37 2 52" fill="none" ${thin}/>
    <path d="M28 -52 L58 -44 L30 -32Z" fill="#ff8fab" ${thin}/>
    <circle cx="16" cy="-52" r="6" fill="${INK}"/>
    <path d="M-22 -18 Q-52 -34 -46 -62 Q-24 -52 -14 -30Z" fill="#2ec4b6" ${thin}/>
    ${envelope(-6, 8, 44, -10, starShape(0, 0, 0.65, '#ffc94d'))}
  </g>
  <!-- glow mushrooms -->
  ${[[262, '#57e6e6'], [306, '#57e6e6']].map(([x, c], i) => `
    <g><circle cx="${x}" cy="196" r="52" fill="url(#${p}glow)"/>
    <path d="M${x - 34} 206 Q${x} 158 ${x + 34} 206Z" fill="${alt && i === 0 ? '#ff8fab' : c}" ${line}/>
    <rect x="${x - 10}" y="204" width="20" height="34" rx="8" fill="#e6fbff" ${thin}/>
    <circle cx="${x - 13}" cy="188" r="6" fill="#fff"/><circle cx="${x + 14}" cy="182" r="5" fill="#fff"/></g>`).join('')}
  <ellipse cx="284" cy="248" rx="86" ry="20" fill="#5b6b8c" ${line}/>
  <!-- pressure gauge -->
  <g><circle cx="704" cy="332" r="38" fill="#fffaf0" ${line}/>
    <g stroke="${INK}" stroke-width="3.5">${[-120,-60,0,60,120].map(a =>
      `<line x1="${704 + 27 * Math.cos((a - 90) * Math.PI / 180)}" y1="${332 + 27 * Math.sin((a - 90) * Math.PI / 180)}"
             x2="${704 + 32 * Math.cos((a - 90) * Math.PI / 180)}" y2="${332 + 32 * Math.sin((a - 90) * Math.PI / 180)}"/>`).join('')}</g>
    <line x1="704" y1="332" x2="${704 + 24 * Math.cos((alt ? 40 : -140) * Math.PI / 180)}" y2="${332 + 24 * Math.sin((alt ? 40 : -140) * Math.PI / 180)}" stroke="#e63e52" stroke-width="6" stroke-linecap="round"/>
    <circle cx="704" cy="332" r="6" fill="${INK}"/>
    <path d="M704 370 V420 H660" fill="none" stroke="#d9932c" stroke-width="13"/></g>
  <!-- treasure chest -->
  <g transform="translate(616 500)">
    ${alt
      ? '<path d="M-58 6 Q-58 -38 0 -38 Q58 -38 58 6Z" fill="#a9713a" ' + line + '/>'
      : '<path d="M-58 2 L-76 -52 Q-40 -74 8 -58 L2 2Z" fill="#a9713a" ' + line + '/><g fill="#ffc94d"><circle cx="-26" cy="-16" r="13"/><circle cx="2" cy="-24" r="15"/><circle cx="30" cy="-14" r="12"/></g>'}
    <rect x="-58" y="2" width="116" height="52" rx="8" fill="#8a5a2b" ${line}/>
    <path d="M-58 22 H58 M-20 2 V54 M20 2 V54" ${thin}/>
    <rect x="-13" y="-4" width="26" height="30" rx="6" fill="#ffc94d" ${thin}/><circle cx="0" cy="10" r="5" fill="${INK}"/>
  </g>
  <!-- clam + pearl -->
  <g transform="translate(332 518)">
    <path d="M-52 22 Q-58 -26 0 -30 Q58 -26 52 22 Q26 40 0 40 Q-26 40 -52 22Z" fill="#c39bff" ${line}/>
    <path d="M-52 22 Q0 -2 52 22" fill="#e6d4ff" ${thin}/>
    ${alt ? '' : '<circle cx="0" cy="2" r="17" fill="#fff" ' + thin + '/><circle cx="-6" cy="-4" r="5" fill="#ffe3ec"/>'}
  </g>
  <!-- coral -->
  <g fill="none" stroke="#ff6b8a" stroke-width="17" stroke-linecap="round">
    <path d="M92 540 V462 M92 500 L58 468 M92 486 L126 452"/>
    ${alt ? '<path d="M126 452 L118 416 M126 452 L152 428"/>' : ''}
  </g>
  <g fill="none" stroke="#ff9db0" stroke-width="7" stroke-linecap="round"><path d="M92 532 V470"/></g>
  <g fill="none" stroke="#2ec4b6" stroke-width="13" stroke-linecap="round">
    <path d="M716 548 V486 M716 516 L748 492 M716 502 L688 476"/></g>
  <path d="M40 560 Q30 500 48 462 Q62 506 54 560Z M756 566 Q746 514 762 482 Q774 522 768 566Z" fill="#2e9e5b" ${thin}/>
  <!-- starfish (moves) -->
  <g transform="translate(${starX} 544)">${starShape(0, 0, 1.7, '#ff9d5c')}
    <circle cx="-7" cy="-3" r="3" fill="${INK}"/><circle cx="7" cy="-3" r="3" fill="${INK}"/>
    <path d="M-6 6 Q0 11 6 6" fill="none" ${thin}/></g>
  <g fill="#ff8fab">${[[206,556],[556,562],[420,574]].map(([x,y]) =>
    `<path d="M${x} ${y} q14 -18 28 0 q-14 8 -28 0Z" ${thin}/>`).join('')}</g>`;
}

const SCENES = { mushroom: mushroomScene, cloud: cloudScene, reef: reefScene };

export function sceneSVG(levelId, alt, prefix) {
  return `<svg viewBox="0 0 800 600" role="img" aria-label="spot the difference scene">
    ${SCENES[levelId](alt, prefix)}
    <g class="fx-layer"></g>
  </svg>`;
}
