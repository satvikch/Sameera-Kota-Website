import React from 'react';

// What each kind of surgery looks like, drawn for this site. 500 x 560, coloured
// by the palette (see "Surgery drawing" in site.css). Gallbladder surgery stands in
// for open and keyhole; a varicose vein stands in for laser.
export type Mode = 'open' | 'keyhole' | 'laser';
const n = (v: number) => Math.round(v * 10) / 10;

/** A long instrument from its opening (x, y) out to its handle. */
const Tool: React.FC<{ x: number; y: number; to: [number, number]; reach: [number, number] }> = ({ x, y, to, reach }) => {
  const [hx, hy] = to; const len = Math.hypot(hx - x, hy - y); const ux = (hx - x) / len, uy = (hy - y) / len;
  const ring = (side: number) => <ellipse className="ln" cx={n(hx + ux * 15 - uy * side * 10)} cy={n(hy + uy * 15 + ux * side * 10)} rx="9" ry="9" />;
  return (
    <g>
      <path className="reach" d={`M${x} ${y}L${reach[0]} ${reach[1]}`} />
      <path className="rod" d={`M${x} ${y}L${hx} ${hy}`} /><path className="rod-in" d={`M${x} ${y}L${hx} ${hy}`} />
      {ring(1)}{ring(-1)}
      <path className="port" d={`M${n(x + ux * 7 - uy * 11)} ${n(y + uy * 7 + ux * 11)}L${n(x + ux * 7 + uy * 11)} ${n(y + uy * 7 - ux * 11)}`} />
      <circle className="hole" cx={x} cy={y} r="5" />
    </g>
  );
};
const Label: React.FC<{ x: number; y: number; end?: boolean; mid?: boolean; line?: string; children: string[] }> = ({ x, y, end, mid, line, children }) => (
  <g>
    {line && <path className="lead" d={line} />}
    <text className="lb" x={x} y={y} textAnchor={end ? 'end' : mid ? 'middle' : 'start'}>{children.map((t, i) => <tspan key={t} x={x} dy={i ? 25 : 0}>{t}</tspan>)}</text>
  </g>
);
const Liver = <path className="org" d="M184 262C200 238 268 236 290 250C288 272 256 284 226 290C200 296 182 288 184 262Z" />;
const Gall = <><path className="gall" d="M240 270C232 280 216 290 214 306C213 319 226 325 236 317C247 308 243 292 251 277Z" /><circle className="stone" cx="225" cy="309" r="4" /><circle className="stone" cx="234" cy="303" r="3.4" /></>;

const Patient = (
  <g>
    <rect className="pil" x="158" y="8" width="184" height="112" rx="34" />
    <path className="arm" d="M176 160C156 210 152 300 150 420M324 160C344 210 348 300 350 420" /><path className="arm-in" d="M176 160C156 210 152 300 150 420M324 160C344 210 348 300 350 420" />
    <path className="skin" d="M174 150C176 220 178 250 172 300C168 340 166 380 168 430H332C334 380 332 340 328 300C322 250 324 220 326 150Z" />
    <path className="skin" d="M232 104V134H268V104Z" />
    <ellipse className="skin" cx="205" cy="76" rx="8" ry="11" /><ellipse className="skin" cx="295" cy="76" rx="8" ry="11" />
    <path className="skin" d="M206 62C206 30 294 30 294 62C296 96 276 120 250 120S204 96 206 62Z" />
    <path className="cloth" d="M200 58C196 18 224 10 250 10S304 18 300 58C270 48 230 48 200 58Z" /><path className="ln" d="M228 49C226 34 230 22 238 13M272 49C274 34 270 22 262 13" />
    <path className="ln" d="M222 78q8 7 16 0M262 78q8 7 16 0M239 99q11 9 22 0" />
    <path className="cloth" d="M220 126C202 140 172 138 158 162L144 226C152 234 166 236 176 232C224 244 276 244 324 232C334 236 348 234 356 226L342 162C328 138 298 140 280 126C268 146 232 146 220 126Z" />
    <path className="ln" d="M176 232C176 210 174 196 178 184M324 232C324 210 326 196 322 184" />
    <path className="ln" d="M243 358q7 7 14 0" />
    <path className="cloth sheet" d="M118 424C170 404 330 404 382 424L394 552H106Z" /><path className="ln" d="M120 440C172 422 328 422 380 440" />
  </g>
);

const LEG = 'M172 8C172 110 192 190 196 250C180 300 186 380 208 446C214 474 212 490 206 508C202 526 212 534 226 534H330C350 534 350 514 330 508C296 500 268 484 264 456C268 390 302 340 290 270C288 220 316 120 320 8Z';

export const SurgeryArt: React.FC<{ mode: Mode; label: string }> = ({ mode, label }) => (
  <svg viewBox="0 0 500 560" className="sx" role="img" aria-label={label}>
    <g className="mode" data-on={mode !== 'laser'}>{Patient}</g>

    <g className="mode" data-on={mode === 'open'}>
      <clipPath id="wound"><path d="M182 330C194 278 236 246 296 246C292 296 240 332 182 330Z" /></clipPath>
      <g clipPath="url(#wound)"><rect className="deep-in" x="170" y="230" width="140" height="110" />{Liver}{Gall}</g>
      <path className="edge" d="M182 330C194 278 236 246 296 246C292 296 240 332 182 330Z" />
      <g className="slide" style={{ '--dx': '-22px', '--dy': '-16px' } as React.CSSProperties}><path className="rod" d="M216 278L206 266L108 206" /><path className="rod-in" d="M216 278L206 266L108 206" /></g>
      <g className="slide" style={{ '--dx': '22px', '--dy': '18px' } as React.CSSProperties}><path className="rod" d="M256 302L266 314L392 372" /><path className="rod-in" d="M256 302L266 314L392 372" /></g>
      <Label x={0} y={176}>{['Held open', 'to work']}</Label>
      <Label x={500} y={262} end line="M380 256L300 252">{['One long', 'opening']}</Label>
      <Label x={250} y={500} mid>{['Closed with stitches']}</Label>
    </g>

    <g className="mode" data-on={mode === 'keyhole'}>
      <g className="ghost">{Liver}{Gall}</g>
      <g className="slide" style={{ '--dx': '-24px', '--dy': '-8px' } as React.CSSProperties}><Tool x={190} y={322} to={[84, 268]} reach={[214, 312]} /><Tool x={198} y={366} to={[86, 398]} reach={[222, 322]} /></g>
      <g className="slide" style={{ '--dx': '20px', '--dy': '-18px' } as React.CSSProperties}><Tool x={272} y={264} to={[392, 206]} reach={[246, 284]} /></g>
      <g className="slide" style={{ '--dx': '16px', '--dy': '16px' } as React.CSSProperties}>
        <path className="beam" d="M250 352L206 296L254 276Z" />
        <path className="wire" d="M346 444C430 480 476 400 482 300C486 230 488 170 486 108" />
        <path className="rod" d="M250 352L326 428" /><path className="rod-in" d="M250 352L326 428" />
        <rect className="cloth" x="-22" y="-12" width="44" height="24" rx="7" transform="translate(338 440) rotate(45)" />
        <path className="port" d="M263 349L247 365" /><circle className="hole" cx="250" cy="352" r="5" />
      </g>
      <g>
        <rect className="scr" x="374" y="8" width="122" height="98" rx="14" /><circle className="scr-in" cx="435" cy="57" r="40" />
        <g transform="translate(435 57) scale(1.25) translate(-231 -298)">{Gall}</g>
        <path className="rod" d="M398 40L418 54M470 34L452 48" /><path className="rod-in" d="M398 40L418 54M470 34L452 48" />
      </g>
      <Label x={0} y={210}>{['Fine', 'instruments']}</Label>
      <Label x={472} y={134} end>{['Her view']}</Label>
      <Label x={404} y={470}>{['Camera']}</Label>
      <Label x={250} y={522} mid>{['Openings under 1 cm']}</Label>
    </g>

    <g className="mode" data-on={mode === 'laser'}>
      <path className="skin" d={LEG} />
      <path className="ln soft" d="M214 262q14-12 30-4M330 534q-4-10-14-12M314 534q-4-9-12-11" />
      <path className="vein" d="M234 452C256 414 216 388 238 346C262 312 232 296 244 262" /><path className="vein-in" d="M234 452C256 414 216 388 238 346C262 312 232 296 244 262" />
      <path className="vein" d="M244 262C246 210 262 176 258 138" /><path className="vein-in" d="M244 262C246 210 262 176 258 138" />
      <path className="shut" d="M258 128C252 90 260 50 258 10" />
      <g className="slide" style={{ '--dx': '18px', '--dy': '14px' } as React.CSSProperties}>
        <path className="fibre" d="M258 138C262 176 246 210 244 262C250 300 340 330 398 292" />
        <circle className="glow" cx="258" cy="136" r="21" /><circle className="tip" cx="258" cy="136" r="7" />
      </g>
      <circle className="hole" cx="245" cy="268" r="6" />
      <rect className="cloth" x="384" y="240" width="104" height="92" rx="16" /><rect className="scr-in" x="398" y="254" width="76" height="36" rx="8" /><path className="ln" d="M408 272h12l6-9 8 18 6-9h22" /><circle className="tip" cx="410" cy="312" r="6" /><path className="ln" d="M430 312h38" />
      <Label x={352} y={62} line="M344 56L266 56">{['Vein sealed', 'from inside']}</Label>
      <Label x={352} y={144} line="M344 138L284 137">{['Laser tip']}</Label>
      <Label x={0} y={262} line="M112 268L234 268">{['A needle', 'puncture']}</Label>
      <Label x={0} y={392} line="M130 392L224 396">{['The bulging', 'vein']}</Label>
      <Label x={436} y={362} mid>{['Laser']}</Label>
    </g>
  </svg>
);
