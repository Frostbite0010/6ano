/* Shared 6.º Ano PT-PT Reward Arcade Games (60fps Canvas, Web Audio SFX, zero timers, zero game over)
 * 4 games: peggle (Bola Saltitante), merge (Fusão de Cristais), bricks (Quebra-Blocos), hopper (Salto nas Nuvens)
 */
(function () {
  'use strict';

  var LIST = [
    {
      id: 'peggle',
      emo: '🎯',
      name: 'Bola Saltitante',
      ic: '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#0f172a"/><circle cx="15" cy="18" r="4" fill="#38bdf8"/><circle cx="33" cy="18" r="4" fill="#fbbf24"/><circle cx="24" cy="28" r="4.5" fill="#4ade80"/><circle cx="24" cy="11" r="4" fill="#f8fafc" stroke="#fbbf24" stroke-width="2"/></svg>'
    },
    {
      id: 'merge',
      emo: '💎',
      name: 'Fusão de Cristais',
      ic: '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><circle cx="17" cy="29" r="11" fill="#f472b6"/><circle cx="32" cy="28" r="9" fill="#38bdf8"/><circle cx="24" cy="15" r="7.5" fill="#facc15"/><circle cx="22" cy="13" r="2" fill="#fff" opacity=".8"/></svg>'
    },
    {
      id: 'bricks',
      emo: '🧱',
      name: 'Quebra-Blocos',
      ic: '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><rect x="6" y="10" width="16" height="7" rx="3" fill="#fb7185"/><rect x="26" y="10" width="16" height="7" rx="3" fill="#fb923c"/><rect x="6" y="20" width="16" height="7" rx="3" fill="#4ade80"/><rect x="26" y="20" width="16" height="7" rx="3" fill="#38bdf8"/><rect x="13" y="37" width="22" height="5" rx="2.5" fill="#64748b"/><circle cx="24" cy="31" r="3.5" fill="#facc15"/></svg>'
    },
    {
      id: 'hopper',
      emo: '☁️',
      name: 'Salto nas Nuvens',
      ic: '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><rect x="6" y="30" width="36" height="10" rx="5" fill="#bae6fd"/><rect x="16" y="26" width="16" height="5" rx="2.5" fill="#f472b6"/><circle cx="24" cy="15" r="8" fill="#8b5cf6" stroke="#fff" stroke-width="2"/></svg>'
    }
  ];

  function has(id) {
    return id === 'peggle' || id === 'merge' || id === 'bricks' || id === 'hopper';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('ano6-games-css')) return;
    var st = document.createElement('style');
    st.id = 'ano6-games-css';
    st.textContent =
      '.ag-picker{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;margin-top:10px}' +
      '.ag-pick-btn{display:flex;align-items:center;gap:10px;width:100%;min-width:0;text-align:left;padding:12px 12px;border-radius:18px;border:2px solid var(--accent-dark,var(--accent));background:var(--accent);color:var(--on-accent,#fff);font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 4px 0 var(--accent-dark,var(--accent));transition:transform .1s,filter .15s}' +
      '.ag-pick-btn:hover{filter:brightness(1.06)}' +
      '.ag-pick-btn:active{transform:translateY(2px);box-shadow:0 1px 0 var(--accent-dark,var(--accent))}' +
      '.ag-pick-ic{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:34px;height:34px}' +
      '.ag-pick-ic svg{width:34px;height:34px;display:block}' +
      '.ag-pick-t{font-size:inherit;line-height:1.15;display:block;min-width:0;overflow-wrap:normal;word-break:normal}' +
      '@media(max-width:440px){.ag-picker{gap:8px}.ag-pick-btn{padding:10px 8px;gap:7px;font-size:14px}.ag-pick-ic,.ag-pick-ic svg{width:28px;height:28px}}' +
      '@media(max-width:360px){.ag-picker{gap:6px}.ag-pick-btn{padding:9px 7px;gap:6px;font-size:12.5px}.ag-pick-ic,.ag-pick-ic svg{width:24px;height:24px}}' +
      '.ag-bg{position:fixed;inset:0;background:rgba(10,16,24,.78);display:flex;align-items:center;justify-content:center;padding:10px;z-index:1300}' +
      '.ag-modal{background:var(--card);color:var(--fg);border:2px solid var(--accent);border-radius:24px;padding:14px 16px;max-width:500px;width:100%;max-height:calc(100dvh - 20px);overflow-y:auto;box-shadow:0 20px 54px rgba(0,0,0,.48)}' +
      '.ag-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}' +
      '.ag-title{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:20px;font-weight:800;margin:0}' +
      '.ag-hbtns{display:flex;align-items:center;gap:6px}' +
      '.ag-tbtn{display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--fg);font-size:13px;font-weight:700;cursor:pointer}' +
      '.ag-hud{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}' +
      '.ag-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);color:var(--fg);font-size:13px;font-weight:700}' +
      '.ag-stage{display:flex;justify-content:center;align-items:center}' +
      '.ag-canvas{display:block;max-width:100%;height:auto;border-radius:18px;border:2px solid var(--line);touch-action:none;user-select:none;-webkit-user-select:none}' +
      '.ag-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}' +
      '.ag-claim{flex:1;min-width:190px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 14px;border:none;border-radius:16px;background:var(--green);color:var(--on-green,#fff);font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 4px 0 var(--green-dark,#165900)}' +
      '.ag-claim.dim{opacity:.78}' +
      '.ag-claim:active{transform:translateY(2px);box-shadow:0 1px 0 var(--green-dark,#165900)}';
    document.head.appendChild(st);
  }

  function pickerHtml(fnName) {
    injectStyles();
    return '<div class="ag-picker">' +
      LIST.map(function (g) {
        return '<button type="button" class="ag-pick-btn" onclick="' + esc(fnName) + '(\'' + g.id + '\')">' +
          '<span class="ag-pick-ic" aria-hidden="true">' + g.ic + '</span>' +
          '<span class="ag-pick-t">' + esc(g.name) + '</span>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  var audioCtx = null;
  var localMute = false;

  function isSfxOn() {
    if (localMute) return false;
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

  function playTone(freq, dur, type, vol) {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(vol || 0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (dur || 0.09));
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + (dur || 0.09));
    } catch (e) {}
  }

  function playChord(freqs) {
    freqs.forEach(function (f, i) {
      setTimeout(function () { playTone(f, 0.2, 'triangle', 0.12); }, i * 55);
    });
  }

  function canvasPos(canvas, cx, cy) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (cx - r.left) * (canvas.width / r.width),
      y: (cy - r.top) * (canvas.height / r.height)
    };
  }

  var activeCleanup = null;

  function close() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
    if (typeof document !== 'undefined') {
      var root = document.getElementById('ano6-game-root');
      if (root) root.remove();
    }
  }

  function open(opts) {
    if (typeof document === 'undefined') return;
    var o = opts || {};
    var gid = has(o.gameId) ? o.gameId : 'peggle';
    var subject = o.subject || 'matematica';
    var gMeta = LIST.filter(function (x) { return x.id === gid; })[0] || LIST[0];

    injectStyles();
    close();

    var claimed = false;
    var hasStarted = false;
    var rewardCoins = 5;
    var summaryPt = 'Jogaste ' + gMeta.name + '!';
    var roundReady = false;

    function markStarted() {
      if (hasStarted) return;
      hasStarted = true;
      if (typeof o.onStart === 'function') o.onStart();
    }

    var root = document.createElement('div');
    root.id = 'ano6-game-root';
    root.innerHTML =
      '<div class="ag-bg" id="agBg">' +
        '<div class="ag-modal" role="dialog" aria-modal="true" aria-label="' + esc(gMeta.name) + '">' +
          '<div class="ag-head">' +
            '<h3 class="ag-title">' + gMeta.emo + ' ' + esc(gMeta.name) + '</h3>' +
            '<div class="ag-hbtns">' +
              '<button type="button" class="ag-tbtn" id="agMute">' + (isSfxOn() ? '🔊 Som' : '🔇 Mudo') + '</button>' +
              '<button type="button" class="ag-tbtn" id="agClose">✕</button>' +
            '</div>' +
          '</div>' +
          '<div class="ag-hud" id="agHud"></div>' +
          '<div class="ag-stage" id="agStage"></div>' +
          '<div class="ag-actions">' +
            '<button type="button" class="ag-claim dim" id="agClaim">🏆 Recolher +5 🪙</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);

    var hudEl = document.getElementById('agHud');
    var stageEl = document.getElementById('agStage');
    var claimBtn = document.getElementById('agClaim');
    var muteBtn = document.getElementById('agMute');

    function setReward(coins, summary, ready) {
      rewardCoins = Math.max(5, Math.min(9, coins));
      if (summary) summaryPt = summary;
      roundReady = !!ready;
      claimBtn.textContent = (roundReady ? '🎉 Recolher +' : '🏆 Recolher +') + rewardCoins + ' 🪙';
      claimBtn.classList.toggle('dim', !roundReady);
    }

    function setHud(pills) {
      hudEl.innerHTML = pills.map(function (t) { return '<span class="ag-pill">' + t + '</span>'; }).join('');
    }

    function doClaim() {
      if (claimed) return;
      claimed = true;
      playChord([523, 659, 784, 1047]);
      close();
      if (typeof o.onReward === 'function') o.onReward(rewardCoins, summaryPt);
    }

    function doCancel() {
      if (hasStarted) {
        doClaim();
        return;
      }
      close();
      if (typeof o.onClose === 'function') o.onClose();
    }

    claimBtn.onclick = doClaim;
    document.getElementById('agClose').onclick = doCancel;
    document.getElementById('agBg').onclick = function (e) { if (e.target.id === 'agBg') doCancel(); };
    muteBtn.onclick = function () {
      localMute = !localMute;
      muteBtn.textContent = isSfxOn() ? '🔊 Som' : '🔇 Mudo';
      if (isSfxOn()) playTone(660, 0.08, 'triangle', 0.12);
    };

    var keyFn = function (e) { if (e.key === 'Escape') doCancel(); };
    document.addEventListener('keydown', keyFn);

    var gameCleanup = null;
    if (gid === 'peggle') gameCleanup = runPeggle();
    else if (gid === 'merge') gameCleanup = runMerge();
    else if (gid === 'bricks') gameCleanup = runBricks();
    else gameCleanup = runHopper();

    activeCleanup = function () {
      document.removeEventListener('keydown', keyFn);
      if (typeof gameCleanup === 'function') gameCleanup();
    };

    // ---------------- 1. BOLA SALTITANTE ----------------
    function runPeggle() {
      var W = 400, H = 430;
      stageEl.innerHTML = '<canvas class="ag-canvas" id="agC" width="' + W + '" height="' + H + '" style="background:#0f172a"></canvas>';
      var canvas = document.getElementById('agC');
      var ctx = canvas.getContext('2d');
      var NOTES = [523, 587, 659, 698, 784, 880, 988, 1047, 1175];
      var pegs = [], particles = [], orb = null, ballsLeft = 5, extraBalls = 0, roundEnded = false, score = 0, bonus = 0;
      var aimAngle = Math.PI / 2, bucketX = W / 2, bucketDir = 1.65, raf = 0;

      function build() {
        pegs = []; particles = []; orb = null; ballsLeft = 5; extraBalls = 0; roundEnded = false; score = 0; bonus = 0;
        for (var r = 0; r < 6; r++) {
          var cols = r % 2 === 0 ? 7 : 6;
          var sp = 49;
          var sx = (W - (cols - 1) * sp) / 2;
          var y = 110 + r * 40;
          for (var c = 0; c < cols; c++) {
            var isGold = (r === 1 && (c === 1 || c === 4)) || (r === 3 && c === 3) || (r === 4 && (c === 0 || c === 5));
            var isGreen = r === 2 && c === 3;
            pegs.push({
              x: sx + c * sp + (r % 2 ? 0 : (c % 2 ? 3 : -3)),
              y: y, r: 9.5,
              type: isGreen ? 'green' : isGold ? 'gold' : 'blue',
              hit: false, flash: 0
            });
          }
        }
        syncHud();
      }

      function syncHud() {
        setHud(['⚪ Bolas: ' + ballsLeft, '✨ Pontos: ' + score, '🪙 Bónus: +' + Math.min(4, bonus)]);
        setReward(5 + Math.min(4, bonus), 'Fizeste ' + score + ' pontos na Bola Saltitante!', roundEnded || ballsLeft === 0 || pegs.length === 0);
      }

      function burst(x, y, col, n) {
        for (var i = 0; i < n; i++) {
          var a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
          var s = 1.5 + Math.random() * 2.5;
          particles.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 2, col: col, life: 1 });
        }
      }

      function shoot() {
        if (orb || ballsLeft <= 0 || roundEnded) return;
        markStarted();
        ballsLeft--;
        orb = {
          x: W / 2 + Math.cos(aimAngle) * 24, y: 28 + Math.sin(aimAngle) * 24,
          vx: Math.cos(aimAngle) * 7.2, vy: Math.sin(aimAngle) * 7.2,
          r: 8, combo: 0, stall: 0, trail: []
        };
        playTone(440, 0.08, 'triangle', 0.13);
        syncHud();
      }

      function aim(cx, cy) {
        var p = canvasPos(canvas, cx, cy);
        aimAngle = Math.max(0.22, Math.min(Math.PI - 0.22, Math.atan2(p.y - 28, p.x - W / 2)));
      }

      canvas.onpointermove = function (e) { aim(e.clientX, e.clientY); };
      canvas.onpointerdown = function (e) { aim(e.clientX, e.clientY); shoot(); };

      function step() {
        bucketX += bucketDir;
        if (bucketX > W - 50) { bucketX = W - 50; bucketDir = -Math.abs(bucketDir); }
        if (bucketX < 50) { bucketX = 50; bucketDir = Math.abs(bucketDir); }

        if (orb) {
          orb.trail.push({ x: orb.x, y: orb.y });
          if (orb.trail.length > 9) orb.trail.shift();
          orb.vy += 0.18;
          orb.x += orb.vx;
          orb.y += orb.vy;

          if (orb.x < orb.r + 6) { orb.x = orb.r + 6; orb.vx = Math.abs(orb.vx) * 0.88; playTone(300, 0.04, 'sine', 0.06); }
          if (orb.x > W - orb.r - 6) { orb.x = W - orb.r - 6; orb.vx = -Math.abs(orb.vx) * 0.88; playTone(300, 0.04, 'sine', 0.06); }
          if (orb.y < orb.r + 6) { orb.y = orb.r + 6; orb.vy = Math.abs(orb.vy) * 0.85; }

          for (var i = 0; i < pegs.length; i++) {
            var p = pegs[i];
            var dx = orb.x - p.x, dy = orb.y - p.y;
            var dist = Math.hypot(dx, dy), minD = orb.r + p.r;
            if (dist < minD && dist > 0.001) {
              var nx = dx / dist, ny = dy / dist;
              orb.x = p.x + nx * minD; orb.y = p.y + ny * minD;
              var dot = orb.vx * nx + orb.vy * ny;
              orb.vx = (orb.vx - 2 * dot * nx) * 0.84;
              orb.vy = (orb.vy - 2 * dot * ny) * 0.84;
              if (!p.hit) {
                p.hit = true; p.flash = 1; orb.combo++;
                score += (p.type === 'gold' ? 50 : p.type === 'green' ? 40 : 20) * Math.min(4, Math.ceil(orb.combo / 2));
                if (p.type === 'gold' || p.type === 'green') bonus++;
                playTone(NOTES[Math.min(NOTES.length - 1, orb.combo - 1)], 0.1, 'triangle', 0.13);
                burst(p.x, p.y, p.type === 'gold' ? '#fbbf24' : p.type === 'green' ? '#4ade80' : '#38bdf8', 8);
                syncHud();
              }
            }
          }

          if (Math.hypot(orb.vx, orb.vy) < 0.7) orb.stall++; else orb.stall = 0;
          if (orb.stall > 35) { orb.vy -= 2.2; orb.vx += (Math.random() - 0.5) * 3; orb.stall = 0; }

          if (orb.y >= H - 28 && orb.y <= H - 8 && Math.abs(orb.x - bucketX) <= 44) {
            if (extraBalls < 2) { ballsLeft++; extraBalls++; }
            bonus += 2; score += 100;
            burst(orb.x, H - 20, '#fbbf24', 16);
            playChord([523, 659, 784, 1047]);
            orb = null;
            pegs = pegs.filter(function (pk) { return !pk.hit; });
            if (ballsLeft === 0 || pegs.length === 0) roundEnded = true;
            syncHud();
          } else if (orb && orb.y > H + 16) {
            pegs.forEach(function (pk) { if (pk.hit) burst(pk.x, pk.y, '#38bdf8', 5); });
            pegs = pegs.filter(function (pk) { return !pk.hit; });
            orb = null;
            if (pegs.length === 0) { bonus += 4; roundEnded = true; playChord([523, 659, 784, 1047]); }
            else if (ballsLeft === 0) { roundEnded = true; playChord([523, 659, 784]); }
            syncHud();
          }
        }

        particles.forEach(function (pt) { pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.05; pt.life -= 0.03; });
        particles = particles.filter(function (pt) { return pt.life > 0; });

        ctx.clearRect(0, 0, W, H);
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0f172a'); bg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

        if (!orb && ballsLeft > 0) {
          var tx = W / 2 + Math.cos(aimAngle) * 24, ty = 28 + Math.sin(aimAngle) * 24;
          var tvx = Math.cos(aimAngle) * 7.2, tvy = Math.sin(aimAngle) * 7.2;
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          for (var s = 0; s < 16; s++) {
            tvy += 0.18; tx += tvx; ty += tvy;
            if (s % 2 === 0) { ctx.beginPath(); ctx.arc(tx, ty, 2.5, 0, Math.PI * 2); ctx.fill(); }
          }
        }

        ctx.save(); ctx.translate(W / 2, 28); ctx.rotate(aimAngle);
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.roundRect(-8, -7, 30, 14, 7); ctx.fill(); ctx.restore();
        ctx.beginPath(); ctx.arc(W / 2, 28, 14, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.fill();

        pegs.forEach(function (pk) {
          var col = pk.type === 'gold' ? (pk.hit ? '#fde047' : '#f59e0b') : pk.type === 'green' ? (pk.hit ? '#86efac' : '#22c55e') : (pk.hit ? '#bae6fd' : '#0284c7');
          ctx.beginPath(); ctx.arc(pk.x, pk.y, pk.r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
          ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.stroke();
        });

        ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.roundRect(bucketX - 44, H - 26, 88, 18, 9); ctx.fill();
        ctx.fillStyle = '#111827'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center';
        ctx.fillText('BOLA EXTRA 🪙', bucketX, H - 13);

        if (orb) {
          orb.trail.forEach(function (pt, idx) {
            ctx.beginPath(); ctx.arc(pt.x, pt.y, (idx + 1) * 0.65, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(253,224,71,' + ((idx + 1) * 0.04) + ')'; ctx.fill();
          });
          ctx.beginPath(); ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
          ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fbbf24'; ctx.stroke();
        }

        particles.forEach(function (pt) {
          ctx.globalAlpha = pt.life; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = pt.col; ctx.fill();
        });
        ctx.globalAlpha = 1;

        if (!orb && (ballsLeft === 0 || pegs.length === 0)) {
          ctx.fillStyle = 'rgba(15,23,42,0.78)'; ctx.fillRect(0, H / 2 - 40, W, 80);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 19px system-ui'; ctx.textAlign = 'center';
          ctx.fillText('Ronda concluída! ✨ ' + score + ' pts', W / 2, H / 2 - 4);
          ctx.fillStyle = '#e2e8f0'; ctx.font = '13px system-ui';
          ctx.fillText('Toca em Recolher abaixo para receber as moedas', W / 2, H / 2 + 20);
        }
        raf = requestAnimationFrame(step);
      }

      build();
      raf = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf); canvas.onpointermove = null; canvas.onpointerdown = null; };
    }

    // ---------------- 2. FUSÃO DE CRISTAIS ----------------
    function runMerge() {
      var W = 370, H = 430;
      stageEl.innerHTML = '<canvas class="ag-canvas" id="agC" width="' + W + '" height="' + H + '" style="background:#0f172a"></canvas>';
      var canvas = document.getElementById('agC');
      var ctx = canvas.getContext('2d');
      var TIERS = [
        { r: 15, c1: '#fb7185', c2: '#e11d48', name: 'Rubi' },
        { r: 21, c1: '#fb923c', c2: '#ea580c', name: 'Âmbar' },
        { r: 27, c1: '#facc15', c2: '#ca8a04', name: 'Citrino' },
        { r: 34, c1: '#4ade80', c2: '#16a34a', name: 'Esmeralda' },
        { r: 42, c1: '#38bdf8', c2: '#0284c7', name: 'Safira' },
        { r: 51, c1: '#c084fc', c2: '#7c3aed', name: 'Ametista' },
        { r: 61, c1: '#f472b6', c2: '#db2777', name: 'Prisma' }
      ];
      var balls = [], particles = [], score = 0, merges = 0, curT = 0, nextT = 1, aimX = W / 2, cd = 0, dropsLeft = 18, roundEnded = false, settleT = 0, raf = 0;

      function reset() {
        balls = []; particles = []; score = 0; merges = 0; dropsLeft = 18; roundEnded = false; settleT = 0;
        curT = Math.floor(Math.random() * 3);
        nextT = Math.floor(Math.random() * 3);
        syncHud();
      }

      function syncHud() {
        var bonus = Math.min(4, Math.floor(merges / 3));
        setHud(['🔮 Cristais: ' + dropsLeft, '💎 Fusões: ' + merges, 'Próxima: ' + TIERS[nextT].name]);
        setReward(5 + bonus, 'Fizeste ' + merges + ' fusões de cristais!', roundEnded || merges >= 3);
      }

      function burst(x, y, col) {
        for (var i = 0; i < 12; i++) {
          var a = (Math.PI * 2 * i) / 12;
          particles.push({ x: x, y: y, vx: Math.cos(a) * 2.5, vy: Math.sin(a) * 2.5, r: 3.5, col: col, life: 1 });
        }
      }

      function move(cx) {
        var r = TIERS[curT].r;
        aimX = Math.max(r + 16, Math.min(W - r - 16, canvasPos(canvas, cx, 0).x));
      }

      canvas.onpointermove = function (e) { move(e.clientX); };
      canvas.onpointerdown = function (e) {
        move(e.clientX);
        if (cd > 0 || dropsLeft <= 0 || roundEnded) return;
        markStarted();
        dropsLeft--;
        settleT = 0;
        balls.push({ x: aimX, y: 46, vx: (Math.random() - 0.5) * 0.4, vy: 1, tier: curT, r: TIERS[curT].r, id: Math.random() });
        curT = nextT;
        nextT = Math.floor(Math.random() * 3);
        cd = 18;
        playTone(360 + curT * 50, 0.08, 'sine', 0.12);
        syncHud();
      };

      function drawGem(x, y, tier, alpha) {
        var t = TIERS[tier];
        ctx.save(); ctx.globalAlpha = alpha;
        var gr = ctx.createRadialGradient(x - t.r * 0.3, y - t.r * 0.3, t.r * 0.15, x, y, t.r);
        gr.addColorStop(0, t.c1); gr.addColorStop(1, t.c2);
        ctx.beginPath(); ctx.arc(x, y, t.r, 0, Math.PI * 2); ctx.fillStyle = gr; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.stroke();
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(x - t.r * 0.3, y - t.r * 0.08, Math.max(1.8, t.r * 0.1), 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + t.r * 0.3, y - t.r * 0.08, Math.max(1.8, t.r * 0.1), 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x, y + t.r * 0.06, t.r * 0.24, 0.2, Math.PI - 0.2);
        ctx.lineWidth = Math.max(1.5, t.r * 0.08); ctx.strokeStyle = '#111827'; ctx.stroke();
        ctx.restore();
      }

      function step() {
        if (cd > 0) cd--;
        balls.forEach(function (b) { b.vy += 0.28; b.vx *= 0.992; b.x += b.vx; b.y += b.vy; });
        var rem = {}, add = [];
        for (var iter = 0; iter < 4; iter++) {
          balls.forEach(function (b) {
            if (b.x < 14 + b.r) { b.x = 14 + b.r; b.vx = Math.abs(b.vx) * 0.45; }
            if (b.x > W - 14 - b.r) { b.x = W - 14 - b.r; b.vx = -Math.abs(b.vx) * 0.45; }
            if (b.y > H - 14 - b.r) { b.y = H - 14 - b.r; b.vy = -Math.abs(b.vy) * 0.35; b.vx *= 0.94; }
          });
          for (var i = 0; i < balls.length; i++) {
            var a = balls[i]; if (rem[a.id]) continue;
            for (var j = i + 1; j < balls.length; j++) {
              var b = balls[j]; if (rem[b.id]) continue;
              var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), md = a.r + b.r;
              if (d < md) {
                if (a.tier === b.tier && a.tier < TIERS.length - 1 && iter === 0) {
                  rem[a.id] = true; rem[b.id] = true;
                  var nt = a.tier + 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
                  add.push({ x: mx, y: my, vx: 0, vy: -2.2, tier: nt, r: TIERS[nt].r, id: Math.random() });
                  merges++; score += (nt + 1) * 20;
                  burst(mx, my, TIERS[nt].c1); playChord([440 + nt * 70, 554 + nt * 70]);
                  syncHud();
                } else if (d > 0.001) {
                  var nx = dx / d, ny = dy / d, ov = (md - d) * 0.5;
                  a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
                  var vel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                  if (vel < 0) { var imp = vel * 0.65; a.vx += nx * imp; a.vy += ny * imp; b.vx -= nx * imp; b.vy -= ny * imp; }
                }
              }
            }
          }
        }
        if (add.length || Object.keys(rem).length) {
          balls = balls.filter(function (b) { return !rem[b.id]; }).concat(add);
          if (dropsLeft === 0 && !roundEnded) settleT = 0;
        } else if (dropsLeft === 0 && !roundEnded) {
          settleT++;
          if (settleT >= 75) {
            roundEnded = true;
            playChord([523, 659, 784, 1047]);
            syncHud();
          }
        }
        if (balls.length > 20 && balls.some(function (b) { return b.y < 92 && Math.abs(b.vy) < 0.8; })) {
          balls.sort(function (a, b) { return a.tier - b.tier; });
          balls.splice(0, 4).forEach(function (c) { burst(c.x, c.y, '#fde047'); });
          playChord([523, 659, 784]);
        }
        particles.forEach(function (pt) { pt.x += pt.vx; pt.y += pt.vy; pt.life -= 0.035; });
        particles = particles.filter(function (pt) { return pt.life > 0; });

        ctx.clearRect(0, 0, W, H);
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0f172a'); bg.addColorStop(1, '#1e293b');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

        ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(12, 82); ctx.lineTo(12, H - 12); ctx.lineTo(W - 12, H - 12); ctx.lineTo(W - 12, 82); ctx.stroke();

        if (cd === 0 && dropsLeft > 0 && !roundEnded) {
          ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(aimX, 46); ctx.lineTo(aimX, H - 14); ctx.stroke(); ctx.setLineDash([]);
          drawGem(aimX, 46, curT, 0.92);
        }
        balls.forEach(function (b) { drawGem(b.x, b.y, b.tier, 1); });
        particles.forEach(function (pt) {
          ctx.globalAlpha = pt.life; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = pt.col; ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (roundEnded) {
          ctx.fillStyle = 'rgba(15,23,42,0.82)'; ctx.fillRect(0, H / 2 - 42, W, 84);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 19px system-ui'; ctx.textAlign = 'center';
          ctx.fillText('Ronda concluída! ✨ ' + merges + ' ' + (merges === 1 ? 'fusão' : 'fusões'), W / 2, H / 2 - 4);
          ctx.fillStyle = '#e2e8f0'; ctx.font = '13px system-ui';
          ctx.fillText('Toca em Recolher abaixo para receber as moedas', W / 2, H / 2 + 20);
        }
        raf = requestAnimationFrame(step);
      }

      reset();
      raf = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf); canvas.onpointermove = null; canvas.onpointerdown = null; };
    }

    // ---------------- 3. QUEBRA-BLOCOS ----------------
    function runBricks() {
      var W = 400, H = 410;
      stageEl.innerHTML = '<canvas class="ag-canvas" id="agC" width="' + W + '" height="' + H + '" style="background:#0f172a"></canvas>';
      var canvas = document.getElementById('agC');
      var ctx = canvas.getContext('2d');
      var COLS = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8'];
      var bricks = [], balls = [], caps = [], particles = [], padX = W / 2, padW = 84, wideT = 0, score = 0, broken = 0, reserveBalls = 2, roundEnded = false, raf = 0;

      function init() {
        bricks = []; caps = []; particles = []; padW = 84; wideT = 0; score = 0; broken = 0; reserveBalls = 2; roundEnded = false;
        for (var r = 0; r < 5; r++) {
          for (var c = 0; c < 8; c++) {
            bricks.push({ x: 14 + c * 47, y: 48 + r * 25, w: 42, h: 18, col: COLS[r], hp: r === 0 ? 2 : 1 });
          }
        }
        balls = [{ x: padX, y: H - 42, vx: 3, vy: -4, stuck: true }];
        syncHud();
      }

      function syncHud() {
        var bonus = bricks.length === 0 ? 4 : Math.min(3, Math.floor(broken / 10));
        setHud(['⚪ Bolas: ' + (balls.length + reserveBalls), '🧱 Blocos: ' + bricks.length, '✨ Pontos: ' + score]);
        setReward(5 + bonus, 'Partiste ' + broken + ' blocos no Quebra-Blocos!', roundEnded || broken >= 12);
      }

      function burst(x, y, col) {
        for (var i = 0; i < 7; i++) {
          var a = Math.random() * Math.PI * 2;
          particles.push({ x: x, y: y, vx: Math.cos(a) * 2.2, vy: Math.sin(a) * 2.2, col: col, life: 1 });
        }
      }

      function move(cx) { padX = Math.max(padW / 2 + 6, Math.min(W - padW / 2 - 6, canvasPos(canvas, cx, 0).x)); }
      canvas.onpointermove = function (e) { move(e.clientX); };
      canvas.onpointerdown = function (e) {
        move(e.clientX);
        if (roundEnded) return;
        var launched = false;
        balls.forEach(function (b) { if (b.stuck) { b.stuck = false; b.vx = 2.8 * (Math.random() > 0.5 ? 1 : -1); b.vy = -4.2; launched = true; } });
        if (launched) { markStarted(); playTone(520, 0.08, 'triangle', 0.12); }
      };

      function step() {
        if (wideT > 0) { wideT--; if (wideT === 0) padW = 84; }
        balls.forEach(function (b) {
          if (b.stuck) { b.x = padX; b.y = H - 42; return; }
          b.x += b.vx; b.y += b.vy;
          if (b.x < 8) { b.x = 8; b.vx = Math.abs(b.vx); playTone(320, 0.04, 'sine', 0.06); }
          if (b.x > W - 8) { b.x = W - 8; b.vx = -Math.abs(b.vx); playTone(320, 0.04, 'sine', 0.06); }
          if (b.y < 8) { b.y = 8; b.vy = Math.abs(b.vy); playTone(360, 0.04, 'sine', 0.06); }
          if (b.vy > 0 && b.y >= H - 38 && b.y <= H - 22 && Math.abs(b.x - padX) <= padW / 2 + 6) {
            b.vx = ((b.x - padX) / (padW / 2)) * 4.3;
            b.vy = -Math.max(3.6, Math.abs(b.vy)); b.y = H - 39;
            playTone(460, 0.06, 'triangle', 0.1);
          }
          for (var i = bricks.length - 1; i >= 0; i--) {
            var br = bricks[i];
            if (b.x + 7 > br.x && b.x - 7 < br.x + br.w && b.y + 7 > br.y && b.y - 7 < br.y + br.h) {
              if (b.x < br.x + 4 || b.x > br.x + br.w - 4) b.vx = -b.vx; else b.vy = -b.vy;
              br.hp--; score += 15; burst(br.x + br.w / 2, br.y + br.h / 2, br.col);
              if (br.hp <= 0) {
                bricks.splice(i, 1); broken++;
                playTone(620 + Math.random() * 180, 0.08, 'triangle', 0.11);
                if (Math.random() < 0.24) caps.push({ x: br.x + br.w / 2, y: br.y + br.h / 2, kind: Math.random() < 0.5 ? 'multi' : 'wide' });
              } else playTone(400, 0.05, 'square', 0.07);
              syncHud(); break;
            }
          }
        });
        balls = balls.filter(function (b) { return b.y < H + 18; });
        if (!roundEnded) {
          if (bricks.length === 0) {
            roundEnded = true;
            balls = [];
            caps = [];
            playChord([523, 659, 784, 1047]);
            syncHud();
          } else if (balls.length === 0) {
            if (reserveBalls > 0) {
              reserveBalls--;
              balls.push({ x: padX, y: H - 42, vx: 3, vy: -4, stuck: true });
            } else {
              roundEnded = true;
              caps = [];
              playChord([523, 659, 784]);
            }
            syncHud();
          }
        }
        for (var k = caps.length - 1; k >= 0; k--) {
          var cp = caps[k]; cp.y += 2.2;
          if (cp.y >= H - 36 && cp.y <= H - 16 && Math.abs(cp.x - padX) <= padW / 2 + 10) {
            if (cp.kind === 'multi' && balls.length < 4) {
              balls.push({ x: padX, y: H - 46, vx: -2.9, vy: -4, stuck: false });
              balls.push({ x: padX, y: H - 46, vx: 2.9, vy: -4, stuck: false });
            } else { padW = 128; wideT = 480; }
            playChord([587, 740, 880]); caps.splice(k, 1); syncHud();
          } else if (cp.y > H + 18) caps.splice(k, 1);
        }
        particles.forEach(function (pt) { pt.x += pt.vx; pt.y += pt.vy; pt.life -= 0.04; });
        particles = particles.filter(function (pt) { return pt.life > 0; });

        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
        bricks.forEach(function (br) {
          ctx.fillStyle = br.col; ctx.beginPath(); ctx.roundRect(br.x, br.y, br.w, br.h, 6); ctx.fill();
          if (br.hp > 1) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke(); }
        });
        caps.forEach(function (cp) {
          ctx.fillStyle = cp.kind === 'multi' ? '#c084fc' : '#38bdf8';
          ctx.beginPath(); ctx.roundRect(cp.x - 24, cp.y - 9, 48, 18, 9); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center';
          ctx.fillText(cp.kind === 'multi' ? '+BOLAS' : 'LARGA', cp.x, cp.y + 4);
        });
        ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.roundRect(padX - padW / 2, H - 30, padW, 13, 6.5); ctx.fill();
        balls.forEach(function (b) { ctx.beginPath(); ctx.arc(b.x, b.y, 7.2, 0, Math.PI * 2); ctx.fillStyle = '#fde047'; ctx.fill(); });
        particles.forEach(function (pt) { ctx.globalAlpha = pt.life; ctx.beginPath(); ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2); ctx.fillStyle = pt.col; ctx.fill(); });
        ctx.globalAlpha = 1;
        if (!roundEnded && balls.some(function (b) { return b.stuck; }) && bricks.length > 0) {
          ctx.fillStyle = 'rgba(226,232,240,0.78)'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
          ctx.fillText('Toca no ecrã para lançar a bola', W / 2, H - 62);
        }
        if (roundEnded) {
          ctx.fillStyle = 'rgba(15,23,42,0.82)'; ctx.fillRect(0, H / 2 - 42, W, 84);
          ctx.fillStyle = bricks.length === 0 ? '#4ade80' : '#fde047'; ctx.font = 'bold 19px system-ui'; ctx.textAlign = 'center';
          ctx.fillText(bricks.length === 0 ? ('Tabuleiro limpo! 🎉 ' + score + ' pts') : ('Ronda concluída! ✨ ' + broken + ' blocos'), W / 2, H / 2 - 4);
          ctx.fillStyle = '#e2e8f0'; ctx.font = '13px system-ui';
          ctx.fillText('Toca em Recolher abaixo para receber as moedas', W / 2, H / 2 + 20);
        }
        raf = requestAnimationFrame(step);
      }

      init();
      raf = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf); canvas.onpointermove = null; canvas.onpointerdown = null; };
    }

    // ---------------- 4. SALTO NAS NUVENS ----------------
    function runHopper() {
      var W = 370, H = 430, GOAL = 2200;
      stageEl.innerHTML = '<canvas class="ag-canvas" id="agC" width="' + W + '" height="' + H + '" style="background:#38bdf8"></canvas>';
      var canvas = document.getElementById('agC');
      var ctx = canvas.getContext('2d');
      var player = { x: W / 2, y: 372, vx: 0, vy: 0 }, targetX = W / 2, camY = 0;
      var clouds = [], coins = [], gotCoins = 0, won = false, started = false, raf = 0;

      var mascotCol = subject === 'matematica' ? '#995c2b' : subject === 'ciencias' ? '#16a34a' : subject === 'hgp' ? '#e67e30' : subject === 'portugues' ? '#ea8c45' : subject === 'espanhol' ? '#fb923c' : '#8b5cf6';

      function build() {
        player = { x: W / 2, y: 372, vx: 0, vy: 0 };
        targetX = W / 2; camY = 0; gotCoins = 0; won = false; started = false; clouds = []; coins = [];
        clouds.push({ x: W / 2, y: 388, w: 118, spring: false, mv: 0 });
        var y = 314;
        while (y > -GOAL + 100) {
          var cx = 54 + Math.random() * (W - 108);
          clouds.push({ x: cx, y: y, w: 84, spring: Math.random() < 0.22, mv: Math.random() < 0.28 ? (Math.random() > 0.5 ? 1.2 : -1.2) : 0 });
          if (Math.random() < 0.55) coins.push({ x: cx, y: y - 32, taken: false });
          y -= 64 + Math.random() * 20;
        }
        syncHud();
      }

      function syncHud() {
        var pct = Math.min(100, Math.max(0, Math.round((-camY / (GOAL - 200)) * 100)));
        var bonus = won ? 3 : Math.min(2, Math.floor(gotCoins / 4));
        setHud(['⭐ Altura: ' + pct + '%', '🪙 Moedas do céu: ' + gotCoins, 'Move para os lados']);
        setReward(5 + bonus + (gotCoins >= 8 ? 1 : 0), 'Subiste até ' + pct + '% e apanhaste ' + gotCoins + ' moedas no céu!', won || pct >= 35);
      }

      canvas.onpointermove = function (e) { targetX = canvasPos(canvas, e.clientX, 0).x; };
      canvas.onpointerdown = function (e) {
        targetX = canvasPos(canvas, e.clientX, 0).x;
        if (won) return;
        if (!started) {
          started = true;
          player.vy = -10.5;
          markStarted();
          playTone(523, 0.08, 'triangle', 0.12);
        }
      };

      function step() {
        if (started && !won) {
          player.x += (targetX - player.x) * 0.16;
          if (player.x < 18) player.x = 18;
          if (player.x > W - 18) player.x = W - 18;
          player.vy += 0.28; player.y += player.vy;

          clouds.forEach(function (cl) {
            if (cl.mv) { cl.x += cl.mv; if (cl.x < 48 || cl.x > W - 48) cl.mv = -cl.mv; }
            var sy = cl.y - camY, py = player.y - camY;
            if (player.vy > 0 && py >= sy - 22 && py <= sy + 10 && Math.abs(player.x - cl.x) <= cl.w / 2 + 12) {
              player.vy = cl.spring ? -14.2 : -9.4;
              playTone(cl.spring ? 784 : 523, 0.08, 'triangle', 0.11);
            }
          });
          coins.forEach(function (c) {
            if (!c.taken && Math.hypot(player.x - c.x, player.y - c.y) < 25) {
              c.taken = true; gotCoins++; playTone(880, 0.08, 'sine', 0.13); syncHud();
            }
          });
          if (player.y - camY < 175) { camY = player.y - 175; syncHud(); }
          if (player.y - camY > H - 24) { player.y = camY + H - 24; player.vy = -12.4; playTone(440, 0.08, 'sine', 0.09); }
          if (player.y < -GOAL + 80) { won = true; playChord([523, 659, 784, 1047]); syncHud(); }
        }

        ctx.clearRect(0, 0, W, H);
        var sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, '#1e3a8a'); sky.addColorStop(1, '#38bdf8');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

        var goalSY = (-GOAL + 40) - camY;
        if (goalSY > -60 && goalSY < H + 60) {
          ctx.fillStyle = '#fde047'; ctx.font = '38px system-ui'; ctx.textAlign = 'center';
          ctx.fillText('🌟', W / 2, goalSY);
        }

        clouds.forEach(function (cl) {
          var sy = cl.y - camY;
          if (sy < -30 || sy > H + 30) return;
          ctx.fillStyle = cl.spring ? '#fde047' : '#ffffff';
          ctx.beginPath(); ctx.roundRect(cl.x - cl.w / 2, sy, cl.w, 16, 8); ctx.fill();
          if (cl.spring) { ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.roundRect(cl.x - 16, sy - 6, 32, 7, 3); ctx.fill(); }
        });

        coins.forEach(function (c) {
          if (c.taken) return;
          var sy = c.y - camY; if (sy < -20 || sy > H + 20) return;
          ctx.beginPath(); ctx.arc(c.x, sy, 8.5, 0, Math.PI * 2);
          ctx.fillStyle = '#facc15'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#b45309'; ctx.stroke();
        });

        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, H - 8, W, 8);

        var py = player.y - camY - 12;
        ctx.save(); ctx.translate(player.x, py);
        ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fillStyle = mascotCol; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-5.5, -3, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(5.5, -3, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(-5, -3, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(6, -3, 2, 0, Math.PI * 2); ctx.fill();
        if (subject === 'matematica') {
          ctx.strokeStyle = '#111827'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(-5.5, -3, 6.2, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(5.5, -3, 6.2, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(-3, 2); ctx.lineTo(3, 2); ctx.lineTo(0, 6.5); ctx.closePath(); ctx.fill();
        ctx.restore();

        if (!started && !won) {
          ctx.fillStyle = 'rgba(15,23,42,0.58)'; ctx.beginPath(); ctx.roundRect(W / 2 - 140, H / 2 - 22, 280, 44, 14); ctx.fill();
          ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center';
          ctx.fillText('Toca no ecrã para começar a saltar!', W / 2, H / 2 + 5);
        }

        if (won) {
          ctx.fillStyle = 'rgba(15,23,42,0.8)'; ctx.fillRect(0, H / 2 - 42, W, 84);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 19px system-ui'; ctx.textAlign = 'center';
          ctx.fillText('Chegaste à Estrela! 🌟 (+' + gotCoins + ' moedas)', W / 2, H / 2 - 4);
          ctx.fillStyle = '#e2e8f0'; ctx.font = '13px system-ui';
          ctx.fillText('Toca em Recolher abaixo para receber as moedas', W / 2, H / 2 + 20);
        }
        raf = requestAnimationFrame(step);
      }

      build();
      raf = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf); canvas.onpointermove = null; canvas.onpointerdown = null; };
    }
  }

  window.Ano6Games = {
    LIST: LIST,
    has: has,
    pickerHtml: pickerHtml,
    open: open,
    close: close
  };
})();
