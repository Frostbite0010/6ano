/* Shared 6.º Ano profile, theme/accessibility settings, PIN, and subject summary bridge */
(function () {
  'use strict';

  var PROFILE_KEY = 'ano6_profile_v1';
  var DEFAULTS = {
    studentName: '',
    theme: null,
    slow: false,
    autoRead: false,
    alwaysHint: false,
    sfx: true,
    wideSpace: false,
    pin: null
  };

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
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark(p) ? '#131f24' : '#58cc02');
    }
    return p;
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
    var hgpHist = lsJson('hgp6_quizhistory', []);
    var hgpGender = lsJson('hgp6_pipboy', null);
    var hgpStarted = !!(hgpGender !== null || hgpStars > 0 || hgpCoins > 0 || (Array.isArray(hgpHist) && hgpHist.length > 0));

    var engStarsObj = lsJson('quizstars', {});
    var engStars = sumStars(engStarsObj);
    var engCoins = Number(lsJson('coins', 0)) || 0;
    var engStreakObj = lsJson('streak', null);
    var engStreak = engStreakObj && typeof engStreakObj.count === 'number' ? engStreakObj.count : 0;
    var engBadges = countTruthy(lsJson('badges', {}));
    var engHist = lsJson('quizhistory', []);
    var engGender = lsJson('pipboy', null);
    var engStarted = !!(engGender !== null || engStars > 0 || engCoins > 0 || (Array.isArray(engHist) && engHist.length > 0));

    return {
      matematica: {
        started: matStarted,
        gender: mat && mat.mascotGender ? mat.mascotGender : null,
        stars: matStars,
        coins: mat && typeof mat.coins === 'number' ? mat.coins : 0,
        streak: mat && typeof mat.streak === 'number' ? mat.streak : 0,
        badges: mat && Array.isArray(mat.badges) ? mat.badges.length : 0,
        sessions: matHist
      },
      ciencias: {
        started: cnStarted,
        gender: cn && cn.mascotGender ? cn.mascotGender : null,
        stars: cnStars,
        coins: cn && typeof cn.coins === 'number' ? cn.coins : 0,
        streak: cn && typeof cn.streak === 'number' ? cn.streak : 0,
        badges: cn && Array.isArray(cn.badges) ? cn.badges.length : 0,
        sessions: cnHist
      },
      hgp: {
        started: hgpStarted,
        gender: hgpGender === true ? 'm' : hgpGender === false ? 'f' : null,
        stars: hgpStars,
        coins: hgpCoins,
        streak: hgpStreak,
        badges: hgpBadges,
        sessions: Array.isArray(hgpHist) ? hgpHist.length : 0
      },
      ingles: {
        started: engStarted,
        gender: engGender === true ? 'm' : engGender === false ? 'f' : null,
        stars: engStars,
        coins: engCoins,
        streak: engStreak,
        badges: engBadges,
        sessions: Array.isArray(engHist) ? engHist.length : 0
      },
      portugues: {
        started: ptStarted,
        gender: pt && pt.mascotGender ? pt.mascotGender : null,
        stars: ptStars,
        coins: pt && typeof pt.coins === 'number' ? pt.coins : 0,
        streak: pt && typeof pt.streak === 'number' ? pt.streak : 0,
        badges: pt && Array.isArray(pt.badges) ? pt.badges.length : 0,
        sessions: ptHist
      },
      espanhol: {
        started: esStarted,
        gender: es && es.mascotGender ? es.mascotGender : null,
        stars: esStars,
        coins: es && typeof es.coins === 'number' ? es.coins : 0,
        streak: es && typeof es.streak === 'number' ? es.streak : 0,
        badges: es && Array.isArray(es.badges) ? es.badges.length : 0,
        sessions: esHist
      }
    };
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

  applyDom();

  window.Ano6Profile = {
    KEY: PROFILE_KEY,
    get: get,
    set: set,
    isDark: isDark,
    applyDom: applyDom,
    getSubjectStats: getSubjectStats,
    wrapStore: wrapStore
  };
})();
