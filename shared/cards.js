/* Shared 6.º Ano Trading-Card Album & Interactive 3-Card Pack Reveal
 * 3:4 portrait 3D flip cards (tap to read the curiosity on the back),
 * rarity frames & holographic foil effects (Comum, Rara, Épica / Super rara),
 * ornate mystery card backs, and interactive tap-to-reveal booster pack modal.
 */
(function () {
  'use strict';

  var audioCtx = null;

  function isSfxOn() {
    try {
      if (window.Ano6Profile && window.Ano6Profile.get) return window.Ano6Profile.get().sfx !== false;
    } catch (e) {}
    return true;
  }

  function getCtx() {
    if (!isSfxOn() || typeof window === 'undefined') return null;
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, dur, type, vol, delay) {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.11, t0 + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 0.12));
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + (dur || 0.12) + 0.03);
    } catch (e) {}
  }

  function playRevealSfx(tier) {
    if (tier === 'epica') {
      playTone(523.25, 0.22, 'triangle', 0.12, 0);
      playTone(659.25, 0.24, 'triangle', 0.12, 0.07);
      playTone(783.99, 0.26, 'triangle', 0.12, 0.14);
      playTone(987.77, 0.34, 'triangle', 0.11, 0.21);
      playTone(1046.5, 0.55, 'sine', 0.13, 0.28);
    } else if (tier === 'rara') {
      playTone(440, 0.16, 'triangle', 0.11, 0);
      playTone(554.37, 0.18, 'triangle', 0.11, 0.07);
      playTone(659.25, 0.28, 'triangle', 0.12, 0.14);
    } else {
      playTone(523.25, 0.12, 'sine', 0.10, 0);
      playTone(698.46, 0.18, 'triangle', 0.10, 0.06);
    }
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad2(n) {
    var v = Number(n) || 0;
    return v < 10 ? '0' + v : String(v);
  }

  function tierInfo(tier, labelOverride) {
    var t = (tier === 'epica' || tier === 'rara') ? tier : 'comum';
    if (t === 'epica') return { key: 'epica', cls: 'tier-epica', badge: '✦ ' + (labelOverride || 'Épica'), hint: '✦ ' + (labelOverride || 'Épica') };
    if (t === 'rara') return { key: 'rara', cls: 'tier-rara', badge: '★ ' + (labelOverride || 'Rara'), hint: '★ ' + (labelOverride || 'Rara') };
    return { key: 'comum', cls: 'tier-comum', badge: labelOverride || 'Comum', hint: labelOverride || 'Comum' };
  }

  function injectStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('ano6-cards-css')) return;
    var st = document.createElement('style');
    st.id = 'ano6-cards-css';
    st.textContent =
      '@keyframes acHolo{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
      '@keyframes acPulseGold{0%,100%{box-shadow:0 0 0 2px rgba(251,191,36,.45),0 8px 22px rgba(245,158,11,.28)}50%{box-shadow:0 0 0 3px rgba(253,224,71,.9),0 10px 28px rgba(245,158,11,.52)}}' +
      '@keyframes acPulseViolet{0%,100%{box-shadow:0 0 0 2px rgba(168,85,247,.42),0 8px 20px rgba(139,92,246,.24)}50%{box-shadow:0 0 0 3px rgba(192,132,252,.85),0 10px 26px rgba(139,92,246,.46)}}' +
      '@keyframes acSpark{0%{transform:translate(-50%,-50%) scale(.4);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(0);opacity:0}}' +
      '@keyframes acPopIn{0%{transform:scale(.9) translateY(10px);opacity:0}100%{transform:scale(1) translateY(0);opacity:1}}' +

      /* Hero & Progress Bar */
      '.ac-hero{background:var(--card);border:2px solid var(--line);border-radius:22px;padding:18px 18px 16px;text-align:center;display:flex;flex-direction:column;gap:10px;margin-bottom:16px}' +
      '.ac-hero-top{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}' +
      '.ac-hero-title{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:24px;font-weight:800;margin:0;line-height:1.15}' +
      '.ac-hero-sub{margin:0;font-size:14px;color:var(--muted);line-height:1.4}' +
      '.ac-prog-wrap{width:100%;height:12px;border-radius:999px;background:var(--bg);border:1.5px solid var(--line);overflow:hidden}' +
      '.ac-prog-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,var(--accent,#38bdf8),var(--green,#22c55e));transition:width .45s cubic-bezier(.22,1,.36,1)}' +
      '.ac-stat-row{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}' +
      '.ac-stat{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;font-size:12.5px;font-weight:700;background:var(--bg);border:1.5px solid var(--line);color:var(--fg)}' +
      '.ac-stat.rara{border-color:rgba(168,85,247,.55);color:#c084fc}' +
      '.ac-stat.epica{border-color:rgba(245,158,11,.6);color:#fbbf24}' +
      'html[data-theme="light"] .ac-stat.rara{color:#7e22ce;background:#faf5ff}' +
      'html[data-theme="light"] .ac-stat.epica{color:#b45309;background:#fffbeb}' +
      '.ac-buy-btn{width:100%;border:none;border-radius:16px;padding:13px 16px;font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:18px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--green,#22c55e);color:var(--on-green,#fff);box-shadow:0 4px 0 var(--green-dark,#15803d);transition:transform .1s,filter .15s}' +
      '.ac-buy-btn:hover:not(:disabled){filter:brightness(1.06)}' +
      '.ac-buy-btn:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px 0 var(--green-dark,#15803d)}' +
      '.ac-buy-btn:disabled{opacity:.58;cursor:not-allowed;box-shadow:none;background:var(--line);color:var(--muted)}' +

      /* Album Section Header & 3:4 Flip-Card Grid */
      '.ac-sec-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 2px 10px;font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:14px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}' +
      '.ac-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:100%;margin-bottom:14px}' +
      '@media(max-width:519px){.ac-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}' +
      '.ac-slot{aspect-ratio:3/4;min-height:224px;perspective:950px;position:relative}' +
      '@media(max-width:519px){.ac-slot{min-height:208px}}' +
      '.ac-card{position:relative;width:100%;height:100%;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .56s cubic-bezier(.22,1,.36,1);cursor:pointer;outline:none;border-radius:18px}' +
      '.ac-card:focus-visible{box-shadow:0 0 0 3px #facc15}' +
      '.ac-slot:hover .ac-card:not(.is-locked):not(.is-flipped){transform:translateY(-3px) scale(1.015)}' +
      '.ac-card.is-flipped{transform:rotateY(180deg)}' +
      '.ac-slot:hover .ac-card.is-flipped{transform:rotateY(180deg) translateY(-2px)}' +

      /* Faces */
      '.ac-face{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:flex;flex-direction:column;padding:9px;box-sizing:border-box;border:3px solid var(--ac-c,var(--accent,#38bdf8));background:var(--card)}' +
      '.ac-back{transform:rotateY(180deg)}' +
      'html[data-theme="dark"] .ac-front,html[data-theme="dark"] .ac-back{background:linear-gradient(165deg,rgba(30,41,59,.96),rgba(15,23,42,.98));color:#f1f5f9}' +
      'html[data-theme="light"] .ac-front,html[data-theme="light"] .ac-back{background:linear-gradient(165deg,#ffffff,#f1f5f9);color:#0f172a}' +

      /* Rarity Frames & Holographic Foil */
      '.ac-card.tier-comum .ac-face{box-shadow:0 5px 14px rgba(0,0,0,.22)}' +
      '.ac-card.tier-rara .ac-face{border-color:#a855f7;box-shadow:0 0 0 1px rgba(192,132,252,.55),0 8px 20px rgba(139,92,246,.34)}' +
      'html[data-theme="dark"] .ac-card.tier-rara .ac-front,html[data-theme="dark"] .ac-card.tier-rara .ac-back{background:linear-gradient(160deg,#2e1a47,#161129)}' +
      'html[data-theme="light"] .ac-card.tier-rara .ac-front,html[data-theme="light"] .ac-card.tier-rara .ac-back{background:linear-gradient(160deg,#faf5ff,#ede9fe)}' +
      '.ac-card.tier-rara .ac-front::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,transparent 24%,rgba(192,132,252,.22) 48%,rgba(232,121,249,.16) 56%,transparent 76%);background-size:240% 240%;animation:acHolo 5.2s ease-in-out infinite}' +
      '.ac-card.tier-epica .ac-face{border-width:3.5px;border-color:#f59e0b;box-shadow:0 0 0 1px rgba(253,224,71,.78),0 10px 26px rgba(245,158,11,.42)}' +
      'html[data-theme="dark"] .ac-card.tier-epica .ac-front,html[data-theme="dark"] .ac-card.tier-epica .ac-back{background:linear-gradient(155deg,#3d2a08,#1c1608)}' +
      'html[data-theme="light"] .ac-card.tier-epica .ac-front,html[data-theme="light"] .ac-card.tier-epica .ac-back{background:linear-gradient(155deg,#fffbeb,#fef3c7)}' +
      '.ac-card.tier-epica .ac-front::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,transparent 14%,rgba(253,224,71,.34) 34%,rgba(125,211,252,.28) 50%,rgba(244,114,182,.3) 66%,transparent 84%);background-size:250% 250%;animation:acHolo 3.6s ease-in-out infinite}' +

      /* Front Face Layout */
      '.ac-f-top{display:flex;align-items:center;justify-content:space-between;gap:4px;z-index:1;margin-bottom:6px}' +
      '.ac-idx{font-size:10px;font-weight:800;letter-spacing:.03em;color:var(--muted);padding:2px 6px;border-radius:999px;background:rgba(148,163,184,.16)}' +
      '.ac-badge{font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:2px 7px;border-radius:999px;white-space:nowrap}' +
      '.ac-badge.comum{background:rgba(100,116,139,.2);color:var(--fg)}' +
      '.ac-badge.rara{background:linear-gradient(90deg,#7c3aed,#c026d3);color:#ffffff}' +
      '.ac-badge.epica{background:linear-gradient(90deg,#f59e0b,#facc15);color:#3a2200}' +
      '.ac-art{flex:1;min-height:82px;border-radius:12px;position:relative;display:flex;align-items:center;justify-content:center;padding:6px;margin-bottom:7px;z-index:1;border:1.5px solid rgba(148,163,184,.28);background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--ac-c,#38bdf8) 26%,transparent),transparent 74%),rgba(148,163,184,.08)}' +
      '.ac-card.tier-rara .ac-art{border-color:rgba(192,132,252,.45);background:radial-gradient(circle at 50% 40%,rgba(192,132,252,.32),transparent 74%),rgba(139,92,246,.08)}' +
      '.ac-card.tier-epica .ac-art{border-color:rgba(251,191,36,.58);background:radial-gradient(circle at 50% 40%,rgba(253,224,71,.38),transparent 74%),rgba(245,158,11,.08)}' +
      '.ac-art svg{width:84%;height:84%;max-width:96px;max-height:96px;display:block;filter:drop-shadow(0 4px 8px rgba(0,0,0,.22))}' +
      '.ac-crest{width:68px;height:68px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:36px;line-height:1;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.28);box-shadow:0 4px 12px rgba(0,0,0,.18)}' +
      'html[data-theme="light"] .ac-crest{background:rgba(255,255,255,.88);border-color:rgba(15,23,42,.12)}' +
      '.ac-title{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:13.5px;font-weight:800;line-height:1.15;text-align:center;z-index:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.3em}' +
      '@media(max-width:519px){.ac-title{font-size:12.5px}}' +
      '.ac-f-foot{margin-top:5px;display:flex;align-items:center;justify-content:center;gap:5px;font-size:10px;font-weight:700;color:var(--muted);z-index:1}' +
      '.ac-dup{position:absolute;bottom:8px;right:8px;background:var(--fg);color:var(--card);border-radius:999px;font-size:10px;font-weight:800;padding:1px 6px;z-index:2}' +

      /* Back Face Layout */
      '.ac-b-head{display:flex;align-items:center;gap:6px;padding-bottom:6px;margin-bottom:6px;border-bottom:1.5px solid var(--line)}' +
      '.ac-b-emo{font-size:16px;line-height:1;flex-shrink:0;width:22px;height:22px;display:flex;align-items:center;justify-content:center}' +
      '.ac-b-emo svg{width:20px;height:20px;display:block}' +
      '.ac-b-title{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:11.8px;font-weight:800;line-height:1.15;flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-align:left}' +
      '.ac-b-meta{font-size:9.5px;font-weight:700;color:var(--muted);margin-bottom:5px;text-transform:uppercase;letter-spacing:.03em}' +
      '.ac-b-body{flex:1;min-height:0;overflow-y:auto;font-size:12px;line-height:1.42;padding-right:2px;text-align:left;scrollbar-width:thin}' +
      '@media(max-width:519px){.ac-b-body{font-size:11.2px;line-height:1.38}}' +
      '.ac-b-pt{margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);font-size:11px;color:var(--muted);font-style:italic}' +
      '.ac-b-foot{display:flex;align-items:center;justify-content:space-between;gap:5px;padding-top:6px;margin-top:5px;border-top:1.5px solid var(--line)}' +
      '.ac-mini-btn{border:1.5px solid var(--line);background:var(--bg);color:var(--fg);border-radius:999px;padding:3px 8px;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:3px;line-height:1.2}' +
      '.ac-mini-btn:hover{border-color:var(--accent,#38bdf8)}' +
      '.ac-flip-hint{font-size:10px;font-weight:700;color:var(--muted)}' +

      /* Locked Mystery Card Back */
      '.ac-card.is-locked{cursor:default}' +
      '.ac-locked-face{border:2.5px dashed rgba(148,163,184,.48);background:repeating-linear-gradient(45deg,rgba(148,163,184,.07) 0px,rgba(148,163,184,.07) 7px,transparent 7px,transparent 14px),var(--bg);padding:8px}' +
      '.ac-card.is-locked.tier-rara .ac-locked-face{border-color:rgba(168,85,247,.52)}' +
      '.ac-card.is-locked.tier-epica .ac-locked-face{border-color:rgba(245,158,11,.58)}' +
      '.ac-locked-inner{flex:1;border-radius:12px;border:1.5px solid rgba(148,163,184,.28);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px}' +
      '.ac-qmark{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:28px;font-weight:800;color:var(--muted);border:2px solid rgba(148,163,184,.38);background:var(--card)}' +
      '.ac-card.is-locked.tier-rara .ac-qmark{color:#c084fc;border-color:rgba(168,85,247,.48)}' +
      '.ac-card.is-locked.tier-epica .ac-qmark{color:#fbbf24;border-color:rgba(245,158,11,.55)}' +
      'html[data-theme="light"] .ac-card.is-locked.tier-rara .ac-qmark{color:#7e22ce}' +
      'html[data-theme="light"] .ac-card.is-locked.tier-epica .ac-qmark{color:#b45309}' +
      '.ac-locked-lbl{font-size:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}' +

      /* Interactive 3-Card Pack Reveal Modal */
      '.ac-pack-bg{position:fixed;inset:0;background:rgba(7,12,20,.84);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:12px;z-index:1350}' +
      '.ac-pack-modal{background:var(--card);color:var(--fg);border:2px solid var(--accent,#38bdf8);border-radius:26px;padding:18px 16px;max-width:660px;width:100%;max-height:calc(100dvh - 24px);overflow-y:auto;box-shadow:0 24px 64px rgba(0,0,0,.55);animation:acPopIn .28s cubic-bezier(.22,1,.36,1)}' +
      '.ac-pack-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px}' +
      '.ac-pack-title{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:22px;font-weight:800;margin:0}' +
      '.ac-pack-pill{font-size:12.5px;font-weight:800;padding:4px 10px;border-radius:999px;background:var(--bg);border:1.5px solid var(--line)}' +
      '.ac-pack-sub{margin:0 0 14px;font-size:13.5px;color:var(--muted);text-align:center}' +
      '.ac-pack-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;width:100%;margin-bottom:14px}' +
      '@media(max-width:500px){.ac-pack-row{gap:8px}.ac-pack-modal{padding:14px 10px}}' +
      '.ac-pack-item{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;position:relative}' +
      '.ac-pack-slot{width:100%;aspect-ratio:3/4;min-height:192px;perspective:950px;position:relative}' +
      '@media(max-width:500px){.ac-pack-slot{min-height:158px}}' +
      '.ac-pack-card{position:relative;width:100%;height:100%;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .56s cubic-bezier(.22,1,.36,1);cursor:pointer;outline:none}' +
      '.ac-pack-card.state-front{transform:rotateY(180deg)}' +
      '.ac-pack-card.state-back{transform:rotateY(360deg)}' +
      '.ac-pack-card:not(.state-front):not(.state-back) .ac-reveal-back{visibility:hidden;opacity:0;pointer-events:none}' +
      '.ac-pack-card.state-front .ac-foil,.ac-pack-card.state-back .ac-foil{visibility:hidden;opacity:0;pointer-events:none}' +
      '.ac-pack-card.state-front .ac-reveal-back{visibility:hidden;opacity:0;pointer-events:none}' +
      '.ac-pack-card.state-back .ac-reveal-back{visibility:visible;opacity:1;pointer-events:auto}' +
      '.ac-foil{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;border:3px solid #38bdf8;background:linear-gradient(155deg,#1e3a5f,#0f172a 55%,#1e1b4b);color:#f8fafc;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.38)}' +
      '.ac-foil::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(-45deg,rgba(255,255,255,.06) 0px,rgba(255,255,255,.06) 8px,transparent 8px,transparent 16px)}' +
      '.ac-foil.tier-rara{border-color:#c084fc;background:linear-gradient(155deg,#4c1d95,#1e1b4b);animation:acPulseViolet 1.8s ease-in-out infinite}' +
      '.ac-foil.tier-epica{border-color:#fbbf24;background:linear-gradient(155deg,#78350f,#451a03 55%,#1e1b4b);animation:acPulseGold 1.4s ease-in-out infinite}' +
      '.ac-foil-icon{font-size:32px;line-height:1;filter:drop-shadow(0 3px 8px rgba(0,0,0,.4))}' +
      '.ac-foil-txt{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}' +
      '.ac-reveal-front{transform:rotateY(180deg)}' +
      '.ac-reveal-back{transform:rotateY(360deg)}' +
      '.ac-tag-new{font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(34,197,94,.2);border:1.5px solid #22c55e;color:#4ade80;min-height:24px;display:inline-flex;align-items:center;gap:4px}' +
      'html[data-theme="light"] .ac-tag-new{color:#15803d;background:#dcfce7}' +
      '.ac-tag-dup{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(245,158,11,.18);border:1.5px solid #f59e0b;color:#fbbf24;min-height:24px;display:inline-flex;align-items:center;gap:3px}' +
      'html[data-theme="light"] .ac-tag-dup{color:#b45309;background:#fef3c7}' +
      '.ac-tag-wait{font-size:11px;font-weight:700;color:var(--muted);min-height:24px;display:inline-flex;align-items:center}' +
      '.ac-pack-acts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}' +
      '.ac-act-btn{flex:1;min-width:165px;border:none;border-radius:16px;padding:11px 14px;font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:16px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}' +
      '.ac-act-main{background:var(--green,#22c55e);color:var(--on-green,#fff);box-shadow:0 4px 0 var(--green-dark,#15803d)}' +
      '.ac-act-alt{background:var(--bg);color:var(--fg);border:2px solid var(--line)}' +
      '.ac-act-btn:disabled{opacity:.5;cursor:not-allowed}' +
      '.ac-spark{position:absolute;left:50%;top:45%;width:9px;height:9px;border-radius:50%;pointer-events:none;z-index:20;animation:acSpark .68s cubic-bezier(.16,1,.3,1) forwards}' +
      '@media(prefers-reduced-motion:reduce){.ac-card,.ac-pack-card{transition:none}.ac-card::after,.ac-foil{animation:none!important}.ac-spark{display:none}}' +
      ':root[data-fx="off"] .ac-card::after,:root[data-fx="off"] .ac-foil{animation:none!important}';
    document.head.appendChild(st);
  }

  function renderFrontFace(card, extraCls) {
    var ti = tierInfo(card.tier, card.tierLabel);
    var acStyle = card.accent ? ' style="--ac-c:' + esc(card.accent) + '"' : '';
    var art = card.artSvg
      ? card.artSvg
      : '<div class="ac-crest" aria-hidden="true">' + esc(card.emo || '✨') + '</div>';
    return '<div class="ac-face ac-front ' + (extraCls || '') + '"' + acStyle + '>' +
      '<div class="ac-f-top">' +
        '<span class="ac-idx">#' + pad2(card.index || 0) + '</span>' +
        '<span class="ac-badge ' + ti.key + '">' + esc(ti.badge) + '</span>' +
      '</div>' +
      '<div class="ac-art">' + art + '</div>' +
      '<div class="ac-title">' + esc(card.title) + '</div>' +
      '<div class="ac-f-foot">↻ Toca para ler</div>' +
      (card.count > 1 ? '<span class="ac-dup">×' + card.count + '</span>' : '') +
    '</div>';
  }

  function renderBackFace(card, extraCls) {
    var acStyle = card.accent ? ' style="--ac-c:' + esc(card.accent) + '"' : '';
    var miniIcon = card.artSvg ? card.artSvg : esc(card.emo || '✨');
    return '<div class="ac-face ac-back ' + (extraCls || '') + '"' + acStyle + '>' +
      '<div class="ac-b-head">' +
        '<span class="ac-b-emo" aria-hidden="true">' + miniIcon + '</span>' +
        '<span class="ac-b-title">' + esc(card.title) + '</span>' +
      '</div>' +
      (card.meta ? '<div class="ac-b-meta">' + esc(card.meta) + '</div>' : '') +
      '<div class="ac-b-body">' +
        '<div>' + esc(card.fact) + '</div>' +
        (card.factPt ? '<div class="ac-b-pt" hidden>' + esc(card.factPt) + '</div>' : '') +
      '</div>' +
      '<div class="ac-b-foot">' +
        '<div style="display:flex;gap:4px;align-items:center">' +
          '<button type="button" class="ac-mini-btn" data-ac-say="1" aria-label="Ouvir curiosidade">🔊</button>' +
          (card.factPt ? '<button type="button" class="ac-mini-btn" data-ac-pt="1">PT</button>' : '') +
        '</div>' +
        '<span class="ac-flip-hint">↻ Virar</span>' +
      '</div>' +
    '</div>';
  }

  function albumHtml(opts) {
    injectStyles();
    var o = opts || {};
    var cards = o.cards || [];
    var total = cards.length;
    var ownedList = cards.filter(function (c) { return c.owned; });
    var owned = ownedList.length;
    var pct = total ? Math.round((owned / total) * 100) : 0;
    var raraOwned = ownedList.filter(function (c) { return c.tier === 'rara'; }).length;
    var raraTotal = cards.filter(function (c) { return c.tier === 'rara'; }).length;
    var epicaOwned = ownedList.filter(function (c) { return c.tier === 'epica'; }).length;
    var epicaTotal = cards.filter(function (c) { return c.tier === 'epica'; }).length;
    var packCost = o.packCost || 15;
    var dupeCoins = o.dupeCoins || 3;
    var coins = Number(o.coins || 0);
    var canBuy = coins >= packCost;
    var epLabel = o.epicLabel || 'Épicas';

    var gridHtml = cards.map(function (c) {
      var ti = tierInfo(c.tier, c.tierLabel);
      if (!c.owned) {
        return '<div class="ac-slot">' +
          '<div class="ac-card is-locked ' + ti.cls + '" aria-label="Carta misteriosa ' + esc(ti.badge) + '">' +
            '<div class="ac-face ac-locked-face">' +
              '<div class="ac-f-top">' +
                '<span class="ac-idx">#' + pad2(c.index || 0) + '</span>' +
                '<span class="ac-badge ' + ti.key + '">' + esc(ti.hint) + '</span>' +
              '</div>' +
              '<div class="ac-locked-inner">' +
                '<div class="ac-qmark">?</div>' +
                '<span class="ac-locked-lbl">Por descobrir</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      }
      return '<div class="ac-slot">' +
        '<div class="ac-card ' + ti.cls + '" role="button" tabindex="0" data-ac-id="' + esc(c.id) + '" aria-pressed="false" aria-label="' + esc(c.title) + ' — toca para virar">' +
          renderFrontFace(c) +
          renderBackFace(c) +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="ac-hero">' +
      '<div class="ac-hero-top">' +
        '<h2 class="ac-hero-title">' + esc(o.title || '🃏 Cartas de Curiosidades') + '</h2>' +
      '</div>' +
      '<div class="ac-prog-wrap" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div class="ac-prog-fill" style="width:' + pct + '%"></div>' +
      '</div>' +
      '<div class="ac-stat-row">' +
        '<span class="ac-stat">📚 ' + owned + '/' + total + '</span>' +
        (raraTotal ? '<span class="ac-stat rara">★ ' + raraOwned + '/' + raraTotal + '</span>' : '') +
        (epicaTotal ? '<span class="ac-stat epica">✦ ' + epicaOwned + '/' + epicaTotal + ' ' + esc(epLabel) + '</span>' : '') +
      '</div>' +
      '<p class="ac-hero-sub">Cada pacote traz 3 cartas • Repetidas devolvem +' + dupeCoins + ' 🪙</p>' +
      '<button type="button" class="ac-buy-btn" id="acBuyPack"' + (canBuy ? '' : ' disabled') + '>' +
        (canBuy ? ('🎁 Abrir Pacote de 3 Cartas (' + packCost + ' 🪙)') : ('Faltam ' + (packCost - coins) + ' moedas para abrir pacote')) +
      '</button>' +
    '</div>' +
    '<div class="ac-sec-head">' +
      '<span>Álbum de Cartas</span>' +
      '<span>' + owned + '/' + total + ' • Toca numa carta para virar</span>' +
    '</div>' +
    '<div class="ac-grid">' + gridHtml + '</div>';
  }

  function bindCardInteractions(container, cardsById, opts) {
    if (!container) return;
    var o = opts || {};
    container.querySelectorAll('.ac-card[data-ac-id]').forEach(function (el) {
      var id = el.getAttribute('data-ac-id');
      var card = cardsById[id];
      var toggleFlip = function () {
        var next = !el.classList.contains('is-flipped');
        el.classList.toggle('is-flipped', next);
        el.setAttribute('aria-pressed', next ? 'true' : 'false');
        playTone(next ? 560 : 440, 0.06, 'sine', 0.05);
      };
      el.onclick = toggleFlip;
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      };
      var sayBtn = el.querySelector('[data-ac-say]');
      if (sayBtn && card) {
        sayBtn.onclick = function (e) {
          e.stopPropagation();
          if (typeof o.onSpeak === 'function') o.onSpeak(card);
        };
      }
      var ptBtn = el.querySelector('[data-ac-pt]');
      if (ptBtn) {
        ptBtn.onclick = function (e) {
          e.stopPropagation();
          var ptEl = el.querySelector('.ac-b-pt');
          if (!ptEl) return;
          ptEl.hidden = !ptEl.hidden;
          ptBtn.textContent = ptEl.hidden ? 'PT' : 'EN';
        };
      }
    });
  }

  function bindAlbum(rootEl, opts) {
    if (!rootEl) return;
    var o = opts || {};
    var buyBtn = rootEl.querySelector('#acBuyPack');
    if (buyBtn && typeof o.onBuyPack === 'function') {
      buyBtn.onclick = function () { o.onBuyPack(); };
    }
    var map = {};
    (o.cards || []).forEach(function (c) { map[c.id] = c; });
    bindCardInteractions(rootEl, map, o);
  }

  function spawnSparks(parent, tier) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = tier === 'epica'
      ? ['#fde047', '#f59e0b', '#38bdf8', '#f472b6', '#ffffff']
      : tier === 'rara'
        ? ['#c084fc', '#e879f9', '#a855f7', '#ffffff']
        : ['#38bdf8', '#4ade80', '#facc15', '#ffffff'];
    var n = tier === 'epica' ? 16 : tier === 'rara' ? 11 : 7;
    for (var i = 0; i < n; i++) {
      var sp = document.createElement('span');
      sp.className = 'ac-spark';
      var ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.35;
      var dist = 46 + Math.random() * (tier === 'epica' ? 42 : 28);
      sp.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      sp.style.setProperty('--dy', (Math.sin(ang) * dist).toFixed(1) + 'px');
      sp.style.background = colors[i % colors.length];
      parent.appendChild(sp);
      (function (node) {
        setTimeout(function () { if (node && node.parentNode) node.parentNode.removeChild(node); }, 720);
      })(sp);
    }
  }

  function closePackReveal() {
    var existing = document.getElementById('ano6-pack-root');
    if (existing) existing.remove();
  }

  function openPackReveal(opts) {
    if (typeof document === 'undefined') return;
    injectStyles();
    closePackReveal();

    var o = opts || {};
    var pulled = o.pulled || [];
    var packCost = o.packCost || 15;
    var dupeCoins = o.dupeCoins || 3;
    var refund = Number(o.refund || 0);
    var revealed = pulled.map(function () { return false; });
    var facingBack = pulled.map(function () { return false; });

    var root = document.createElement('div');
    root.id = 'ano6-pack-root';
    root.innerHTML =
      '<div class="ac-pack-bg" id="acPackBg">' +
        '<div class="ac-pack-modal" role="dialog" aria-modal="true" aria-label="Pacote de 3 Cartas">' +
          '<div class="ac-pack-head">' +
            '<h3 class="ac-pack-title">🎁 O teu pacote!</h3>' +
            '<span class="ac-pack-pill" id="acPackProg">Reveladas: 0/' + pulled.length + '</span>' +
          '</div>' +
          '<p class="ac-pack-sub" id="acPackSub">Toca em cada carta brilhante para revelar — e toca outra vez para ler a curiosidade!</p>' +
          '<div class="ac-pack-row">' +
            pulled.map(function (p, i) {
              var c = p.card;
              var ti = tierInfo(c.tier, c.tierLabel);
              var foilIcon = ti.key === 'epica' ? '✦' : ti.key === 'rara' ? '★' : '🃏';
              return '<div class="ac-pack-item" data-pi="' + i + '">' +
                '<div class="ac-pack-slot">' +
                  '<div class="ac-pack-card ac-card ' + ti.cls + '" role="button" tabindex="0" data-pack-idx="' + i + '" aria-label="Carta ' + (i + 1) + ' por revelar">' +
                    '<div class="ac-foil ' + ti.cls + '">' +
                      '<span class="ac-foil-icon" aria-hidden="true">' + foilIcon + '</span>' +
                      '<span class="ac-foil-txt">Toca!</span>' +
                    '</div>' +
                    renderFrontFace(Object.assign({}, c, { count: 1 }), 'ac-reveal-front') +
                    renderBackFace(c, 'ac-reveal-back') +
                  '</div>' +
                '</div>' +
                '<span class="ac-tag-wait" id="acTag' + i + '">Por abrir</span>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="ac-pack-acts" id="acPackActs">' +
            '<button type="button" class="ac-act-btn ac-act-alt" id="acRevealAll">✨ Virar todas</button>' +
            '<button type="button" class="ac-act-btn ac-act-main" id="acPackDone">📚 Guardar no Álbum</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);

    function finishRevealUI() {
      var count = revealed.filter(Boolean).length;
      var prog = document.getElementById('acPackProg');
      if (prog) prog.textContent = 'Reveladas: ' + count + '/' + pulled.length;
      var allDone = count === pulled.length;
      if (allDone) {
        var sub = document.getElementById('acPackSub');
        if (sub) {
          var newCount = pulled.filter(function (p) { return !p.isDup; }).length;
          sub.textContent = newCount > 0
            ? ('Conseguiste ' + newCount + (newCount === 1 ? ' carta nova' : ' cartas novas') + (refund ? (' • +' + refund + ' 🪙 de repetidas') : '') + ' · Toca para ler!')
            : ('Todas repetidas — recebeste +' + refund + ' 🪙 de volta!');
        }
        var revAll = document.getElementById('acRevealAll');
        if (revAll) {
          var canAgain = typeof o.canBuyAnother === 'function' ? o.canBuyAnother() : !!o.canBuyAnother;
          if (canAgain && typeof o.onBuyAnother === 'function') {
            revAll.textContent = '🎁 Abrir outro (' + packCost + ' 🪙)';
            revAll.onclick = function () {
              closePackReveal();
              o.onBuyAnother();
            };
          } else {
            revAll.remove();
          }
        }
      }
    }

    function revealOne(i) {
      var cardEl = root.querySelector('.ac-pack-card[data-pack-idx="' + i + '"]');
      var itemEl = root.querySelector('.ac-pack-item[data-pi="' + i + '"]');
      var p = pulled[i];
      if (!cardEl || !p) return;
      if (!revealed[i]) {
        revealed[i] = true;
        facingBack[i] = false;
        cardEl.classList.add('state-front');
        cardEl.classList.remove('state-back');
        cardEl.setAttribute('aria-label', p.card.title + ' — toca para ler');
        var tag = document.getElementById('acTag' + i);
        if (tag) {
          tag.className = p.isDup ? 'ac-tag-dup' : 'ac-tag-new';
          tag.textContent = p.isDup ? ('Repetida +' + dupeCoins + ' 🪙') : '✨ NOVA!';
        }
        playRevealSfx(p.card.tier);
        if (itemEl) spawnSparks(itemEl, p.card.tier);
        finishRevealUI();
      } else {
        facingBack[i] = !facingBack[i];
        cardEl.classList.toggle('state-back', facingBack[i]);
        cardEl.classList.toggle('state-front', !facingBack[i]);
        playTone(facingBack[i] ? 560 : 440, 0.06, 'sine', 0.05);
      }
    }

    root.querySelectorAll('.ac-pack-card[data-pack-idx]').forEach(function (el) {
      var idx = Number(el.getAttribute('data-pack-idx'));
      el.onclick = function () { revealOne(idx); };
      el.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          revealOne(idx);
        }
      };
      var sayBtn = el.querySelector('[data-ac-say]');
      if (sayBtn) {
        sayBtn.onclick = function (e) {
          e.stopPropagation();
          if (typeof o.onSpeak === 'function') o.onSpeak(pulled[idx].card);
        };
      }
      var ptBtn = el.querySelector('[data-ac-pt]');
      if (ptBtn) {
        ptBtn.onclick = function (e) {
          e.stopPropagation();
          var ptEl = el.querySelector('.ac-b-pt');
          if (!ptEl) return;
          ptEl.hidden = !ptEl.hidden;
          ptBtn.textContent = ptEl.hidden ? 'PT' : 'EN';
        };
      }
    });

    var revAllBtn = document.getElementById('acRevealAll');
    if (revAllBtn) {
      revAllBtn.onclick = function () {
        pulled.forEach(function (_, idx) {
          if (!revealed[idx]) {
            setTimeout(function () { if (!revealed[idx]) revealOne(idx); }, idx * 140);
          }
        });
      };
    }

    var closeDone = function () {
      document.removeEventListener('keydown', keyFn);
      closePackReveal();
      if (typeof o.onDone === 'function') o.onDone();
    };
    var keyFn = function (e) { if (e.key === 'Escape') closeDone(); };
    document.addEventListener('keydown', keyFn);

    document.getElementById('acPackDone').onclick = closeDone;
    document.getElementById('acPackBg').onclick = function (e) {
      if (e.target.id === 'acPackBg') closeDone();
    };
  }

  window.Ano6Cards = {
    albumHtml: albumHtml,
    bindAlbum: bindAlbum,
    openPackReveal: openPackReveal,
    closePackReveal: closePackReveal
  };
})();
