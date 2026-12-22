import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import { assetUrl } from '../ui/asset';
import { Art } from '../core/Art';
import { TANGLE } from '../core/drawings';
import { afterHello } from '../core/hello';
import { onScrollFrame } from '../core/scroll';
import { Pen } from '../core/Type';
import { Count, Roll } from '../core/Roll';
import { W } from '../core/Type';

const { practice } = site.doctor;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const STOPS = [
  { art: 'cup', text: 'First, a proper chat' },
  { art: 'plaster', text: 'Laser or keyhole, if it fits' },
  { art: 'shoe', text: 'A check-up within 10 days' },
] as const;
// Where each stop sits on the photo: share of the width, share of the clear height.
const AT_WIDE = [[0.035, 0.12], [0.2, 0.4], [0.045, 0.69]];
const AT_TALL = [[0.05, 0.05], [0.12, 0.2], [0.05, 0.35]];

/**
 * A window in the headline opens into the theatre as you scroll, while the
 * knotted thread beside "worry" is pulled straight. Without scripts, or with
 * reduced motion, the same content reads as an ordinary page (see site.css).
 */
export const Hero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // Pinned only with motion allowed and enough height; follows a phone being turned.
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px)');
    const set = () => setPinned(m.matches);
    set(); m.addEventListener('change', set);
    return () => m.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const stage = root.current as unknown as HTMLElement;
    const q = <T extends Element>(s: string) => stage.querySelector(s) as T;
    const pin = q<HTMLElement>('.pin'); const slot = q<HTMLElement>('.slot'); const win = q<HTMLElement>('.win');
    const ph = q<HTMLElement>('.ph'); const end = q<HTMLElement>('.end'); const thread = q<SVGPathElement>('.tangle path');
    const foot = q<HTMLElement>('.hero-foot'); const cue = q<HTMLElement>('.cue'); const route = q<SVGPathElement>('.route'); const hide = q<SVGPathElement>('.route-mask'); const chart = q<SVGElement>('.stops > svg');
    const lines = Array.from(stage.querySelectorAll<HTMLElement>('.hero-l'));
    const stops = Array.from(stage.querySelectorAll<HTMLElement>('.stop'));
    // Fewer points on phones: the path is rebuilt on every frame until the thread is straight.
    const N = window.innerWidth < 900 ? 70 : 150;
    const total = thread.getTotalLength();
    const knot = Array.from({ length: N + 1 }, (_, i) => thread.getPointAtLength((total * i) / N));
    let W = 0, H = 0, wide = 0, top = 0, routeLen = 1, small = false, p = 0, hover = 0, intro = 0, frame = 0, from0 = 0, run = 1, last = '';
    let s = { x: 0, y: 0, w: 0, h: 0 }, F = s, A = { x: 0, y: 0 }, B = { x: 0, y: 0, z: 1 };

    const draw = () => {
      const e = ease(clamp(p / 0.62));
      const x = mix(s.x, F.x, e), y = mix(s.y, F.y, e), w = mix(s.w, F.w, e), h = mix(s.h, F.h, e);
      win.style.clipPath = `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px round ${mix(s.h / 2, 28, e)}px)`;
      ph.style.transform = `translate(${mix(B.x, A.x, e)}px,${mix(B.y, A.y, e)}px) scale(${mix(B.z, 1, e)})`;
      lines.forEach((l, i) => {
        l.style.transform = `translate3d(${i === 1 ? W * 0.5 * e : i === 0 ? -W * 0.35 * e : 0}px,${(i - 1) * H * 0.42 * e}px,0)`;
        l.style.opacity = String(1 - clamp((p - 0.28) / 0.2));
      });
      foot.style.opacity = String(1 - clamp((p - 0.06) / 0.14));
      // The scroll cue leaves on the first scroll and stays gone.
      if (p > 0.03) cue.classList.add('gone');
      const t = ease(clamp((p - 0.52) / 0.2));
      end.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
      end.inert = t < 0.5;
      const r = clamp((p - 0.62) / 0.26);
      hide.style.strokeDashoffset = String(routeLen * (1 - r));
      chart.style.visibility = r > 0 ? 'visible' : 'hidden';
      stops.forEach((el, i) => {
        const k = ease(clamp((r - i * 0.34) / 0.24));
        el.style.opacity = String(k);
        // Fully hidden, not just faint, so nothing is left behind when scrolling back up.
        el.style.visibility = k > 0.01 ? 'visible' : 'hidden';
        el.style.transform = `translateY(${(1 - k) * 18}px) rotate(${[-2, 1.5, -1][i]}deg)`;
      });
      // The thread: knotted at rest, straight by the time the photo is open.
      const u = ease(clamp(Math.max(p / 0.3, hover)));
      const shown = Math.round(N * intro);
      let d = '';
      for (let i = 0; i <= shown; i++) {
        d += `${i ? 'L' : 'M'}${mix(knot[i].x, 6 + (198 * i) / N, u).toFixed(1)} ${mix(knot[i].y, 48, u).toFixed(1)}`;
      }
      if (d !== last) { last = d; thread.setAttribute('d', d || 'M6 62'); }
    };

    const size = () => {
      wide = window.innerWidth;
      small = wide < 900;
      from0 = stage.offsetTop; run = stage.offsetHeight - pin.offsetHeight;
      W = pin.clientWidth; H = pin.clientHeight; top = parseFloat(getComputedStyle(pin).top) || 0;
      lines.forEach((l) => { l.style.transform = ''; });
      const o = pin.getBoundingClientRect(), b = slot.getBoundingClientRect();
      s = { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height };
      const g = small ? 12 : 16;
      F = { x: g, y: 0, w: W - 2 * g, h: small ? H - end.offsetHeight : H - g };
      const ar = small ? 1130 / 1300 : 1728 / 1330, fx = small ? 0.53 : 0.6, fy = small ? 0.68 : 0.7;
      const w = Math.max(F.w, F.h * ar) * (small ? 1 : 1.17), h = w / ar;
      ph.style.width = `${w}px`; ph.style.height = `${h}px`;
      A = { x: clamp(F.x + F.w * (small ? 0.5 : 0.7) - fx * w, F.x + F.w - w, F.x), y: clamp(F.y + F.h * (small ? 0.72 : 0.56) - fy * h, F.y + F.h - h, F.y) };
      // Phones: no zoom. Safari redraws a scaled photo at full sharpness on every frame, which made the opening stutter.
      const z = small ? 1 : (s.w * 1.45) / w;
      B = { x: s.x + s.w / 2 - fx * w * z, y: s.y + s.h / 2 - fy * h * z, z };
      const clear = small ? F.h : F.h - end.offsetHeight + 16;
      const spots = (small ? AT_TALL : AT_WIDE).map(([a, c]) => [F.x + F.w * a, F.y + clear * c]);
      stops.forEach((el, i) => { el.style.left = `${spots[i][0]}px`; el.style.top = `${spots[i][1]}px`; });
      // Too little photo to share on very short screens.
      q<HTMLElement>('.stops').style.display = F.h < 330 ? 'none' : '';
      const mid = stops.map((el, i) => [spots[i][0] + el.offsetWidth / 2, spots[i][1] + el.offsetHeight / 2]);
      const [a, c, k] = mid;
      const bend = small ? 40 : 120;
      const path = `M${a[0]} ${a[1]}C${a[0] + bend * 2.4} ${a[1] - 10} ${c[0] + bend * 1.6} ${c[1] - 60} ${c[0]} ${c[1]}S${k[0] - bend * 0.9} ${k[1] - 50} ${k[0]} ${k[1]}`;
      route.setAttribute('d', path); hide.setAttribute('d', path);
      routeLen = route.getTotalLength();
      hide.style.strokeDasharray = `${routeLen}`;
      win.style.visibility = 'visible';
      slot.style.background = 'none';
      draw();
    };

    // Touch screens: Safari scrolls on its own and reports it late and in bursts, so following the scroll
    // exactly made the opening jump. There the picture glides towards the scroll position instead.
    const glide = window.matchMedia('(pointer: coarse)').matches;
    let goal = 0, gliding = 0, then = 0, first = true;
    const follow = (now: number) => {
      const k = 1 - Math.exp(-(now - (then || now - 16)) / 70);
      then = now; p += (goal - p) * k;
      if (Math.abs(goal - p) < 0.0006) { p = goal; gliding = 0; then = 0; } else gliding = requestAnimationFrame(follow);
      draw();
    };
    const onScroll = () => {
      const to = clamp((window.scrollY - from0 + top) / run);
      if (glide && !first) { goal = to; if (!gliding) gliding = requestAnimationFrame(follow); return; }
      first = false; goal = to;
      if (to === p) return;
      p = to; draw();
    };
    // One short entrance and a hover response; both stop as soon as they land.
    let from = performance.now(), want = 0, ready = false;
    const tick = (now: number) => {
      intro = ease(clamp((now - from) / 1500));
      hover += (want - hover) * 0.09;
      const busy = intro < 1 || Math.abs(want - hover) > 0.004;
      if (!busy) hover = want;
      draw();
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!frame && ready) frame = requestAnimationFrame(tick); };
    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') { want = 1; wake(); } };
    const out = () => { want = 0; wake(); };
    const word = lines[0];
    word.addEventListener('pointerenter', over); word.addEventListener('pointerleave', out);

    size(); onScroll(); draw();
    const cancel = afterHello(() => { ready = true; from = performance.now(); wake(); cue.classList.add('on'); });
    let live = true;
    document.fonts.ready.then(() => { if (live) size(); });
    // A phone's address bar hiding fires resize with only the height changed; the pinned layout uses svh and doesn't move.
    const resize = () => { if (window.innerWidth !== wide) size(); };
    window.addEventListener('resize', resize);
    const off = onScrollFrame(onScroll);
    const seen = new IntersectionObserver(([e]) => document.documentElement.classList.toggle('in-hero', e.isIntersecting));
    seen.observe(stage);
    return () => {
      live = false; cancel();
      cancelAnimationFrame(frame); cancelAnimationFrame(gliding);
      word.removeEventListener('pointerenter', over); word.removeEventListener('pointerleave', out);
      window.removeEventListener('resize', resize);
      off(); seen.disconnect(); document.documentElement.classList.remove('in-hero');
      // Hand the plain layout back untouched.
      [win, ph, end, foot, ...lines, ...stops, chart as unknown as HTMLElement].forEach((el) => el.removeAttribute('style'));
      slot.style.background = ''; end.inert = false; cue.classList.remove('on', 'gone');
    };
  }, [pinned]);

  return (
    <section ref={root} className="stage">
      <div className="pin">
        <div className="wrap hero-in">
          <h1 className="hero-t rise now" aria-label="Big worry, tiny cut, big relief">
            <span className="hero-l l1"><span><W n={0}>Big</W> <W n={1}>worry,</W></span>{' '}
              <svg className="tangle" viewBox="0 0 210 90" aria-hidden="true"><path d={TANGLE} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2.5 }} /></svg>
            </span>
            <span className="hero-l l2"><span className="slot" aria-hidden="true" style={Object.fromEntries(['w-blue', 'w-green', 'm-blue', 'm-green'].map((k) => [`--${k}`, `url(${assetUrl(`/img/theatre-${k}.webp`)})`])) as React.CSSProperties} /><span><em className="tiny"><W n={2}>tiny</W></em>{' '}<W n={3}>cut,</W></span></span>
            <span className="hero-l l3"><span>{' '}<em><W n={4}>big</W> <W n={5}>relief</W></em></span></span>
          </h1>
          <div className="hero-foot">
            <div className="hero-side">
              <p className="hero-name"><Pen>Dr. Sameera K</Pen><Art name="doctor" size={62} /></p>
              <p className="hero-role">Laparoscopic & laser surgeon</p>
              <p>A woman surgeon who explains it first. In Kothapet, Hyderabad.</p>
            </div>
            <a href={practice.reviewsUrl} target="_blank" rel="noopener noreferrer" className="rating">
              <b><Count now>{practice.googleRating}</Count></b>
              <span><span aria-hidden="true">★★★★★</span><br /><span className="a">{practice.googleReviewCount} Google reviews</span></span>
            </a>
          </div>
        </div>
        <div className="win">
          <div className="ph">
            {/* Tint is baked into the files (see design/README.md): blending it live made scrolling stutter. */}
            {(['blue', 'green'] as const).map((c) => (
              <picture key={c} className={`of-${c}`}>
                <source width={900} height={1035} media="(max-width: 899px)" srcSet={assetUrl(`/img/theatre-m-${c}.webp`)} />
                <img src={assetUrl(`/img/theatre-w-${c}.webp`)} width={1728} height={1330} alt="Dr. Sameera K at work beneath the theatre lamp" {...(c === 'blue' ? { fetchPriority: 'high' } : { loading: 'lazy' })} />
              </picture>
            ))}
          </div>
        </div>
        <div className="stops" aria-hidden="true">
          <svg>
            <mask id="route-m" maskUnits="userSpaceOnUse" x="0" y="0" width="4000" height="4000"><path className="route-mask" style={{ strokeDasharray: 1, strokeWidth: 12 }} /></mask>
            <g mask="url(#route-m)"><path className="route" /></g>
          </svg>
          {STOPS.map((x) => <span key={x.art} className="stop"><Art name={x.art} size={46} />{x.text}</span>)}
        </div>
        {/* Only shown while the hero is pinned (site.css): elsewhere the page scrolls as normal. */}
        <p className="cue" aria-hidden="true">
          <svg viewBox="0 0 16 48"><path d="M8 2C2 10 14 16 8 24S2 38 8 46" /></svg>
          <span>Scroll to see inside</span>
        </p>
        <div className="end">
          <h2 className="h1 end-t">Nervous is normal. <em>Bring it along.</em></h2>
          <p className="lede mt-4 max-w-[31rem] lg:mb-6">You get a proper conversation before you get a plan. And if you don’t need surgery, she’ll be the first to say so.</p>
          <div className="flex flex-wrap gap-3 max-lg:!hidden">
            <Link to="/contact" className="btn"><Roll>Book a visit</Roll></Link>
            <a href={`tel:${practice.phone}`} className="btn quiet">{practice.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  );
};
