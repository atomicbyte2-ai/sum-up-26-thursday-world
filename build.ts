// SPDX-License-Identifier: MIT
import { writeFileSync, readFileSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const pagePath = join(dir, "page.html");
const outPath = join(dir, "entry.png");
const SHELL = "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell";

const INK = "#191713";
const PAPER = "#f6f1e3";
const RED = "#b42318";
const GREY = "#6b655c";

const RC: Record<string, string> = {
  "NORTH AMERICA": "#1d4ed8",
  "SOUTH AMERICA": "#059669",
  "EUROPE": "#7c3aed",
  "MIDDLE EAST": "#b45309",
  "AFRICA": "#ea580c",
  "WORLD": "#475569",
  "EAST ASIA": "#db2777",
  "SOUTH ASIA": "#0891b2",
  "OCEANIA": "#65a30d",
};

function sky(id: string, c1: string, c2: string): string {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
}

function scene(kind: string): string {
  switch (kind) {
    case "parade":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-parade", "#5b6b7a", "#c8cdd2")}
      <rect width="300" height="80" fill="url(#g-parade)"/>
      <g fill="#3d4854"><rect x="0" y="38" width="26" height="42"/><rect x="30" y="28" width="22" height="52"/><rect x="56" y="42" width="20" height="38"/><rect x="200" y="34" width="24" height="46"/><rect x="228" y="24" width="22" height="56"/><rect x="254" y="40" width="20" height="40"/></g>
      <g fill="#8b98a5"><ellipse cx="60" cy="14" rx="34" ry="9"/><ellipse cx="150" cy="10" rx="42" ry="10"/><ellipse cx="240" cy="16" rx="36" ry="9"/></g>
      <ellipse cx="150" cy="66" rx="52" ry="13" fill="#b42318"/><ellipse cx="150" cy="62" rx="52" ry="13" fill="#d64541"/>
      <rect x="96" y="66" width="108" height="4" fill="#7a1f1a"/>
      <g stroke="#e8e4d8" stroke-width="1.4" opacity="0.7"><line x1="40" y1="18" x2="34" y2="34"/><line x1="90" y1="12" x2="84" y2="28"/><line x1="130" y1="20" x2="124" y2="36"/><line x1="190" y1="14" x2="184" y2="30"/><line x1="240" y1="20" x2="234" y2="36"/><line x1="275" y1="12" x2="269" y2="28"/></g></svg>`;
    case "mumbai":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-mumbai", "#f2b879", "#fbe8c8")}
      <rect width="300" height="80" fill="url(#g-mumbai)"/><circle cx="248" cy="18" r="13" fill="#e8862e"/>
      <rect y="62" width="300" height="18" fill="#7a6a4f"/>
      <rect x="104" y="62" width="92" height="4" fill="#5d4a2e"/>
      <path d="M116 62 L116 34 Q150 10 184 34 L184 62 L170 62 L170 40 Q150 26 130 40 L130 62 Z" fill="#c9a86a" stroke="#5d4a2e" stroke-width="1.5"/>
      <rect x="142" y="42" width="16" height="20" fill="#3d3220"/>
      <circle cx="150" cy="16" r="5" fill="#c9a86a" stroke="#5d4a2e" stroke-width="1.5"/>
      <g><rect x="60" y="58" width="8" height="10" fill="#fff"/><rect x="62" y="52" width="4" height="6" fill="#f2b879"/><rect x="232" y="58" width="8" height="10" fill="#fff"/><rect x="234" y="52" width="4" height="6" fill="#f2b879"/></g>
      <g fill="#b42318"><circle cx="95" cy="66" r="3"/><circle cx="110" cy="70" r="3"/><circle cx="192" cy="70" r="3"/><circle cx="206" cy="66" r="3"/></g></svg>`;
    case "brussels":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-eu", "#1e3a8a", "#3b62c4")}
      <rect width="300" height="80" fill="url(#g-eu)"/>
      <g fill="#ffd617"><circle cx="150" cy="14" r="2.6"/><circle cx="168" cy="20" r="2.6"/><circle cx="176" cy="38" r="2.6"/><circle cx="168" cy="56" r="2.6"/><circle cx="150" cy="62" r="2.6"/><circle cx="132" cy="56" r="2.6"/><circle cx="124" cy="38" r="2.6"/><circle cx="132" cy="20" r="2.6"/></g>
      <rect x="40" y="66" width="220" height="6" fill="#5b3a1e"/><rect x="55" y="58" width="190" height="8" fill="#8a5a2e"/>
      <g fill="#f6f1e3"><circle cx="90" cy="54" r="4"/><circle cx="150" cy="54" r="4"/><circle cx="210" cy="54" r="4"/></g></svg>`;
    case "kyiv":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-kyiv", "#101828", "#2a3a55")}
      <rect width="300" height="80" fill="url(#g-kyiv)"/>
      <g fill="#fff"><circle cx="40" cy="12" r="1.4"/><circle cx="90" cy="8" r="1.2"/><circle cx="200" cy="10" r="1.4"/><circle cx="260" cy="14" r="1.2"/></g>
      <circle cx="150" cy="40" r="26" fill="#f97316" opacity="0.55"/><circle cx="150" cy="42" r="15" fill="#fbbf24"/>
      <g fill="#0b1220"><rect x="0" y="46" width="34" height="34"/><rect x="38" y="36" width="30" height="44"/><rect x="72" y="50" width="26" height="30"/><rect x="196" y="44" width="30" height="36"/><rect x="230" y="38" width="32" height="42"/><rect x="266" y="50" width="34" height="30"/></g>
      <g fill="#fbbf24"><rect x="44" y="42" width="4" height="5"/><rect x="54" y="42" width="4" height="5"/><rect x="236" y="44" width="4" height="5"/><rect x="246" y="44" width="4" height="5"/></g></svg>`;
    case "kuwait":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-kuwait", "#e8c98a", "#f4e3bd")}
      <rect width="300" height="80" fill="url(#g-kuwait)"/><circle cx="262" cy="16" r="12" fill="#e8862e"/>
      <rect y="58" width="300" height="22" fill="#c9a86a"/>
      <rect x="90" y="40" width="120" height="20" fill="#8a7a55"/><rect x="100" y="30" width="100" height="12" fill="#6b5d3f"/>
      <g fill="#3d3220"><rect x="140" y="14" width="20" height="4"/><rect x="146" y="8" width="8" height="8"/><circle cx="128" cy="16" r="3"/><circle cx="172" cy="16" r="3"/></g>
      <rect x="30" y="66" width="40" height="6" fill="#5b4a2e"/><rect x="230" y="66" width="40" height="6" fill="#5b4a2e"/></svg>`;
    case "seoul":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-seoul", "#dbeafe", "#f6f1e3")}
      <rect width="300" height="80" fill="url(#g-seoul)"/>
      <rect x="30" y="26" width="110" height="54" fill="#1d4ed8"/><rect x="24" y="20" width="122" height="8" fill="#172554"/>
      <g fill="#f6f1e3"><rect x="42" y="36" width="10" height="40"/><rect x="60" y="36" width="10" height="40"/><rect x="78" y="36" width="10" height="40"/><rect x="96" y="36" width="10" height="40"/><rect x="114" y="36" width="10" height="40"/></g>
      <polyline points="170,66 200,50 225,56 262,26" fill="none" stroke="#b42318" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="262,26 246,26 262,42" fill="#b42318"/>
      <text x="215" y="18" text-anchor="middle" font-family="DejaVu Sans" font-size="13" font-weight="bold" fill="#b42318">3.25%</text></svg>`;
    case "gaza":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-gaza", "#c9b8a3", "#e8ddc8")}
      <rect width="300" height="80" fill="url(#g-gaza)"/>
      <g fill="#6b655c"><ellipse cx="80" cy="22" rx="22" ry="12"/><ellipse cx="110" cy="14" rx="26" ry="13"/><ellipse cx="210" cy="20" rx="24" ry="12"/></g>
      <g fill="#4a4238"><rect x="10" y="44" width="40" height="36"/><rect x="55" y="36" width="36" height="44"/><rect x="96" y="48" width="34" height="32"/><rect x="180" y="42" width="38" height="38"/><rect x="222" y="34" width="36" height="46"/><rect x="262" y="48" width="30" height="32"/></g>
      <g fill="#f97316"><polygon points="120,48 128,34 136,48" /><polygon points="150,52 157,40 164,52" /></g></svg>`;
    case "jazan":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-jazan", "#7c2d12", "#c2410c")}
      <rect width="300" height="80" fill="url(#g-jazan)"/>
      <g fill="#292524"><rect x="20" y="34" width="16" height="46"/><rect x="42" y="26" width="16" height="54"/><rect x="64" y="38" width="16" height="42"/><rect x="86" y="30" width="16" height="50"/><rect x="200" y="36" width="16" height="44"/><rect x="222" y="28" width="16" height="52"/><rect x="244" y="38" width="16" height="42"/></g>
      <circle cx="150" cy="58" r="20" fill="#f97316" opacity="0.7"/><polygon points="150,30 162,56 138,56" fill="#fbbf24"/><polygon points="150,42 157,56 143,56" fill="#ea580c"/>
      <g fill="#292524"><rect x="120" y="64" width="60" height="8"/><rect x="130" y="56" width="40" height="8"/></g></svg>`;
    case "ebola":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-ebola", "#dcfce7", "#f6f1e3")}
      <rect width="300" height="80" fill="url(#g-ebola)"/>
      <polygon points="60,30 150,30 210,62 210,80 60,80" fill="#f6f1e3" stroke="#166534" stroke-width="2"/>
      <rect x="66" y="34" width="10" height="26" fill="#b42318"/><rect x="58" y="42" width="26" height="10" fill="#b42318"/>
      <g fill="#166534"><circle cx="230" cy="26" r="7"/><circle cx="248" cy="18" r="5"/><circle cx="214" cy="16" r="5"/><circle cx="240" cy="38" r="5"/></g>
      <text x="240" y="72" text-anchor="middle" font-family="DejaVu Sans" font-size="13" font-weight="bold" fill="#166534">12,000</text></svg>`;
    case "australia":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-aus", "#e0f2fe", "#f6f1e3")}
      <rect width="300" height="80" fill="url(#g-aus)"/>
      <g><rect x="24" y="24" width="64" height="56" fill="#0f766e"/><rect x="32" y="32" width="48" height="5" fill="#5eead4"/><rect x="32" y="44" width="48" height="5" fill="#5eead4"/><rect x="32" y="56" width="48" height="5" fill="#5eead4"/><rect x="32" y="68" width="48" height="5" fill="#5eead4"/></g>
      <g><rect x="100" y="24" width="64" height="56" fill="#115e59"/><rect x="108" y="32" width="48" height="5" fill="#5eead4"/><rect x="108" y="44" width="48" height="5" fill="#5eead4"/><rect x="108" y="56" width="48" height="5" fill="#5eead4"/><rect x="108" y="68" width="48" height="5" fill="#5eead4"/></g>
      <polyline points="190,66 215,52 235,58 268,30" fill="none" stroke="#b42318" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="228" y="20" text-anchor="middle" font-family="DejaVu Sans" font-size="13" font-weight="bold" fill="#b42318">+12.2%</text></svg>`;
    case "chess":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-chess", "#f6f1e3", "#e8ddc8")}
      <rect width="300" height="80" fill="url(#g-chess)"/>
      <g><rect x="96" y="8" width="108" height="64" fill="#f6f1e3" stroke="#191713" stroke-width="2"/>
      <g fill="#191713"><rect x="123" y="8" width="27" height="16"/><rect x="177" y="8" width="27" height="16"/><rect x="96" y="24" width="27" height="16"/><rect x="150" y="24" width="27" height="16"/><rect x="123" y="40" width="27" height="16"/><rect x="177" y="40" width="27" height="16"/><rect x="96" y="56" width="27" height="16"/><rect x="150" y="56" width="27" height="16"/></g></g>
      <circle cx="110" cy="64" r="9" fill="#f6f1e3" stroke="#191713" stroke-width="2"/><circle cx="190" cy="16" r="9" fill="#191713"/>
      <text x="52" y="46" text-anchor="middle" font-family="DejaVu Serif" font-size="20" font-weight="bold" fill="#191713">1.5</text>
      <text x="248" y="46" text-anchor="middle" font-family="DejaVu Serif" font-size="20" font-weight="bold" fill="#191713">1.5</text></svg>`;
    case "bangkok":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-bkk", "#94a3b8", "#e2e8f0")}
      <rect width="300" height="80" fill="url(#g-bkk)"/>
      <g fill="#334155"><ellipse cx="120" cy="18" rx="30" ry="12"/><ellipse cx="160" cy="10" rx="34" ry="13"/><ellipse cx="200" cy="18" rx="28" ry="11"/></g>
      <g fill="#475569"><rect x="30" y="40" width="18" height="40"/><rect x="54" y="30" width="18" height="50"/><rect x="78" y="44" width="18" height="36"/><rect x="210" y="38" width="18" height="42"/><rect x="234" y="30" width="18" height="50"/><rect x="258" y="44" width="18" height="36"/></g>
      <polygon points="150,44 160,62 140,62" fill="#f97316"/><polygon points="150,52 156,62 144,62" fill="#fbbf24"/>
      <text x="150" y="76" text-anchor="middle" font-family="DejaVu Sans" font-size="9" font-weight="bold" fill="#191713">9 HURT · 3 CRITICAL</text></svg>`;
    case "ukraine":
      return `<svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice">${sky("g-ukr", "#bfdbfe", "#f6f1e3")}
      <rect width="300" height="80" fill="url(#g-ukr)"/>
      <rect y="60" width="300" height="20" fill="#78716c"/>
      <g><rect x="30" y="34" width="60" height="26" fill="#3b82f6"/><rect x="30" y="47" width="60" height="13" fill="#facc15"/><rect x="30" y="34" width="60" height="26" fill="none" stroke="#191713" stroke-width="1.5"/></g>
      <g><rect x="120" y="38" width="54" height="22" fill="#fff" stroke="#191713" stroke-width="1.5"/><circle cx="147" cy="49" r="7" fill="none" stroke="#b42318" stroke-width="2"/></g>
      <g><rect x="210" y="34" width="60" height="26" fill="#3b82f6"/><rect x="210" y="47" width="60" height="13" fill="#facc15"/><rect x="210" y="34" width="60" height="26" fill="none" stroke="#191713" stroke-width="1.5"/></g>
      <text x="150" y="76" text-anchor="middle" font-family="DejaVu Sans" font-size="9" font-weight="bold" fill="#191713">250 RETURNED · 5,566 IN 2026</text></svg>`;
    default:
      return "";
  }
}

function badge(status: string): string {
  const col = status === "CONFIRMED" ? "#166534" : status === "REPORTED" ? "#92400e" : "#991b1b";
  return `<span class="badge" style="background:${col}">${status}</span>`;
}

function kicker(region: string, field: string, status: string): string {
  return `<div class="kick"><span><b style="color:${RC[region]}">${region}</b> · ${field}</span>${badge(status)}</div>`;
}

function lead(kind: string, region: string, field: string, status: string, headline: string, body: string, why: string, src: string): string {
  return `<div class="lead"><div class="scene">${scene(kind)}</div><div class="lead-body">${kicker(region, field, status)}
  <h3>${headline}</h3><p>${body}</p><p class="why"><b>WHY IT MATTERS —</b> ${why}</p><p class="src">Sources: ${src}</p></div></div>`;
}

function card(kind: string, region: string, field: string, status: string, headline: string, body: string, src: string): string {
  return `<div class="card"><div class="scene s">${scene(kind)}</div><div class="card-body">${kicker(region, field, status)}
  <h4>${headline}</h4><p>${body}</p><p class="src">Sources: ${src}</p></div></div>`;
}

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1024px;height:1024px;background:${PAPER};color:${INK};font-family:"DejaVu Sans",sans-serif;overflow:hidden}
.kickerbar{height:20px;background:${INK};color:${PAPER};display:flex;justify-content:space-between;align-items:center;padding:0 14px;font-size:10px;font-weight:bold;letter-spacing:1px}
.mast{padding:4px 14px 4px;text-align:center}
.mast h1{font-family:"DejaVu Serif",serif;font-size:48px;line-height:1.02;font-weight:bold}
.mast .sub{font-family:"DejaVu Serif",serif;font-style:italic;color:${RED};font-size:14px;margin-top:1px}
.tiles{display:flex;border-top:2px solid ${INK};border-bottom:2px solid ${INK};margin:0 14px}
.tile{flex:1;padding:4px 6px 3px;border-right:1px solid #d8d0ba;text-align:center}
.tile:last-child{border-right:none}
.tile .n{font-family:"DejaVu Serif",serif;font-size:21px;font-weight:bold;line-height:1.05}
.tile .c{font-size:10px;color:#3d3831;margin-top:1px}
.regions{display:flex;margin:4px 14px 0;height:21px}
.regions div{flex:1;display:flex;align-items:center;justify-content:center;color:#fff;font-size:9.5px;font-weight:bold;white-space:nowrap;overflow:hidden}
.utc{margin:4px 14px 0;font-size:10px;line-height:1.35;border-bottom:1px solid #d8d0ba;padding-bottom:3px}
.utc b{letter-spacing:0.5px}
.leads{display:flex;gap:8px;margin:5px 14px 0}
.lead{flex:1;border:1.5px solid ${INK};background:#fffdf6;display:flex;flex-direction:column}
.scene{height:60px;overflow:hidden}
.scene svg{width:100%;height:100%;display:block}
.scene.s{height:36px}
.lead-body{padding:5px 7px 6px}
.kick{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:0.4px}
.badge{color:#fff;font-size:8.5px;font-weight:bold;padding:2px 5px;border-radius:2px;letter-spacing:0.5px}
.lead h3{font-family:"DejaVu Serif",serif;font-size:17px;line-height:1.15;margin:4px 0 3px}
.lead p{font-size:10.5px;line-height:1.35}
.lead p.why{color:${RED};margin-top:3px}
.lead p.src,.card p.src{color:${GREY};font-size:10px;margin-top:3px}
.cards{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:6px 14px 0}
.card{border:1.5px solid ${INK};background:#fffdf6;display:flex;flex-direction:column}
.card-body{padding:4px 6px 5px}
.card .kick span{white-space:nowrap}
.card .badge{font-size:8px;padding:2px 4px}
.card h4{font-family:"DejaVu Serif",serif;font-size:13.5px;line-height:1.18;margin:3px 0 2px}
.card p{font-size:10px;line-height:1.3}
.bottom{display:flex;gap:10px;margin:6px 14px 0}
.mapbox{width:225px;flex:none;border:1.5px solid ${INK};background:#fffdf6;padding:5px 6px}
.mapbox h5,.briefs h5{font-size:11px;letter-spacing:1px;border-bottom:1.5px solid ${INK};padding-bottom:2px;margin-bottom:4px}
.mapbox svg{width:100%;display:block}
.briefs{flex:1;border:1.5px solid ${INK};background:#fffdf6;padding:5px 8px}
.briefs .cols{display:flex;gap:14px}
.briefs .col{flex:1}
.briefs p{font-size:10px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.briefs p b{font-weight:bold}
.datecheck{margin:5px 14px 0;border:2px solid ${RED};padding:3px 8px;font-size:10px;line-height:1.35}
.datecheck b{color:${RED}}
.footer{margin:4px 14px 0;font-size:10px;line-height:1.35;color:#3d3831}
</style></head><body>
<div class="kickerbar"><span>THE WORLD IN ONE DAY</span><span>36 STORIES · 9 REGIONS · ALL FIRST REPORTED ON THURSDAY 26 NOVEMBER 2026</span></div>
<div class="mast"><h1>Thursday 26 November 2026</h1><div class="sub">Nor'easter grounds Macy's 100th parade &nbsp;·&nbsp; India marks 18 years since 26/11 &nbsp;·&nbsp; EU deadlock over budget and Ukraine loan</div></div>
<div class="tiles">
<div class="tile"><div class="n">60 mph</div><div class="c">gusts ground Macy's parade</div></div>
<div class="tile"><div class="n">18 yrs</div><div class="c">since 26/11 · 166 killed</div></div>
<div class="tile"><div class="n">€45bn</div><div class="c">EU loan for Ukraine</div></div>
<div class="tile"><div class="n">3.25%</div><div class="c">Bank of Korea rate</div></div>
<div class="tile"><div class="n">+12.2%</div><div class="c">Australia capex jump</div></div>
<div class="tile"><div class="n">250</div><div class="c">fallen soldiers returned</div></div>
</div>
<div class="regions">
<div style="background:${RC["NORTH AMERICA"]}">NORTH AMERICA 6</div>
<div style="background:${RC["SOUTH ASIA"]}">SOUTH ASIA 6</div>
<div style="background:${RC["EUROPE"]}">EUROPE 6</div>
<div style="background:${RC["MIDDLE EAST"]}">MIDDLE EAST 4</div>
<div style="background:${RC["AFRICA"]}">AFRICA 4</div>
<div style="background:${RC["WORLD"]}">WORLD 3</div>
<div style="background:${RC["EAST ASIA"]}">EAST ASIA 3</div>
<div style="background:${RC["OCEANIA"]}">OCEANIA 2</div>
<div style="background:${RC["SOUTH AMERICA"]}">S. AMERICA 2</div>
</div>
<div class="utc"><b>THE DAY IN UTC —</b> 00:30 capex +12.2% · 01:43 BOK to 3.25% · morning EU summit opens · daytime Asian stocks rise · afternoon UK grid shortfall 2.7 GW · evening Kyiv toll 7</div>
<div class="leads">
${lead("parade", "NORTH AMERICA", "WEATHER", "CONFIRMED", "Nor'easter grounds Macy's 100th parade.", "Gusts to 60 mph ground all 100 balloons; the parade moves to Saturday 28 Nov, 08:30.", "Thanksgiving's centrepiece parade, a century old, is stopped by weather for the first time.", "WSJ, AP, NYC Mayor Mamdani")}
${lead("mumbai", "SOUTH ASIA", "SECURITY", "CONFIRMED", "India marks 18 years since the 26/11 attacks.", "Tributes at the Gateway of India remember 166 killed in 2008; India also marks 77 years of its Constitution.", "A day of remembrance for India's deadliest terror attack and its founding document.", "ANI, IANS, AIR")}
${lead("brussels", "EUROPE", "DIPLOMACY", "CONFIRMED", "EU leaders deadlock over budget and Ukraine loan.", "No deal on the €1.58tn 2028–34 budget or the €45bn Ukraine loan; talks resume 17 Dec.", "Europe's biggest spending decisions stall as Ukraine waits on funding.", "Reuters, AP, European Council")}
</div>
<div class="cards">
${card("kyiv", "EUROPE", "WAR", "CONFIRMED", "Russian missiles hit Kyiv shopping centre.", "7 hurt, 2 serious, in Desnianskyi east of the Dnipro; air defences down 87 of 113 drones.", "Reuters, Klitschko")}
${card("kuwait", "MIDDLE EAST", "WAR", "CONFIRMED", "Kuwait drone attack kills 2 Italians.", "Two Rheinmetall technicians killed, 4 hurt; Kuwait blames Iran, which denies it.", "BBC, Italy foreign ministry")}
${card("seoul", "EAST ASIA", "MARKETS", "CONFIRMED", "Bank of Korea lifts its rate to 3.25%.", "Third hike of 2026, highest in two years; growth forecast lifted to 3.9% for 2026.", "BOK, Reuters, Yonhap")}
${card("gaza", "MIDDLE EAST", "WAR", "CONFIRMED", "Israeli strikes kill Hamas officials.", "About 9 killed, 19 Palestinians dead in 48 hours, while a ceasefire is officially in force.", "France 24, BBC, Gaza")}
${card("jazan", "MIDDLE EAST", "WAR", "CONFIRMED", "Houthi strike hits Saudi Jazan refinery.", "A Nepali worker killed, fire, operations halted; Saudi Arabia says it hit 50 Houthi targets.", "Al Jazeera, Straits Times")}
${card("ebola", "AFRICA", "HEALTH", "CONFIRMED", "Ebola cases in DR Congo pass 12,000.", "About 5,900 deaths in the second-largest outbreak on record; fighting hampers the response.", "CBC, UPI, NPR")}
${card("australia", "OCEANIA", "ECONOMY", "CONFIRMED", "Australian business spending jumps 12.2%.", "Private capex hits A$59.5bn in Q3, biggest rise since 2011, driven by data centres.", "ABS, Reuters")}
${card("chess", "SOUTH ASIA", "SPORT", "CONFIRMED", "Gukesh–Sindarov draw Game 3 in Geneva.", "A 60-move draw leaves the match level 1.5–1.5; Sindarov plays move 40 with seconds to spare.", "Chess.com, FIDE")}
${card("bangkok", "EAST ASIA", "DISASTER", "CONFIRMED", "Explosion and fire hit Bangkok refinery.", "9 injured, three critically, at the Bangchak refinery; black smoke over the skyline.", "BBC, Fox News, The Hindu")}
${card("ukraine", "EUROPE", "WAR", "CONFIRMED", "Ukraine recovers 250 soldiers' bodies.", "Swap returns 22 Russian bodies; ICRC facilitated; 5,566 Ukrainian bodies returned in 2026.", "Ukraine HQ, ICRC")}
</div>
<div class="bottom">
<div class="mapbox"><h5>WHERE IT HAPPENED</h5>
<svg viewBox="0 0 213 118">
<rect width="213" height="118" fill="#eef3e6"/>
<g fill="#c9d6b8" stroke="#8fa37a" stroke-width="1">
<polygon points="8,14 66,10 74,34 58,52 34,50 14,38"/>
<polygon points="52,62 74,60 72,92 62,106 54,88"/>
<polygon points="100,12 132,10 138,28 122,36 102,30"/>
<polygon points="100,42 132,40 138,72 122,94 106,72"/>
<polygon points="140,10 204,8 208,42 178,54 142,38"/>
<polygon points="172,84 204,82 208,102 178,106"/>
</g>
<g font-family="DejaVu Sans" font-size="8" font-weight="bold" text-anchor="middle">
<circle cx="52" cy="26" r="5.5" fill="${RC["NORTH AMERICA"]}"/><text x="52" y="29" fill="#fff">1</text>
<circle cx="158" cy="34" r="5.5" fill="${RC["SOUTH ASIA"]}"/><text x="158" y="37" fill="#fff">2</text>
<circle cx="106" cy="15" r="5.5" fill="${RC["EUROPE"]}"/><text x="106" y="18" fill="#fff">3</text>
<circle cx="126" cy="17" r="5.5" fill="${RC["EUROPE"]}"/><text x="126" y="20" fill="#fff">4</text>
<circle cx="148" cy="38" r="5.5" fill="${RC["MIDDLE EAST"]}"/><text x="148" y="41" fill="#fff">5</text>
<circle cx="196" cy="26" r="5.5" fill="${RC["EAST ASIA"]}"/><text x="196" y="29" fill="#fff">6</text>
<circle cx="134" cy="40" r="5.5" fill="${RC["MIDDLE EAST"]}"/><text x="134" y="43" fill="#fff">7</text>
<circle cx="146" cy="50" r="5.5" fill="${RC["MIDDLE EAST"]}"/><text x="146" y="53" fill="#fff">8</text>
<circle cx="118" cy="62" r="5.5" fill="${RC["AFRICA"]}"/><text x="118" y="65" fill="#fff">9</text>
<circle cx="192" cy="94" r="5.5" fill="${RC["OCEANIA"]}"/><text x="192" y="97" fill="#fff">10</text>
<circle cx="102" cy="29" r="5.5" fill="${RC["SOUTH ASIA"]}"/><text x="102" y="32" fill="#fff">11</text>
<circle cx="172" cy="44" r="5.5" fill="${RC["EAST ASIA"]}"/><text x="172" y="47" fill="#fff">12</text>
<circle cx="136" cy="26" r="5.5" fill="${RC["EUROPE"]}"/><text x="136" y="29" fill="#fff">13</text>
</g>
</svg>
<div style="font-size:9px;color:${GREY};margin-top:3px;line-height:1.35">1 New York · 2 Mumbai · 3 Brussels · 4 Kyiv · 5 Kuwait · 6 Seoul · 7 Gaza · 8 Jazan · 9 DR Congo · 10 Australia · 11 Geneva · 12 Bangkok · 13 Ukraine</div>
</div>
<div class="briefs"><h5>ALSO ON THURSDAY 26 NOVEMBER</h5><div class="cols"><div class="col">
<p><b style="color:${RC["NORTH AMERICA"]}">1.</b> NORTH AMERICA — Storms cut power to 800,000+ on both coasts.</p>
<p><b style="color:${RC["NORTH AMERICA"]}">2.</b> NORTH AMERICA — Bears beat Lions 39–35 on a last-second TD.</p>
<p><b style="color:${RC["NORTH AMERICA"]}">3.</b> NORTH AMERICA — Judge blocks Trump's birthright citizenship limits.</p>
<p><b style="color:${RC["NORTH AMERICA"]}">4.</b> NORTH AMERICA — GAO: Pentagon stockpiles take years to rebuild.</p>
<p><b style="color:${RC["NORTH AMERICA"]}">5.</b> NORTH AMERICA — Coonhound Rocker wins the National Dog Show.</p>
<p><b style="color:${RC["SOUTH ASIA"]}">6.</b> SOUTH ASIA — Garment workers clash with police; 140 factories shut.</p>
<p><b style="color:${RC["SOUTH ASIA"]}">7.</b> SOUTH ASIA — Nepal starts declaring missing flood victims dead.</p>
<p><b style="color:${RC["SOUTH ASIA"]}">8.</b> SOUTH ASIA — India calls for human control over military AI.</p>
<p><b style="color:${RC["SOUTH ASIA"]}">9.</b> SOUTH ASIA — Hasina's return plan split from extradition request.</p>
<p><b style="color:${RC["EUROPE"]}">10.</b> EUROPE — Hernández de Cos picked as next ECB president.</p>
<p><b style="color:${RC["EUROPE"]}">11.</b> EUROPE — UK net migration falls to 77,000, lowest since 1997.</p>
<p><b style="color:${RC["EUROPE"]}">12.</b> EUROPE — Norse Atlantic suspends all flights; bankruptcy warned.</p>
</div><div class="col">
<p><b style="color:${RC["MIDDLE EAST"]}">13.</b> MIDDLE EAST — Coalition intercepts 2 missiles bound for Riyadh.</p>
<p><b style="color:${RC["AFRICA"]}">14.</b> AFRICA — Sudan airstrike kills 11 civilians in West Kordofan.</p>
<p><b style="color:${RC["AFRICA"]}">15.</b> AFRICA — Court restores Senegal's Africa Cup title.</p>
<p><b style="color:${RC["WORLD"]}">16.</b> WORLD — HIV jab lenacapavir reaches Africa at lower cost.</p>
<p><b style="color:${RC["WORLD"]}">17.</b> WORLD — UN warns aid cuts may raise HIV infections.</p>
<p><b style="color:${RC["WORLD"]}">18.</b> WORLD — Temperatures top 2°C above pre-industrial for six days.</p>
<p><b style="color:${RC["EAST ASIA"]}">19.</b> EAST ASIA — Asian stocks bounce back: Nikkei +0.9%, Taiex +2.5%.</p>
<p><b style="color:${RC["OCEANIA"]}">20.</b> OCEANIA — Virgin Australia staff strike in four cities.</p>
<p><b style="color:${RC["SOUTH AMERICA"]}">21.</b> SOUTH AMERICA — Colombia marks ten years since the FARC accord.</p>
<p><b style="color:${RC["SOUTH AMERICA"]}">22.</b> SOUTH AMERICA — Venezuela to repeal law barring opponents.</p>
<p><b style="color:${RC["AFRICA"]}">23.</b> AFRICA — Radar reveals a 2,600-year-old structure under the Nile Delta.</p>
</div></div></div>
</div>
<div class="datecheck"><b>LEFT OUT AS EARLIER NEWS:</b> US proposes tariffs on 14 economies — Wed 25 · Shenzhou-24 docks at Tiangong — Wed 25 · Kospi −6.2% chip rout — Wed 25 · Miss Universe crowned in San Juan — Tue 24 · Dow closes above 50,000 — Tue 24 · Duran Duran's Andy Taylor died — Mon 23</div>
<div class="footer">CONFIRMED = official or ≥2 outlets · REPORTED = one credible report · CLAIM = one side, unverified &nbsp;|&nbsp; Sources: WSJ, AP, Reuters, BBC, ANI, IANS, AIR, France 24, Al Jazeera, BOK, Yonhap, Chess.com, FIDE, ABS, CBC, UPI, NPR, CNN, Guardian, SCMP, ABC, Le Monde, DW, Morningstar, Straits Times, The Hindu, Fox News, La Nación, MercoPress &nbsp;|&nbsp; Drawings original, no photos.</div>
</body></html>`;

writeFileSync(pagePath, html);
execFileSync(SHELL, ["--headless", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1024,1024", `--screenshot=${outPath}`, `file://${pagePath}`], { stdio: "inherit" });

if (!existsSync(outPath)) { console.error("screenshot failed"); process.exit(1); }
const buf = readFileSync(outPath);
const size = statSync(outPath).size;
const w = buf.readUInt32BE(16);
const h = buf.readUInt32BE(20);
console.log(`entry.png: ${size} bytes, ${w}x${h}, limit 1048576 -> ${size <= 1048576 ? "OK" : "TOO BIG"}`);
