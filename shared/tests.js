/* Dedicated Test Matrix Preparation ("Preparar Teste") for 6.º Ano
 * Automatically hidden when TESTS is empty or after each test's date (YYYY-MM-DD local time).
 *
 * Schema example for TESTS entries:
 * {
 *   id: 'mat-2026-12-22',
 *   subject: 'matematica', // matematica | ciencias | hgp | portugues | ingles | espanhol
 *   title: 'Teste de Matemática — Potências e Frações',
 *   date: '2026-12-22',    // YYYY-MM-DD (local time; visible up to & including this date)
 *   notes: 'Levar régua, esquadro e lápis bem afiado.',
 *   unitIds: ['u1', 'u3'],
 *   topics: [
 *     'Potências de expoente natural e regras operatórias',
 *     'Decomposição em fatores primos, m.d.c. e m.m.c.'
 *   ],
 *   questions: [
 *     {
 *       q: 'Qual é o valor de 2⁴?',
 *       hint: 'Multiplica 2 por si próprio 4 vezes.',
 *       o: ['8', '16', '32'],
 *       a: 1,
 *       ex: '2⁴ = 2 × 2 × 2 × 2 = 16.',
 *       lang: 'pt-PT'
 *     }
 *   ]
 * }
 */
(function () {
  'use strict';

  var PROG_KEY = 'ano6_test_prog_v1';

  var TESTS = [];

  var SUBJECT_META = {
    matematica: { name: 'Matemática', icon: '🦫', lang: 'pt-PT', c: '#218200', darkC: '#58cc02' },
    ciencias:   { name: 'Ciências Naturais', icon: '🐢', lang: 'pt-PT', c: '#0b827c', darkC: '#2dd4bf' },
    hgp:        { name: 'HGP', icon: '🦊', lang: 'pt-PT', c: '#0a76ba', darkC: '#38bdf8' },
    portugues:  { name: 'Português', icon: '🐱', lang: 'pt-PT', c: '#d1176b', darkC: '#f472b6' },
    ingles:     { name: 'Inglês', icon: '🦉', lang: 'en-GB', c: '#7c3aed', darkC: '#c084fc' },
    espanhol:   { name: 'Espanhol', icon: '🦜', lang: 'es-ES', c: '#c94706', darkC: '#fb923c' }
  };

  var MONTHS_PT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function todayIso() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseIsoDate(iso) {
    var parts = String(iso || '').split('-');
    if (parts.length !== 3) return null;
    var y = Number(parts[0]);
    var m = Number(parts[1]);
    var d = Number(parts[2]);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  function daysUntil(iso) {
    var target = parseIsoDate(iso);
    var now = parseIsoDate(todayIso());
    if (!target || !now) return 0;
    return Math.round((target.getTime() - now.getTime()) / 86400000);
  }

  function formatPtDate(iso) {
    var d = parseIsoDate(iso);
    if (!d) return String(iso || '');
    return d.getDate() + ' ' + MONTHS_PT[d.getMonth()];
  }

  function countdownLabel(iso) {
    var diff = daysUntil(iso);
    if (diff <= 0) return 'Hoje!';
    if (diff === 1) return 'Amanhã';
    return 'Faltam ' + diff + ' dias';
  }

  function getActiveTests(subjectId) {
    var today = todayIso();
    return TESTS
      .filter(function (t) {
        if (!t || !t.date || !/^\d{4}-\d{2}-\d{2}$/.test(t.date)) return false;
        if (today > t.date) return false;
        if (subjectId && t.subject !== subjectId) return false;
        return true;
      })
      .slice()
      .sort(function (a, b) {
        return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
      });
  }

  function findTest(testId) {
    for (var i = 0; i < TESTS.length; i++) {
      if (TESTS[i] && TESTS[i].id === testId) return TESTS[i];
    }
    return null;
  }

  function readAllProg() {
    try {
      var raw = localStorage.getItem(PROG_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function writeAllProg(obj) {
    try {
      localStorage.setItem(PROG_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  function getTestProg(testId) {
    var all = readAllProg();
    var p = all[testId];
    if (!p || typeof p !== 'object') {
      return { checked: {}, best: 0, total: 0, runs: 0 };
    }
    return {
      checked: p.checked && typeof p.checked === 'object' ? p.checked : {},
      best: typeof p.best === 'number' ? p.best : 0,
      total: typeof p.total === 'number' ? p.total : 0,
      runs: typeof p.runs === 'number' ? p.runs : 0
    };
  }

  function countCheckedTopics(t, prog) {
    var topics = Array.isArray(t.topics) ? t.topics : [];
    var done = 0;
    for (var i = 0; i < topics.length; i++) {
      if (prog.checked && prog.checked[String(i)]) done++;
    }
    return { done: done, total: topics.length };
  }

  function injectStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('ano6-tests-css')) return;
    var st = document.createElement('style');
    st.id = 'ano6-tests-css';
    st.textContent =
      '.tprep-hub{margin:14px 0 18px}' +
      '.tprep-list{display:grid;grid-template-columns:1fr;gap:12px}' +
      '@media(min-width:680px){.tprep-list.multi{grid-template-columns:repeat(2,1fr)}}' +
      '.tprep-card,.tprep-sec{background:var(--card);border:2px solid var(--accent);border-radius:22px;padding:16px 18px;box-shadow:0 4px 16px var(--shadow,rgba(0,0,0,.14)),inset 0 1px 0 var(--card-sheen,rgba(255,255,255,.06))}' +
      '.tprep-sec{margin:14px 0 18px}' +
      '.tprep-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}' +
      '.tprep-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:13px;font-weight:800;background:var(--accent-soft);color:var(--accent-ink,var(--accent))}' +
      '.tprep-date{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:999px;font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:13px;font-weight:800;background:var(--yellow-soft);color:var(--fg);border:1.5px solid var(--yellow)}' +
      '.tprep-title{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:20px;font-weight:800;line-height:1.2;color:var(--fg);margin:0}' +
      '.tprep-notes{margin:6px 0 0;font-size:15px;color:var(--muted)}' +
      '.tprep-meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}' +
      '.tprep-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:700;background:var(--bg);border:1.5px solid var(--line);color:var(--fg)}' +
      '.tprep-topics{display:flex;flex-direction:column;gap:7px;margin-top:12px}' +
      '.tprep-topic{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 12px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:var(--fg);font-size:15px;font-weight:600;cursor:pointer;transition:border-color .15s,background-color .15s}' +
      '.tprep-topic:hover{border-color:var(--accent)}' +
      '.tprep-topic.done{background:var(--green-soft);border-color:var(--green);color:var(--fg)}' +
      '.tprep-chk{width:22px;height:22px;border-radius:7px;border:2px solid var(--line-dark,var(--line));background:var(--card);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:14px;font-weight:800;color:var(--on-green,#fff)}' +
      '.tprep-topic.done .tprep-chk{background:var(--green);border-color:var(--green)}' +
      '.tprep-go{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:12px;padding:11px 16px;border:none;border-radius:16px;background:var(--accent);color:var(--on-accent,#fff);font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:17px;font-weight:800;text-decoration:none;cursor:pointer;box-shadow:0 4px 0 var(--accent-dark,var(--accent))}' +
      '.tprep-go:active{transform:translateY(2px);box-shadow:0 1px 0 var(--accent-dark,var(--accent))}' +
      '.tprep-modal-bg{position:fixed;inset:0;background:rgba(12,18,24,.72);display:flex;align-items:center;justify-content:center;padding:14px;z-index:1200}' +
      '.tprep-modal{background:var(--card);color:var(--fg);border:2px solid var(--accent);border-radius:24px;padding:18px 20px;max-width:580px;width:100%;max-height:calc(100dvh - 28px);overflow-y:auto;box-shadow:0 20px 50px rgba(0,0,0,.45)}' +
      '.tprep-mhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}' +
      '.tprep-pbar{height:10px;border-radius:999px;background:var(--bg);border:1.5px solid var(--line);overflow:hidden;margin-bottom:14px}' +
      '.tprep-pbar>i{display:block;height:100%;background:var(--green);transition:width .25s ease}' +
      '.tprep-q{font-family:var(--font-display,var(--display,"Baloo 2",sans-serif));font-size:21px;font-weight:800;line-height:1.3;margin:0 0 10px}' +
      '.tprep-tools{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}' +
      '.tprep-tbtn{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--fg);font-size:14px;font-weight:700;cursor:pointer}' +
      '.tprep-hint{background:var(--yellow-soft);border:1.5px solid var(--yellow);border-radius:14px;padding:9px 12px;font-size:15px;margin-bottom:12px;color:var(--fg)}' +
      '.tprep-opts{display:flex;flex-direction:column;gap:9px}' +
      '.tprep-opt{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:12px 14px;border-radius:16px;border:2px solid var(--line);background:var(--bg);color:var(--fg);font-size:17px;font-weight:600;cursor:pointer;box-shadow:0 3px 0 var(--line-dark,var(--line))}' +
      '.tprep-opt:hover:not(:disabled){border-color:var(--accent)}' +
      '.tprep-opt.ok{background:var(--green-soft);border-color:var(--green)}' +
      '.tprep-opt.bad{background:var(--bad-soft,#ffdcdc);border-color:var(--bad,#cf2020)}' +
      '.tprep-num{width:28px;height:28px;border-radius:9px;background:var(--card);border:1.5px solid var(--line);display:inline-flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;flex-shrink:0}' +
      '.tprep-fb{margin-top:12px;padding:12px 14px;border-radius:16px;border:2px solid var(--line);background:var(--bg);font-size:15px}' +
      '.tprep-fb.ok{background:var(--green-soft);border-color:var(--green)}' +
      '.tprep-fb.try{background:var(--try-soft,#ffebd1);border-color:var(--try,#b35800)}';
    document.head.appendChild(st);
  }

  function hubSectionHtml() {
    var active = getActiveTests();
    if (!active.length) return '';
    injectStyles();
    var multi = active.length > 1 ? ' multi' : '';
    var heading = active.length > 1 ? '🎯 Próximos Testes' : '🎯 Próximo Teste';
    return '<div class="tprep-hub">' +
      '<h2 class="sec-h" style="margin-top:8px">' + heading + '</h2>' +
      '<div class="tprep-list' + multi + '">' +
      active.map(function (t) {
        var meta = SUBJECT_META[t.subject] || { name: t.subject, icon: '📝' };
        var prog = getTestProg(t.id);
        var tc = countCheckedTopics(t, prog);
        var qLen = Array.isArray(t.questions) ? t.questions.length : 0;
        return '<div class="tprep-card">' +
          '<div class="tprep-head">' +
            '<span class="tprep-badge">' + meta.icon + ' ' + esc(meta.name) + '</span>' +
            '<span class="tprep-date">📅 ' + esc(formatPtDate(t.date)) + ' · ' + esc(countdownLabel(t.date)) + '</span>' +
          '</div>' +
          '<h3 class="tprep-title">' + esc(t.title || ('Teste de ' + meta.name)) + '</h3>' +
          (t.notes ? '<p class="tprep-notes">' + esc(t.notes) + '</p>' : '') +
          '<div class="tprep-meta">' +
            (tc.total ? '<span class="tprep-pill">✓ ' + tc.done + '/' + tc.total + ' tópicos</span>' : '') +
            (qLen ? '<span class="tprep-pill">🎯 ' + qLen + ' perguntas' + (prog.runs ? ' · Melhor: ' + prog.best + '/' + qLen : '') + '</span>' : '') +
          '</div>' +
          '<a class="tprep-go" href="./' + esc(t.subject) + '/#teste">Estudar para o teste →</a>' +
        '</div>';
      }).join('') +
      '</div></div>';
  }

  function subjectSectionHtml(subjectId) {
    var active = getActiveTests(subjectId);
    if (!active.length) return '';
    injectStyles();
    return active.map(function (t) {
      var prog = getTestProg(t.id);
      var tc = countCheckedTopics(t, prog);
      var topics = Array.isArray(t.topics) ? t.topics : [];
      var qLen = Array.isArray(t.questions) ? t.questions.length : 0;
      var unitIds = Array.isArray(t.unitIds) ? t.unitIds : [];
      return '<section class="tprep-sec" id="teste" aria-label="Preparar Teste">' +
        '<div class="tprep-head">' +
          '<span class="tprep-badge">🎯 Preparar Teste</span>' +
          '<span class="tprep-date">📅 ' + esc(formatPtDate(t.date)) + ' · ' + esc(countdownLabel(t.date)) + '</span>' +
        '</div>' +
        '<h2 class="tprep-title">' + esc(t.title || 'Matéria do Teste') + '</h2>' +
        (t.notes ? '<p class="tprep-notes">' + esc(t.notes) + '</p>' : '') +
        '<div class="tprep-meta">' +
          (unitIds.length ? '<span class="tprep-pill">📚 Unidades da matriz: ' + esc(unitIds.map(function (u) { return u.toUpperCase(); }).join(', ')) + '</span>' : '') +
          (tc.total ? '<span class="tprep-pill" data-tprep-prog="' + esc(t.id) + '">✓ ' + tc.done + '/' + tc.total + ' tópicos revistos</span>' : '') +
          (qLen ? '<span class="tprep-pill" data-tprep-score="' + esc(t.id) + '">' + (prog.runs ? '🏆 Melhor: ' + prog.best + '/' + qLen : '🎯 ' + qLen + ' perguntas da matriz') + '</span>' : '') +
        '</div>' +
        (topics.length ? '<div class="tprep-topics">' + topics.map(function (top, idx) {
          var isDone = !!(prog.checked && prog.checked[String(idx)]);
          return '<button type="button" class="tprep-topic' + (isDone ? ' done' : '') + '" onclick="window.Ano6Tests&&window.Ano6Tests.toggleTopic(\'' + esc(t.id) + '\',' + idx + ',this)">' +
            '<span class="tprep-chk">' + (isDone ? '✓' : '') + '</span>' +
            '<span>' + esc(top) + '</span>' +
          '</button>';
        }).join('') + '</div>' : '') +
        (qLen ? '<button type="button" class="tprep-go" onclick="window.Ano6Tests&&window.Ano6Tests.openQuiz(\'' + esc(t.id) + '\')">🎯 Treinar matéria do teste (' + qLen + ' perguntas)</button>' : '') +
      '</section>';
    }).join('');
  }

  function toggleTopic(testId, idx, btnEl) {
    var t = findTest(testId);
    if (!t) return;
    var all = readAllProg();
    var p = getTestProg(testId);
    var key = String(idx);
    var next = !p.checked[key];
    if (next) p.checked[key] = true;
    else delete p.checked[key];
    all[testId] = p;
    writeAllProg(all);

    if (btnEl) {
      btnEl.classList.toggle('done', next);
      var chk = btnEl.querySelector('.tprep-chk');
      if (chk) chk.textContent = next ? '✓' : '';
    }
    if (typeof document !== 'undefined') {
      var tc = countCheckedTopics(t, p);
      var pill = document.querySelector('[data-tprep-prog="' + testId + '"]');
      if (pill) pill.textContent = '✓ ' + tc.done + '/' + tc.total + ' tópicos revistos';
    }
  }

  function speakText(text, lang) {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      var clean = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      var u = new SpeechSynthesisUtterance(clean);
      u.lang = lang || 'pt-PT';
      var slow = window.Ano6Profile && window.Ano6Profile.get && window.Ano6Profile.get().slow;
      u.rate = slow ? 0.78 : 0.96;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function stopSpeak() {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  var quizKeyHandler = null;

  function closeQuiz() {
    stopSpeak();
    if (typeof document === 'undefined') return;
    if (quizKeyHandler) {
      document.removeEventListener('keydown', quizKeyHandler);
      quizKeyHandler = null;
    }
    var root = document.getElementById('tprep-modal-root');
    if (root) root.remove();
  }

  function openQuiz(testId) {
    var t = findTest(testId);
    if (!t || !Array.isArray(t.questions) || !t.questions.length || typeof document === 'undefined') return;
    injectStyles();
    closeQuiz();

    var meta = SUBJECT_META[t.subject] || { name: t.subject, lang: 'pt-PT' };
    var qs = t.questions;
    var idx = 0;
    var score = 0;
    var answered = false;
    var chosen = -1;
    var showHint = false;

    var root = document.createElement('div');
    root.id = 'tprep-modal-root';
    document.body.appendChild(root);

    quizKeyHandler = function (e) {
      if (e.key === 'Escape') closeQuiz();
    };
    document.addEventListener('keydown', quizKeyHandler);

    function renderStep() {
      stopSpeak();
      if (idx >= qs.length) {
        var all = readAllProg();
        var p = getTestProg(t.id);
        p.runs = (p.runs || 0) + 1;
        p.total = qs.length;
        if (score > (p.best || 0)) p.best = score;
        all[t.id] = p;
        writeAllProg(all);

        var sp = document.querySelector('[data-tprep-score="' + t.id + '"]');
        if (sp) sp.textContent = '🏆 Melhor: ' + p.best + '/' + qs.length;

        root.innerHTML =
          '<div class="tprep-modal-bg" id="tprepBg">' +
            '<div class="tprep-modal" role="dialog" aria-modal="true">' +
              '<div class="tprep-mhead">' +
                '<span class="tprep-badge">🏆 Treino concluído</span>' +
                '<button type="button" class="tprep-tbtn" id="tprepClose">Fechar</button>' +
              '</div>' +
              '<h3 class="tprep-q">Acertaste ' + score + ' em ' + qs.length + ' perguntas!</h3>' +
              '<p class="tprep-notes">' + (score === qs.length ? 'Excelente preparação! Já dominas esta matriz.' : 'Muito bem! Podes repetir as vezes que quiseres antes do teste.') + '</p>' +
              '<button type="button" class="tprep-go" id="tprepRetry">↻ Repetir treino do teste</button>' +
            '</div>' +
          '</div>';
        document.getElementById('tprepClose').onclick = closeQuiz;
        document.getElementById('tprepBg').onclick = function (e) { if (e.target.id === 'tprepBg') closeQuiz(); };
        document.getElementById('tprepRetry').onclick = function () { idx = 0; score = 0; answered = false; chosen = -1; showHint = false; renderStep(); };
        return;
      }

      var cur = qs[idx];
      var pct = Math.round((idx / qs.length) * 100);
      var qLang = cur.lang || meta.lang || 'pt-PT';

      root.innerHTML =
        '<div class="tprep-modal-bg" id="tprepBg">' +
          '<div class="tprep-modal" role="dialog" aria-modal="true">' +
            '<div class="tprep-mhead">' +
              '<span class="tprep-badge">🎯 Pergunta ' + (idx + 1) + ' de ' + qs.length + '</span>' +
              '<button type="button" class="tprep-tbtn" id="tprepClose">✕ Sair</button>' +
            '</div>' +
            '<div class="tprep-pbar"><i style="width:' + pct + '%"></i></div>' +
            '<h3 class="tprep-q">' + cur.q + '</h3>' +
            '<div class="tprep-tools">' +
              '<button type="button" class="tprep-tbtn" id="tprepSpeak">🔊 Ouvir</button>' +
              (cur.hint ? '<button type="button" class="tprep-tbtn" id="tprepHintBtn">💡 Dica</button>' : '') +
            '</div>' +
            ((showHint && cur.hint) ? '<div class="tprep-hint">💡 ' + esc(cur.hint) + '</div>' : '') +
            '<div class="tprep-opts">' +
              cur.o.map(function (opt, oi) {
                var cls = 'tprep-opt';
                if (answered) {
                  if (oi === cur.a) cls += ' ok';
                  else if (oi === chosen) cls += ' bad';
                }
                return '<button type="button" class="' + cls + '" data-oi="' + oi + '"' + (answered ? ' disabled' : '') + '>' +
                  '<span class="tprep-num">' + (oi + 1) + '</span>' +
                  '<span>' + opt + '</span>' +
                '</button>';
              }).join('') +
            '</div>' +
            (answered ? (
              '<div class="tprep-fb ' + (chosen === cur.a ? 'ok' : 'try') + '">' +
                '<b>' + (chosen === cur.a ? '✓ Boa!' : 'Quase! A resposta certa está marcada a verde.') + '</b>' +
                (cur.ex ? '<div style="margin-top:4px">' + cur.ex + '</div>' : '') +
              '</div>' +
              '<button type="button" class="tprep-go" id="tprepNext">' + (idx + 1 >= qs.length ? 'Ver resultado →' : 'Seguinte →') + '</button>'
            ) : '') +
          '</div>' +
        '</div>';

      document.getElementById('tprepClose').onclick = closeQuiz;
      document.getElementById('tprepBg').onclick = function (e) { if (e.target.id === 'tprepBg') closeQuiz(); };
      document.getElementById('tprepSpeak').onclick = function () { speakText(cur.q, qLang); };

      var hb = document.getElementById('tprepHintBtn');
      if (hb) {
        hb.onclick = function () { showHint = !showHint; renderStep(); };
      }

      if (!answered) {
        root.querySelectorAll('[data-oi]').forEach(function (btn) {
          btn.onclick = function () {
            chosen = Number(btn.getAttribute('data-oi'));
            answered = true;
            if (chosen === cur.a) score++;
            renderStep();
          };
        });
      } else {
        document.getElementById('tprepNext').onclick = function () {
          idx++;
          answered = false;
          chosen = -1;
          showHint = false;
          renderStep();
        };
      }
    }

    renderStep();
  }

  window.Ano6Tests = {
    TESTS: TESTS,
    todayIso: todayIso,
    getActiveTests: getActiveTests,
    hubSectionHtml: hubSectionHtml,
    subjectSectionHtml: subjectSectionHtml,
    toggleTopic: toggleTopic,
    openQuiz: openQuiz,
    closeQuiz: closeQuiz
  };
})();
