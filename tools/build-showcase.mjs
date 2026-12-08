// Builds the README images as HTML pages, ready to screenshot with render_png.py.
// Run from the repo root:  node tools/build-showcase.mjs  &&  sh tools/render-showcase.sh
import { readFileSync, writeFileSync } from 'node:fs';

const INK = '#111111', PAPER = '#F2F0EB', RULE = '#D6D2C9', MUTED = '#77736B';
const load = p => readFileSync(p, 'utf8').replace(/<title>.*?<\/title>/, '').replace(/ width="256" height="256"/, '');
// One-colour marks: black is the ink, white knock-outs take the paper colour.
const tint = (svg, ink, bg) => svg
  .replace(/fill="(#000|#000000|black)"/gi, `fill="${ink}"`)
  .replace(/fill="(#fff|#ffffff|white)"/gi, `fill="${bg}"`)
  .replace('<svg ', `<svg fill="${ink}" `);

const M = [
  { f: 'examples/vanessas-blumen/a-v-strauss.svg', colour: true, name: 'Vanessas Blumen', note: 'V-Strauß', brief: 'Florist, Berlin' },
  { f: 'examples/vanessas-blumen/b-admiral.svg', colour: true, name: 'Vanessas Blumen', note: 'Admiral', brief: 'Florist, Berlin' },
  { f: 'examples/vanessas-blumen/c-allium-tower.svg', colour: true, name: 'Vanessas Blumen', note: 'Allium Tower', brief: 'Florist, Berlin' },
  { f: 'examples/ruderal/a-allium-tower.svg', name: 'Ruderal', note: 'Allium Tower', brief: 'Wild flowers' },
  { f: 'examples/ruderal/b-pavement-joint.svg', name: 'Ruderal', note: 'Pavement Joint', brief: 'Wild flowers' },
  { f: 'examples/ruderal/c-crack.svg', name: 'Ruderal', note: 'Crack', brief: 'Wild flowers' },
  { f: 'examples/ai-studio/latent.svg', name: 'Latent', note: 'L out of noise', brief: 'AI studio' },
  { f: 'examples/ai-studio/weft.svg', name: 'Weft', note: 'Woven W', brief: 'AI studio' },
  { f: 'examples/ai-studio/morsel.svg', name: 'Morsel', note: 'Stepped m', brief: 'AI studio' },
  { f: 'examples/ai-studio/phyllo.svg', name: 'Phyllo', note: 'Golden angle', brief: 'AI studio' },
  { f: 'examples/ai-studio/pod.svg', name: 'pod', note: 'p and d, one bowl', brief: 'AI studio' },
  { f: 'examples/ai-studio/latent-small.svg', name: 'Latent', note: '16 px cut', brief: 'AI studio' },
];
const mark = (m, bg = PAPER) => m.colour ? load(m.f) : tint(load(m.f), INK, bg);
const num = i => String(i + 1).padStart(2, '0');

const head = (w) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:${w}px;font-family:Geist,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.mono{font-family:'Geist Mono',ui-monospace,monospace}</style></head><body>`;

// 1. Header, light and dark: the repo's own mark over its name.
for (const [file, bg, ink] of [['docs/header-light.html', '#FFFFFF', INK], ['docs/header-dark.html', '#0D1117', PAPER]]) {
  const svg = load('docs/mark/mark.svg').replace('fill="#111111"', `fill="${ink}"`);
  writeFileSync(file, `${head(1280)}<style>body{height:360px;background:${bg};color:${ink};display:grid;place-items:center;text-align:center}
svg{width:112px;height:112px;display:block;margin:0 auto 26px}h1{font-size:44px;font-weight:600;letter-spacing:-.035em}</style>
<div>${svg}<h1>logo-design</h1></div></body></html>`);
}

// 2. Specimen: every mark in one strict grid, like a page from a logo book.
{
  const cells = M.map((m, i) => `<div class="c"><div class="m">${mark(m)}</div>
<div class="cap"><span class="mono n">${num(i)}</span><b>${m.name}</b><span class="b">${m.brief}</span><span></span><span class="note">${m.note}</span><span></span></div></div>`).join('');
  writeFileSync('docs/specimen.html', `${head(1280)}<style>body{background:${PAPER};color:${INK};padding:44px 48px 48px}
.top{display:flex;justify-content:space-between;font-size:13px;padding-bottom:14px;border-bottom:1px solid ${INK}}
.g{display:grid;grid-template-columns:repeat(4,1fr);border-left:1px solid ${RULE}}
.c{border-right:1px solid ${RULE};border-bottom:1px solid ${RULE};height:318px;display:flex;flex-direction:column}
.m{flex:1;display:grid;place-items:center}.m svg{width:150px;height:150px}
.cap{display:grid;grid-template-columns:28px 1fr auto;row-gap:3px;padding:0 16px 16px;font-size:13px;align-items:baseline}
.cap b{font-weight:600}.n,.b,.note{color:${MUTED}}</style>
<div class="top mono"><span>logo-design · specimen</span><span>12 marks · 3 briefs · hand-built SVG</span></div>
<div class="g">${cells}</div></body></html>`);
}

// 3. Size test: the same marks at 64, 32 and 16 px, at true size.
{
  const pick = [0, 1, 2, 3, 6, 7, 8, 10];
  const row = i => { const m = M[i]; return `<div class="r"><span class="mono n">${num(i)}</span><span class="t"><b>${m.name}</b> ${m.note}</span>${[64, 32, 16].map(s => `<span class="s"><span style="width:${s}px;height:${s}px">${mark(m)}</span></span>`).join('')}</div>`; };
  const hdr = `<div class="h mono"><span></span><span></span>${[64, 32, 16].map(s => `<span style="text-align:center">${s}</span>`).join('')}</div>`;
  writeFileSync('docs/sizes.html', `${head(1280)}<style>body{background:${PAPER};color:${INK};padding:40px 48px 44px}
.top{display:flex;justify-content:space-between;font-size:13px;padding-bottom:14px;border-bottom:1px solid ${INK}}
.g{display:grid;grid-template-columns:1fr 1fr;column-gap:48px}
.r,.h{display:grid;grid-template-columns:34px 1fr 96px 64px 48px;align-items:center;border-bottom:1px solid ${RULE};height:92px;font-size:13px}
.h{height:40px;color:${MUTED}}.n{color:${MUTED}}.t b{font-weight:600}
.s{display:grid;place-items:center}.s>span{display:block}.s svg{width:100%;height:100%;display:block}</style>
<div class="top mono"><span>size test · true pixels</span><span>if the idea dies at 16 px, it is redrawn</span></div>
<div class="g">${[0, 1].map(k => `<div>${hdr}${pick.slice(k * 4, k * 4 + 4).map(row).join('')}</div>`).join('')}</div></body></html>`);
}
console.log('ok');
