import { ART, BOBBIN, HELLO, type ArtName } from './drawings';

// The opening screen, written into index.html at build so it paints before any
// script. Timing is all CSS (see "Opening screen" in site.css); it can never trap
// a reader. The fan of cards behind a framed cell follows the idea of 21st.dev's
// Guideline Fan Preloader (@kedhareswer), redrawn small with our own pictures.
const FAN: [ArtName, number][] = [['cushion', -3], ['pear', -2], ['mesh', -1], ['butterfly', 1], ['foot', 2], ['leg', 3]];

export const loaderHtml = `<div id="hello" aria-hidden="true"><div class="in"><i class="g gx"></i><i class="g gx g2"></i><i class="g gy"></i><i class="g gy g2"></i><div class="fan">${FAN.map(
  ([a, x]) => `<div class="fc" style="--x:${x};--s:${Math.sign(x)};--a:${Math.abs(x)}"><svg class="art" viewBox="0 0 96 96">${ART[a]}</svg></div>`,
).join('')}<svg class="art bobbin" viewBox="0 0 160 190">${BOBBIN}</svg></div><svg class="hey" viewBox="0 0 200 80"><path d="${HELLO}" pathLength="1"/></svg><span class="pc"></span></div></div>`;
