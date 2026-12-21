/* Shared 6.º Ano profile, theme/accessibility settings, PIN, and subject summary bridge */
(function () {
  'use strict';

  var PROFILE_KEY = 'ano6_profile_v1';
  var SKINS = [
    { id: 'classic', label: 'Clássico', minStars: 0, sw: 'linear-gradient(135deg,#0ea5e9,#22c55e)', themeLight: '#0f172a', themeDark: '#0f172a', subLight: '#218200', subDark: '#131f24' },
    { id: 'neon',    label: 'Meia-Noite Neon', minStars: 0, sw: 'linear-gradient(135deg,#4f46e5,#38bdf8)', themeLight: '#4f46e5', themeDark: '#0b1020' },
    { id: 'ocean',   label: 'Oceano', minStars: 0, sw: 'linear-gradient(135deg,#0284c7,#2dd4bf)', themeLight: '#0284c7', themeDark: '#0a1924' },
    { id: 'forest',  label: 'Floresta', minStars: 0, sw: 'linear-gradient(135deg,#15803d,#34d399)', themeLight: '#15803d', themeDark: '#0c1a14' },
    { id: 'sunset',  label: 'Pôr do Sol', minStars: 15, sw: 'linear-gradient(135deg,#ea580c,#f472b6)', themeLight: '#c2410c', themeDark: '#1c1219' },
    { id: 'gold',    label: 'Dourado Épico', minStars: 40, sw: 'linear-gradient(135deg,#d97706,#fde047)', themeLight: '#b45309', themeDark: '#15120d' }
  ];

  var SUBJECT_IDS = ['matematica', 'ciencias', 'hgp', 'portugues', 'ingles', 'espanhol'];
  var AVATAR_IDS = ['logo', 'matematica', 'ciencias', 'hgp', 'portugues', 'ingles', 'espanhol'];

  var SUBJECT_META = {
    matematica: { maxStars: 63,  cardsTotal: 18 },
    ciencias:   { maxStars: 72,  cardsTotal: 18 },
    hgp:        { maxStars: 168, cardsTotal: 24 },
    portugues:  { maxStars: 72,  cardsTotal: 18 },
    ingles:     { maxStars: 186, cardsTotal: 29 },
    espanhol:   { maxStars: 66,  cardsTotal: 18 }
  };

  var TITLES = [
    { id: 'explorador',   label: 'Explorador do 6.º Ano', req: 'Inicial',                check: function () { return true; } },
    { id: 'estrategista', label: 'Estrategista',          req: '10 estrelas',            check: function (s, st) { return s.totalStars >= 10; } },
    { id: 'colecionador', label: 'Caçador de Cartas',     req: '6 cartas',               check: function (s) { return s.totalCards >= 6; } },
    { id: 'focado',       label: 'Em Série',              req: '3 dias seguidos',        check: function (s) { return s.bestStreak >= 3; } },
    { id: 'mestre_mat',   label: 'Mestre dos Números',    req: '15★ Matemática',         check: function (s, st) { return (st.matematica && st.matematica.stars >= 15); } },
    { id: 'cientista',    label: 'Cientista Curioso',     req: '15★ Ciências',           check: function (s, st) { return (st.ciencias && st.ciencias.stars >= 15); } },
    { id: 'viajante',     label: 'Viajante no Tempo',     req: '15★ HGP',                check: function (s, st) { return (st.hgp && st.hgp.stars >= 15); } },
    { id: 'contador',     label: 'Mestre das Palavras',   req: '15★ Português',          check: function (s, st) { return (st.portugues && st.portugues.stars >= 15); } },
    { id: 'poliglota',    label: 'Poliglota',             req: '15★ Inglês + Espanhol',  check: function (s, st) { return (((st.ingles && st.ingles.stars) || 0) + ((st.espanhol && st.espanhol.stars) || 0)) >= 15; } },
    { id: 'lenda',        label: 'Lenda do 6.º Ano',      req: '80 estrelas',            check: function (s) { return s.totalStars >= 80; } }
  ];

  var DEFAULTS = {
    studentName: '',
    theme: null,
    skin: 'classic',
    favMascot: 'logo',
    titleId: 'explorador',
    lastSubject: null,
    lastVisitedAt: 0,
    lastSeenLevel: 0,
    slow: false,
    autoRead: false,
    alwaysHint: false,
    sfx: true,
    wideSpace: false,
    pin: null
  };

  function findSkin(id) {
    for (var i = 0; i < SKINS.length; i++) {
      if (SKINS[i].id === id) return SKINS[i];
    }
    return SKINS[0];
  }

  function isValidSkin(id) {
    for (var i = 0; i < SKINS.length; i++) {
      if (SKINS[i].id === id) return true;
    }
    return false;
  }

  function isValidSubject(id) {
    return SUBJECT_IDS.indexOf(id) !== -1;
  }

  function isValidAvatar(id) {
    return AVATAR_IDS.indexOf(id) !== -1;
  }

  function isValidTitle(id) {
    for (var i = 0; i < TITLES.length; i++) {
      if (TITLES[i].id === id) return true;
    }
    return false;
  }

  function detectCurrentSubject() {
    try {
      var p = (window.location && window.location.pathname) ? String(window.location.pathname) : '';
      var m = p.match(/\/(matematica|ciencias|hgp|portugues|ingles|espanhol)(?:\/|$)/i);
      return m ? m[1].toLowerCase() : null;
    } catch (e) {
      return null;
    }
  }

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function cleanName(s) {
    return String(s || '').trim().replace(/\s+/g, ' ').slice(0, 24);
  }

  function readRawProfile() {
    try {
      return safeParse(localStorage.getItem(PROFILE_KEY), null);
    } catch (e) {
      return null;
    }
  }

  function writeProfile(obj) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  function lsJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function seedIfNeeded() {
    var existing = readRawProfile();
    if (existing) {
      return Object.assign({}, DEFAULTS, existing);
    }

    var p = Object.assign({}, DEFAULTS);
    var mat = lsJson('bento_mat6_v1', null);
    var hgpName = lsJson('hgp6_studentname', '');
    var engName = lsJson('studentname', '');
    var hgpTheme = lsJson('hgp6_theme', null);
    var engTheme = lsJson('theme', null);
    var hgpPin = lsJson('hgp6_parentpin', null);
    var engPin = lsJson('parentpin', null);

    p.studentName = cleanName((mat && mat.studentName) || hgpName || engName || '');
    p.theme = (mat && mat.theme) || hgpTheme || engTheme || null;

    if (mat && mat.opts) {
      if (typeof mat.opts.slow === 'boolean') p.slow = mat.opts.slow;
      if (typeof mat.opts.autoRead === 'boolean') p.autoRead = mat.opts.autoRead;
      if (typeof mat.opts.alwaysHint === 'boolean') p.alwaysHint = mat.opts.alwaysHint;
      if (typeof mat.opts.sfx === 'boolean') p.sfx = mat.opts.sfx;
      if (typeof mat.opts.wideSpace === 'boolean') p.wideSpace = mat.opts.wideSpace;
    } else {
      var slow = lsJson('hgp6_slowaudio', lsJson('slowaudio', null));
      var autoRead = lsJson('hgp6_autoread', lsJson('autoread', null));
      var alwaysHint = lsJson('hgp6_alwayspt', lsJson('alwayspt', null));
      var sfx = lsJson('hgp6_quizsound', lsJson('quizsound', null));
      var wideSpace = lsJson('widespace', null);
      if (typeof slow === 'boolean') p.slow = slow;
      if (typeof autoRead === 'boolean') p.autoRead = autoRead;
      if (typeof alwaysHint === 'boolean') p.alwaysHint = alwaysHint;
      if (typeof sfx === 'boolean') p.sfx = sfx;
      if (typeof wideSpace === 'boolean') p.wideSpace = wideSpace;
    }

    var matPin = mat && mat.pin ? String(mat.pin) : null;
    p.pin = (matPin && matPin !== '1234') ? matPin : (hgpPin || engPin || matPin || null);

    writeProfile(p);
    return p;
  }

  function get() {
    return seedIfNeeded();
  }

  function set(patch) {
    if (!patch || typeof patch !== 'object') return get();
    var cur = seedIfNeeded();
    var next = Object.assign({}, cur);
    if ('studentName' in patch) next.studentName = cleanName(patch.studentName);
    if ('theme' in patch) next.theme = patch.theme === 'dark' || patch.theme === 'light' ? patch.theme : null;
    if ('skin' in patch) next.skin = isValidSkin(patch.skin) ? patch.skin : 'classic';
    if ('favMascot' in patch) next.favMascot = isValidAvatar(patch.favMascot) ? patch.favMascot : 'logo';
    if ('titleId' in patch) next.titleId = isValidTitle(patch.titleId) ? patch.titleId : 'explorador';
    if ('lastSubject' in patch) next.lastSubject = isValidSubject(patch.lastSubject) ? patch.lastSubject : null;
    if ('lastVisitedAt' in patch) next.lastVisitedAt = Number(patch.lastVisitedAt) || 0;
    if ('lastSeenLevel' in patch) {
      var lv = Math.floor(Number(patch.lastSeenLevel) || 0);
      next.lastSeenLevel = lv >= 0 ? lv : 0;
    }
    if ('slow' in patch && typeof patch.slow === 'boolean') next.slow = patch.slow;
    if ('autoRead' in patch && typeof patch.autoRead === 'boolean') next.autoRead = patch.autoRead;
    if ('alwaysHint' in patch && typeof patch.alwaysHint === 'boolean') next.alwaysHint = patch.alwaysHint;
    if ('sfx' in patch && typeof patch.sfx === 'boolean') next.sfx = patch.sfx;
    if ('wideSpace' in patch && typeof patch.wideSpace === 'boolean') next.wideSpace = patch.wideSpace;
    if ('pin' in patch) next.pin = patch.pin == null || patch.pin === '' ? null : String(patch.pin);
    writeProfile(next);
    return next;
  }

  function isDark(p) {
    var prof = p || get();
    if (prof.theme === 'dark') return true;
    if (prof.theme === 'light') return false;
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e) {
      return false;
    }
  }

  function applyDom() {
    var p = get();
    var root = document.documentElement;
    if (p.theme === 'dark' || p.theme === 'light') {
      root.setAttribute('data-theme', p.theme);
    } else {
      root.removeAttribute('data-theme');
    }
    if (p.wideSpace) {
      root.setAttribute('data-space', 'wide');
    } else {
      root.removeAttribute('data-space');
    }
    var skinId = isValidSkin(p.skin) ? p.skin : 'classic';
    root.setAttribute('data-skin', skinId);
    var skinDef = findSkin(skinId);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var dark = isDark(p);
      meta.setAttribute('content', dark ? skinDef.themeDark : skinDef.themeLight);
    }
    return p;
  }

  function getTotalStars(stats) {
    var st = stats || getSubjectStats();
    if (!st || typeof st !== 'object') return 0;
    var ids = ['matematica', 'ciencias', 'hgp', 'portugues', 'ingles', 'espanhol'];
    var total = 0;
    for (var i = 0; i < ids.length; i++) {
      var entry = st[ids[i]];
      if (entry && typeof entry.stars === 'number') total += entry.stars;
    }
    return total;
  }

  function isSkinUnlocked(skinId, totalStars) {
    var def = findSkin(skinId);
    var stars = typeof totalStars === 'number' ? totalStars : getTotalStars();
    return stars >= def.minStars;
  }

  function sumStars(obj) {
    if (!obj || typeof obj !== 'object') return 0;
    var total = 0;
    Object.keys(obj).forEach(function (k) {
      var v = obj[k];
      if (typeof v === 'number') total += v;
      else if (v && typeof v.stars === 'number') total += v.stars;
    });
    return total;
  }

  function countTruthy(obj) {
    if (Array.isArray(obj)) return obj.length;
    if (!obj || typeof obj !== 'object') return 0;
    var n = 0;
    Object.keys(obj).forEach(function (k) {
      if (obj[k]) n++;
    });
    return n;
  }

  function normEquip(head, face, neck, back) {
    return {
      head: head || null,
      face: face || null,
      neck: neck || null,
      back: back || null
    };
  }

  function readMatEquip(obj) {
    var eq = obj && obj.equipped;
    if (!eq || typeof eq !== 'object') return normEquip(null, null, null, null);
    return normEquip(eq.hat, eq.glasses, eq.scarf, eq.bag);
  }

  function readHgpEquip(key) {
    var w = lsJson(key, null);
    var eq = w && w.wear;
    if (!eq || typeof eq !== 'object') return normEquip(null, null, null, null);
    return normEquip(eq.head, eq.face, eq.neck, eq.back);
  }

  function getSubjectStats() {
    var mat = lsJson('bento_mat6_v1', null);
    var matStars = mat ? sumStars(mat.scores) : 0;
    var matHist = mat && Array.isArray(mat.history) ? mat.history.length : 0;
    var matStarted = !!(mat && (mat.mascotGender || matStars > 0 || matHist > 0 || (mat.coins && mat.coins !== 20)));

    var cn = lsJson('cn6_tico_v1', null);
    var cnStars = cn ? sumStars(cn.scores) : 0;
    var cnHist = cn && Array.isArray(cn.history) ? cn.history.length : 0;
    var cnStarted = !!(cn && (cn.mascotGender || cnStars > 0 || cnHist > 0 || (cn.coins && cn.coins !== 20)));

    var pt = lsJson('pt6_lino_v1', null);
    var ptStars = pt ? sumStars(pt.scores) : 0;
    var ptHist = pt && Array.isArray(pt.history) ? pt.history.length : 0;
    var ptStarted = !!(pt && (pt.mascotGender || ptStars > 0 || ptHist > 0 || (pt.coins && pt.coins !== 20)));

    var es = lsJson('es6_paco_v1', null);
    var esStars = es ? sumStars(es.scores) : 0;
    var esHist = es && Array.isArray(es.history) ? es.history.length : 0;
    var esStarted = !!(es && (es.mascotGender || esStars > 0 || esHist > 0 || (es.coins && es.coins !== 20)));

    var hgpStarsObj = lsJson('hgp6_quizstars', {});
    var hgpStars = sumStars(hgpStarsObj);
    var hgpCoins = Number(lsJson('hgp6_coins', 0)) || 0;
    var hgpStreakObj = lsJson('hgp6_streak', null);
    var hgpStreak = hgpStreakObj && typeof hgpStreakObj.count === 'number' ? hgpStreakObj.count : 0;
    var hgpBadges = countTruthy(lsJson('hgp6_badges', {}));
    var hgpCards = countTruthy(lsJson('hgp6_cards', {}));
    var hgpHist = lsJson('hgp6_quizhistory', []);
    var hgpGender = lsJson('hgp6_pipboy', null);
    var hgpStarted = !!(hgpGender !== null || hgpStars > 0 || hgpCoins > 0 || (Array.isArray(hgpHist) && hgpHist.length > 0));

    var engStarsObj = lsJson('quizstars', {});
    var engStars = sumStars(engStarsObj);
    var engCoins = Number(lsJson('coins', 0)) || 0;
    var engStreakObj = lsJson('streak', null);
    var engStreak = engStreakObj && typeof engStreakObj.count === 'number' ? engStreakObj.count : 0;
    var engBadges = countTruthy(lsJson('badges', {}));
    var engCards = countTruthy(lsJson('cards', {}));
    var engHist = lsJson('quizhistory', []);
    var engGender = lsJson('pipboy', null);
    var engStarted = !!(engGender !== null || engStars > 0 || engCoins > 0 || (Array.isArray(engHist) && engHist.length > 0));

    function makeEntry(id, started, gender, stars, coins, streak, badges, cards, sessions, equipped) {
      var meta = SUBJECT_META[id] || { maxStars: 60, cardsTotal: 18 };
      var st = Number(stars) || 0;
      return {
        started: !!started,
        gender: gender || null,
        stars: st,
        maxStars: meta.maxStars,
        pct: meta.maxStars > 0 ? Math.min(100, Math.round((st / meta.maxStars) * 100)) : 0,
        coins: Number(coins) || 0,
        streak: Number(streak) || 0,
        badges: Number(badges) || 0,
        cards: Number(cards) || 0,
        cardsTotal: meta.cardsTotal,
        sessions: Number(sessions) || 0,
        equipped: equipped || normEquip(null, null, null, null)
      };
    }

    return {
      matematica: makeEntry(
        'matematica',
        matStarted,
        mat && mat.mascotGender ? mat.mascotGender : null,
        matStars,
        mat && typeof mat.coins === 'number' ? mat.coins : 0,
        mat && typeof mat.streak === 'number' ? mat.streak : 0,
        mat && Array.isArray(mat.badges) ? mat.badges.length : 0,
        mat && Array.isArray(mat.cardsOwned) ? mat.cardsOwned.length : 0,
        matHist,
        readMatEquip(mat)
      ),
      ciencias: makeEntry(
        'ciencias',
        cnStarted,
        cn && cn.mascotGender ? cn.mascotGender : null,
        cnStars,
        cn && typeof cn.coins === 'number' ? cn.coins : 0,
        cn && typeof cn.streak === 'number' ? cn.streak : 0,
        cn && Array.isArray(cn.badges) ? cn.badges.length : 0,
        cn && Array.isArray(cn.cardsOwned) ? cn.cardsOwned.length : 0,
        cnHist,
        readMatEquip(cn)
      ),
      hgp: makeEntry(
        'hgp',
        hgpStarted,
        hgpGender === true ? 'm' : hgpGender === false ? 'f' : null,
        hgpStars,
        hgpCoins,
        hgpStreak,
        hgpBadges,
        hgpCards,
        Array.isArray(hgpHist) ? hgpHist.length : 0,
        readHgpEquip('hgp6_wardrobe')
      ),
      ingles: makeEntry(
        'ingles',
        engStarted,
        engGender === true ? 'm' : engGender === false ? 'f' : null,
        engStars,
        engCoins,
        engStreak,
        engBadges,
        engCards,
        Array.isArray(engHist) ? engHist.length : 0,
        readHgpEquip('wardrobe')
      ),
      portugues: makeEntry(
        'portugues',
        ptStarted,
        pt && pt.mascotGender ? pt.mascotGender : null,
        ptStars,
        pt && typeof pt.coins === 'number' ? pt.coins : 0,
        pt && typeof pt.streak === 'number' ? pt.streak : 0,
        pt && Array.isArray(pt.badges) ? pt.badges.length : 0,
        pt && Array.isArray(pt.cardsOwned) ? pt.cardsOwned.length : 0,
        ptHist,
        readMatEquip(pt)
      ),
      espanhol: makeEntry(
        'espanhol',
        esStarted,
        es && es.mascotGender ? es.mascotGender : null,
        esStars,
        es && typeof es.coins === 'number' ? es.coins : 0,
        es && typeof es.streak === 'number' ? es.streak : 0,
        es && Array.isArray(es.badges) ? es.badges.length : 0,
        es && Array.isArray(es.cardsOwned) ? es.cardsOwned.length : 0,
        esHist,
        readMatEquip(es)
      )
    };
  }

  function getPlayerSummary(stats) {
    var prof = get();
    var st = stats || getSubjectStats();
    var totalStars = 0, totalMaxStars = 0, totalCards = 0, totalCardsMax = 0;
    var totalCoins = 0, totalBadges = 0, totalSessions = 0, bestStreak = 0;
    var bestFallback = null;

    for (var i = 0; i < SUBJECT_IDS.length; i++) {
      var id = SUBJECT_IDS[i];
      var e = st[id];
      if (!e) continue;
      totalStars += e.stars || 0;
      totalMaxStars += e.maxStars || 0;
      totalCards += e.cards || 0;
      totalCardsMax += e.cardsTotal || 0;
      totalCoins += e.coins || 0;
      totalBadges += e.badges || 0;
      totalSessions += e.sessions || 0;
      if ((e.streak || 0) > bestStreak) bestStreak = e.streak;
      if (e.started) {
        if (!bestFallback || (e.sessions || 0) > (bestFallback.sessions || 0) || ((e.sessions || 0) === (bestFallback.sessions || 0) && (e.stars || 0) > (bestFallback.stars || 0))) {
          bestFallback = { id: id, sessions: e.sessions || 0, stars: e.stars || 0 };
        }
      }
    }

    var xp = totalStars * 20 + totalCards * 15 + totalBadges * 30 + totalSessions * 10;
    var level = 1;
    var remaining = xp;
    var xpForNext = 120;
    while (remaining >= xpForNext) {
      remaining -= xpForNext;
      level++;
      xpForNext = 120 + (level - 1) * 40;
    }
    var levelPct = xpForNext > 0 ? Math.min(100, Math.round((remaining / xpForNext) * 100)) : 0;

    var continueSubject = null;
    if (prof.lastSubject && isValidSubject(prof.lastSubject)) {
      continueSubject = prof.lastSubject;
    } else if (bestFallback) {
      continueSubject = bestFallback.id;
    }

    return {
      totalStars: totalStars,
      totalMaxStars: totalMaxStars,
      totalCards: totalCards,
      totalCardsMax: totalCardsMax,
      totalCoins: totalCoins,
      totalBadges: totalBadges,
      totalSessions: totalSessions,
      bestStreak: bestStreak,
      xp: xp,
      level: level,
      xpIntoLevel: remaining,
      xpForNext: xpForNext,
      levelPct: levelPct,
      continueSubject: continueSubject
    };
  }

  function isTitleUnlocked(titleId, stats, summary) {
    var st = stats || getSubjectStats();
    var sm = summary || getPlayerSummary(st);
    for (var i = 0; i < TITLES.length; i++) {
      if (TITLES[i].id === titleId) {
        try { return !!TITLES[i].check(sm, st); } catch (e) { return false; }
      }
    }
    return false;
  }

  function consumeLevelUp(summary) {
    var sm = summary || getPlayerSummary();
    var curLevel = Math.max(1, Math.floor(Number(sm && sm.level) || 1));
    var prof = get();
    var prev = Math.floor(Number(prof.lastSeenLevel) || 0);
    if (prev <= 0) {
      set({ lastSeenLevel: curLevel });
      return null;
    }
    if (curLevel > prev) {
      set({ lastSeenLevel: curLevel });
      return { from: prev, to: curLevel, xp: sm.xp || 0 };
    }
    return null;
  }

  /* Wraps HGP/English `store` object so mapped keys stay synced with ano6_profile_v1 */
  function wrapStore(storeObj, keyMap) {
    if (!storeObj || !keyMap) return storeObj;
    var origGet = storeObj.get.bind(storeObj);
    var origSet = storeObj.set.bind(storeObj);
    var origDel = storeObj.del ? storeObj.del.bind(storeObj) : null;

    storeObj.get = function (k, d) {
      var pf = keyMap[k];
      if (pf) {
        var prof = get();
        var val = prof[pf];
        if (val !== undefined && val !== null && !(pf === 'studentName' && val === '')) {
          return val;
        }
        if (pf === 'studentName') {
          var localName = origGet(k, '');
          if (localName) {
            set({ studentName: localName });
            return localName;
          }
          return val || d;
        }
      }
      return origGet(k, d);
    };

    storeObj.set = function (k, v) {
      origSet(k, v);
      var pf = keyMap[k];
      if (pf) {
        var patch = {};
        patch[pf] = v;
        set(patch);
      }
    };

    if (origDel) {
      storeObj.del = function (k) {
        origDel(k);
        var pf = keyMap[k];
        if (pf) {
          var patch = {};
          patch[pf] = pf === 'studentName' ? '' : null;
          set(patch);
        }
      };
    }

    return storeObj;
  }

  function injectHubBackStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById('ano6-hub-back-css')) return;
    var st = document.createElement('style');
    st.id = 'ano6-hub-back-css';
    st.textContent =
      '.hub-back{display:inline-flex;align-items:center;gap:7px;padding:4px 13px 4px 9px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--fg);font-family:var(--font-display,var(--display,"Outfit","Lexend",system-ui,sans-serif));font-size:15px;font-weight:800;line-height:1;text-decoration:none;white-space:nowrap;box-shadow:0 3px 0 var(--line-dark,var(--line));transition:transform .12s ease,box-shadow .12s ease,border-color .15s ease}' +
      '.hub-back:hover{border-color:var(--accent);transform:translateY(-1px)}' +
      '.hub-back:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line-dark,var(--line))}' +
      '.hub-back-chev{display:inline-flex;color:var(--accent);transition:transform .16s cubic-bezier(.22,1,.36,1)}' +
      '.hub-back:hover .hub-back-chev{transform:translateX(-3px)}' +
      '.hub-back-hex{display:inline-flex;flex-shrink:0}' +
      '.hub-back-sub{cursor:pointer;padding:6px 14px 6px 10px;min-height:36px}' +
      '@media (max-width:440px){.hub-back{padding:4px 10px 4px 8px;gap:5px}.hub-back-sub{padding:5px 12px 5px 8px}.hub-back-lbl{display:none}}';
    document.head.appendChild(st);
  }

  function escAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function subBackBtnHtml(opts) {
    injectHubBackStyles();
    var o = opts || {};
    var label = String(o.label || 'Voltar').replace(/^\s*←\s*/, '');
    var idAttr = o.id ? ' id="' + escAttr(o.id) + '"' : '';
    var onAttr = o.onclick ? ' onclick="' + escAttr(o.onclick) + '"' : '';
    return '<button type="button" class="hub-back hub-back-sub"' + idAttr + onAttr + '>' +
      '<span class="hub-back-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M15 5L8 12L15 19" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '<span class="hub-back-sub-lbl">' + escAttr(label) + '</span>' +
      '</button>';
  }

  function hubBackBtnHtml(href) {
    injectHubBackStyles();
    var targetHref = href || '../';
    return '<a class="hub-back" href="' + targetHref + '" aria-label="Voltar às disciplinas (6.º Ano)" title="Voltar às disciplinas (6.º Ano)">' +
      '<span class="hub-back-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M15 5L8 12L15 19" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '<span class="hub-back-hex" aria-hidden="true"><svg viewBox="0 0 128 128" width="26" height="26">' +
      '<line x1="69.3" y1="16.1" x2="102.9" y2="35.4" stroke="#218200" stroke-width="14" stroke-linecap="round"/>' +
      '<line x1="108.2" y1="44.6" x2="108.2" y2="83.4" stroke="#0b827c" stroke-width="14" stroke-linecap="round"/>' +
      '<line x1="102.9" y1="92.6" x2="69.3" y2="111.9" stroke="#0a76ba" stroke-width="14" stroke-linecap="round"/>' +
      '<line x1="58.7" y1="111.9" x2="25.1" y2="92.6" stroke="#d1176b" stroke-width="14" stroke-linecap="round"/>' +
      '<line x1="19.8" y1="83.4" x2="19.8" y2="44.6" stroke="#7c3aed" stroke-width="14" stroke-linecap="round"/>' +
      '<line x1="25.1" y1="35.4" x2="58.7" y2="16.1" stroke="#c94706" stroke-width="14" stroke-linecap="round"/>' +
      '<text x="64" y="81" text-anchor="middle" font-family="\'Outfit\',\'Lexend\',sans-serif" font-weight="800" font-size="52" fill="currentColor">6.º</text>' +
      '</svg></span>' +
      '<span class="hub-back-lbl">Início</span>' +
      '</a>';
  }

  applyDom();

  var curSub = detectCurrentSubject();
  if (curSub) {
    set({ lastSubject: curSub, lastVisitedAt: Date.now() });
  }

  window.Ano6Profile = {
    KEY: PROFILE_KEY,
    SKINS: SKINS,
    SUBJECT_META: SUBJECT_META,
    TITLES: TITLES,
    get: get,
    set: set,
    isDark: isDark,
    applyDom: applyDom,
    getTotalStars: getTotalStars,
    isSkinUnlocked: isSkinUnlocked,
    getSubjectStats: getSubjectStats,
    getPlayerSummary: getPlayerSummary,
    isTitleUnlocked: isTitleUnlocked,
    consumeLevelUp: consumeLevelUp,
    wrapStore: wrapStore,
    hubBackBtnHtml: hubBackBtnHtml,
    subBackBtnHtml: subBackBtnHtml
  };
})();
