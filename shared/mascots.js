/* Shared 6.º Ano Unified Mascots & Live Wardrobe Overlay Renderer — Phase 3
 * - Single cel-shaded art direction on viewBox="0 -6 120 126" (room for tall hats)
 * - Zero <defs> ID collisions (safe to render the same mascot multiple times on screen)
 * - Full 4-layer wardrobe support covering every item across all 6 subjects:
 *   Matemática, Ciências, Português, Espanhol, HGP, Inglês
 */
(function () {
  'use strict';

  var ANCHORS = {
    matematica: { headY: 22, eyeY: 51, eyeSep: 16, neckY: 75, backY: 66 },
    ciencias:   { headY: 24, eyeY: 51, eyeSep: 15, neckY: 75, backY: 66 },
    hgp:        { headY: 24, eyeY: 52, eyeSep: 16, neckY: 76, backY: 66 },
    portugues:  { headY: 24, eyeY: 51, eyeSep: 16, neckY: 75, backY: 66 },
    ingles:     { headY: 22, eyeY: 48, eyeSep: 16, neckY: 74, backY: 64 },
    espanhol:   { headY: 22, eyeY: 48, eyeSep: 16, neckY: 74, backY: 64 }
  };

  function hasOutfit(eq) {
    return !!(eq && (eq.head || eq.face || eq.neck || eq.back));
  }

  function normEq(eq) {
    if (!eq || typeof eq !== 'object') return { head: null, face: null, neck: null, back: null };
    return {
      head: eq.head || eq.hat || null,
      face: eq.face || eq.glasses || null,
      neck: eq.neck || eq.scarf || null,
      back: eq.back || eq.bag || null
    };
  }

  function eyeAccents(cx, cy, sep, isGirl, strokeCol) {
    if (!isGirl) return '';
    var lx = cx - sep;
    var rx = cx + sep;
    return '<path d="M' + (lx - 6.5) + ' ' + (cy - 3.5) + 'L' + (lx - 10) + ' ' + (cy - 6) +
      'M' + (rx + 6.5) + ' ' + (cy - 3.5) + 'L' + (rx + 10) + ' ' + (cy - 6) + '" ' +
      'stroke="' + (strokeCol || '#172033') + '" stroke-width="2.1" stroke-linecap="round"/>';
  }

  /* ------------------------------------------------------------------------
     Layer 1: Back Items (drawn behind mascot body)
     ------------------------------------------------------------------------ */
  function renderBack(id, a) {
    if (!id) return '';
    var y = a.backY;
    switch (id) {
      case 'cape':
        return '<path d="M32 ' + (y + 6) + 'L14 108Q60 120 106 108L88 ' + (y + 6) + 'Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="M39 ' + (y + 10) + 'L26 104Q60 113 94 104L81 ' + (y + 10) + 'Z" fill="#ef4444" opacity="0.55"/>';
      case 'rainbowcape':
        return '<g stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round">' +
          '<path d="M32 ' + (y + 6) + 'L14 109Q60 120 106 109L88 ' + (y + 6) + 'Z" fill="#7c3aed"/>' +
          '<path d="M36 ' + (y + 8) + 'L25 110Q60 118 95 110L84 ' + (y + 8) + 'Z" fill="#0ea5e9" stroke="none"/>' +
          '<path d="M41 ' + (y + 9) + 'L36 112Q60 117 84 112L79 ' + (y + 9) + 'Z" fill="#22c55e" stroke="none"/>' +
          '<path d="M48 ' + (y + 9) + 'L47 113Q60 116 73 113L72 ' + (y + 9) + 'Z" fill="#facc15" stroke="none"/>' +
          '<path d="M54 ' + (y + 9) + 'L54 114L66 114L66 ' + (y + 9) + 'Z" fill="#f97316" stroke="none"/>' +
          '</g>';
      case 'dragonwings':
        return '<g fill="#10b981" stroke="#065f46" stroke-width="2.2" stroke-linejoin="round">' +
          '<path d="M34 ' + (y + 10) + 'L8 ' + (y - 16) + 'L16 ' + (y + 6) + 'L8 ' + (y + 18) + 'L24 ' + (y + 16) + 'L28 ' + (y + 28) + 'L38 ' + (y + 22) + 'Z"/>' +
          '<path d="M86 ' + (y + 10) + 'L112 ' + (y - 16) + 'L104 ' + (y + 6) + 'L112 ' + (y + 18) + 'L96 ' + (y + 16) + 'L92 ' + (y + 28) + 'L82 ' + (y + 22) + 'Z"/>' +
          '<path d="M34 ' + (y + 10) + 'L14 ' + (y - 4) + 'L24 ' + (y + 12) + 'Z" fill="#34d399" stroke="none"/>' +
          '<path d="M86 ' + (y + 10) + 'L106 ' + (y - 4) + 'L96 ' + (y + 12) + 'Z" fill="#34d399" stroke="none"/>' +
          '</g>';
      case 'jetpack':
        return '<g>' +
          '<rect x="20" y="' + (y + 2) + '" width="16" height="30" rx="7" fill="#64748b" stroke="#1e293b" stroke-width="2.2"/>' +
          '<rect x="84" y="' + (y + 2) + '" width="16" height="30" rx="7" fill="#64748b" stroke="#1e293b" stroke-width="2.2"/>' +
          '<rect x="24" y="' + (y + 7) + '" width="8" height="7" rx="2" fill="#38bdf8"/>' +
          '<rect x="88" y="' + (y + 7) + '" width="8" height="7" rx="2" fill="#38bdf8"/>' +
          '<path d="M23 ' + (y + 32) + 'L28 ' + (y + 45) + 'L33 ' + (y + 32) + 'Z" fill="#fb923c"/>' +
          '<path d="M87 ' + (y + 32) + 'L92 ' + (y + 45) + 'L97 ' + (y + 32) + 'Z" fill="#fb923c"/>' +
          '<path d="M25.5 ' + (y + 32) + 'L28 ' + (y + 40) + 'L30.5 ' + (y + 32) + 'Z" fill="#fef08a"/>' +
          '<path d="M89.5 ' + (y + 32) + 'L92 ' + (y + 40) + 'L94.5 ' + (y + 32) + 'Z" fill="#fef08a"/>' +
          '</g>';
      case 'goldpencil':
        return '<g transform="rotate(28 96 ' + (y + 10) + ')">' +
          '<rect x="89" y="' + (y - 26) + '" width="12" height="58" rx="3" fill="#facc15" stroke="#92400e" stroke-width="2"/>' +
          '<rect x="89" y="' + (y - 26) + '" width="12" height="10" rx="2" fill="#f472b6" stroke="#92400e" stroke-width="2"/>' +
          '<rect x="89" y="' + (y - 16) + '" width="12" height="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>' +
          '<polygon points="89,' + (y + 32) + ' 101,' + (y + 32) + ' 95,' + (y + 46) + '" fill="#fde68a" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="93,' + (y + 41) + ' 97,' + (y + 41) + ' 95,' + (y + 46) + '" fill="#1e293b"/>' +
          '</g>';
      case 'bag_star':
        return sideBag('#4f46e5', '#312e81', '#fde047', 'star', y);
      case 'bag_geo':
        return sideBag('#0284c7', '#075985', '#38bdf8', 'tri', y);
      case 'bag_leaf':
        return sideBag('#15803d', '#14532d', '#86efac', 'leaf', y);
      case 'bag_med':
        return sideBag('#dc2626', '#7f1d1d', '#ffffff', 'plus', y);
      case 'bag_book':
        return sideBag('#be185d', '#831843', '#fde68a', 'book', y);
      case 'bag_quill':
        return sideBag('#7c3aed', '#4c1d95', '#f5f3ff', 'quill', y);
      case 'bag_viaje':
        return sideBag('#ea580c', '#7c2d12', '#fde047', 'compass', y);
      case 'bag_libro':
        return sideBag('#0f766e', '#134e4a', '#fbbf24', 'book', y);
      default:
        return '';
    }
  }

  function sideBag(bg, dark, emblemCol, kind, y) {
    var icon = '';
    if (kind === 'star') {
      icon = '<polygon points="96,' + (y + 13) + ' 97.5,' + (y + 16.5) + ' 101.2,' + (y + 16.9) + ' 98.4,' + (y + 19.3) + ' 99.2,' + (y + 23) + ' 96,' + (y + 21) + ' 92.8,' + (y + 23) + ' 93.6,' + (y + 19.3) + ' 90.8,' + (y + 16.9) + ' 94.5,' + (y + 16.5) + '" fill="' + emblemCol + '"/>';
    } else if (kind === 'tri') {
      icon = '<polygon points="96,' + (y + 12) + ' 102,' + (y + 23) + ' 90,' + (y + 23) + '" fill="' + emblemCol + '"/>';
    } else if (kind === 'leaf') {
      icon = '<path d="M96 ' + (y + 12) + 'Q103 ' + (y + 16) + ' 96 ' + (y + 24) + 'Q89 ' + (y + 16) + ' 96 ' + (y + 12) + 'Z" fill="' + emblemCol + '"/>';
    } else if (kind === 'plus') {
      icon = '<rect x="94" y="' + (y + 13) + '" width="4" height="10" rx="1" fill="' + emblemCol + '"/><rect x="91" y="' + (y + 16) + '" width="10" height="4" rx="1" fill="' + emblemCol + '"/>';
    } else if (kind === 'book') {
      icon = '<rect x="91" y="' + (y + 13) + '" width="10" height="10" rx="1.8" fill="' + emblemCol + '"/><line x1="96" y1="' + (y + 13) + '" x2="96" y2="' + (y + 23) + '" stroke="' + dark + '" stroke-width="1.3"/>';
    } else if (kind === 'quill') {
      icon = '<path d="M92 ' + (y + 23) + 'Q96 ' + (y + 11) + ' 102 ' + (y + 12) + 'Q100 ' + (y + 20) + ' 92 ' + (y + 23) + 'Z" fill="' + emblemCol + '"/>';
    } else if (kind === 'compass') {
      icon = '<circle cx="96" cy="' + (y + 18) + '" r="5" fill="none" stroke="' + emblemCol + '" stroke-width="1.6"/><polygon points="96,' + (y + 14) + ' 97.5,' + (y + 18) + ' 96,' + (y + 22) + ' 94.5,' + (y + 18) + '" fill="' + emblemCol + '"/>';
    }
    return '<g>' +
      '<rect x="16" y="' + (y + 4) + '" width="18" height="30" rx="7" fill="' + dark + '" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="85" y="' + (y + 3) + '" width="22" height="34" rx="8" fill="' + bg + '" stroke="' + dark + '" stroke-width="2.2"/>' +
      '<path d="M86 ' + (y + 11) + 'Q96 ' + (y + 6) + ' 106 ' + (y + 11) + '" fill="none" stroke="' + dark + '" stroke-width="2"/>' +
      icon +
      '</g>';
  }

  /* ------------------------------------------------------------------------
     Layer 2: Unified 6 Mascots (120×120 cel-shaded vector style)
     ------------------------------------------------------------------------ */
  function drawBeaver(isGirl, hasFaceItem) {
    // Bento / Benta — cool modern beaver
    return '' +
      // Paddle tail
      '<g>' +
      '<ellipse cx="94" cy="91" rx="18" ry="10.5" transform="rotate(-24 94 91)" fill="#5c3518" stroke="#2d1a0d" stroke-width="2.2"/>' +
      '<path d="M81 95L103 84M85 100L106 89M88 84L97 98M95 81L104 94" stroke="#3c210f" stroke-width="1.4" opacity="0.7"/>' +
      '</g>' +
      // Body + cel shadow + belly
      '<ellipse cx="60" cy="96" rx="26" ry="19" fill="#8f5426" stroke="#2d1a0d" stroke-width="2.2"/>' +
      '<path d="M36 96A26 19 0 0 0 84 96A26 17 0 0 1 36 96Z" fill="#6f3e19" opacity="0.45"/>' +
      '<ellipse cx="60" cy="98" rx="14.5" ry="13.5" fill="#f6e3cb"/>' +
      // Paws
      '<ellipse cx="42" cy="110" rx="8.5" ry="5" transform="rotate(-10 42 110)" fill="#7a451d" stroke="#2d1a0d" stroke-width="2"/>' +
      '<ellipse cx="78" cy="110" rx="8.5" ry="5" transform="rotate(10 78 110)" fill="#7a451d" stroke="#2d1a0d" stroke-width="2"/>' +
      // Ears
      '<circle cx="31" cy="30" r="10.5" fill="#7a451d" stroke="#2d1a0d" stroke-width="2.2"/><circle cx="31" cy="30" r="5" fill="#e5be96"/>' +
      '<circle cx="89" cy="30" r="10.5" fill="#7a451d" stroke="#2d1a0d" stroke-width="2.2"/><circle cx="89" cy="30" r="5" fill="#e5be96"/>' +
      // Head + top sheen
      '<ellipse cx="60" cy="54" rx="34" ry="29" fill="#9a5c2c" stroke="#2d1a0d" stroke-width="2.3"/>' +
      '<ellipse cx="52" cy="35" rx="16" ry="7" fill="#bb7b44" opacity="0.5"/>' +
      '<path d="M29 59A34 29 0 0 0 91 59A34 25 0 0 1 29 59Z" fill="#76421b" opacity="0.35"/>' +
      // Muzzle
      '<ellipse cx="50" cy="65" rx="13.5" ry="11" fill="#f6e3cb"/>' +
      '<ellipse cx="70" cy="65" rx="13.5" ry="11" fill="#f6e3cb"/>' +
      '<ellipse cx="60" cy="69" rx="15" ry="9.5" fill="#f6e3cb"/>' +
      // Teeth
      '<rect x="55" y="66.5" width="4.6" height="8" rx="1.4" fill="#ffffff" stroke="#2d1a0d" stroke-width="1.5"/>' +
      '<rect x="60.4" y="66.5" width="4.6" height="8" rx="1.4" fill="#ffffff" stroke="#2d1a0d" stroke-width="1.5"/>' +
      '<path d="M48 61.5Q54 68.5 60 63.5Q66 68.5 72 61.5" fill="none" stroke="#2d1a0d" stroke-width="2.5" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="57.5" rx="6.2" ry="4.2" fill="#231710"/>' +
      '<ellipse cx="58.3" cy="56" rx="1.8" ry="1" fill="#ffffff" opacity="0.5"/>' +
      // Brows & Eyes
      '<path d="M39 40Q44 36.5 49 39.5" fill="none" stroke="#452611" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M71 39.5Q76 36.5 81 40" fill="none" stroke="#452611" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="44" cy="51" r="5" fill="#172033"/><circle cx="42.4" cy="49.2" r="1.8" fill="#ffffff"/>' +
      '<circle cx="76" cy="51" r="5" fill="#172033"/><circle cx="74.4" cy="49.2" r="1.8" fill="#ffffff"/>' +
      eyeAccents(60, 51, 16, isGirl, '#172033') +
      // Default signature glasses (only when no face outfit equipped)
      (hasFaceItem ? '' :
        '<g fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round">' +
        '<rect x="33" y="42" width="22" height="17" rx="7" fill="rgba(255,255,255,0.22)"/>' +
        '<rect x="65" y="42" width="22" height="17" rx="7" fill="rgba(255,255,255,0.22)"/>' +
        '<line x1="55" y1="50" x2="65" y2="50"/>' +
        '<line x1="27" y1="48" x2="33" y2="49.5"/>' +
        '<line x1="87" y1="49.5" x2="93" y2="48"/>' +
        '</g>' +
        '<path d="M37 46.5Q41 44 45 45" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M69 46.5Q73 44 77 45" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.8" stroke-linecap="round"/>'
      );
  }

  function drawTurtle(isGirl) {
    // Tico / Tica — upright modern explorer turtle
    return '' +
      // Hexagonal shell behind shoulders
      '<ellipse cx="60" cy="84" rx="33" ry="27" fill="#0f766e" stroke="#0b3b36" stroke-width="2.4"/>' +
      '<polygon points="60,60 76,68 76,84 60,92 44,84 44,68" fill="#14b8a6" stroke="#0b3b36" stroke-width="1.8"/>' +
      '<path d="M44 68L29 74M76 68L91 74M44 84L31 94M76 84L89 94" stroke="#0b3b36" stroke-width="1.8"/>' +
      // Side flippers / arms
      '<ellipse cx="30" cy="89" rx="9" ry="13" transform="rotate(24 30 89)" fill="#34d399" stroke="#0b3b36" stroke-width="2.1"/>' +
      '<ellipse cx="90" cy="89" rx="9" ry="13" transform="rotate(-24 90 89)" fill="#34d399" stroke="#0b3b36" stroke-width="2.1"/>' +
      // Golden plastron / chest
      '<ellipse cx="60" cy="96" rx="22" ry="17" fill="#fde68a" stroke="#92400e" stroke-width="2.1"/>' +
      '<path d="M44 93H76M60 80V112" stroke="#d97706" stroke-width="1.5" opacity="0.65"/>' +
      // Feet
      '<ellipse cx="45" cy="111" rx="8.5" ry="5" fill="#10b981" stroke="#0b3b36" stroke-width="2"/>' +
      '<ellipse cx="75" cy="111" rx="8.5" ry="5" fill="#10b981" stroke="#0b3b36" stroke-width="2"/>' +
      // Head + cel shading
      '<ellipse cx="60" cy="52" rx="30" ry="27" fill="#4ade80" stroke="#0b3b36" stroke-width="2.3"/>' +
      '<ellipse cx="52" cy="34" rx="14" ry="6.5" fill="#bbf7d0" opacity="0.58"/>' +
      '<path d="M33 59A30 27 0 0 0 87 59A30 22 0 0 1 33 59Z" fill="#16a34a" opacity="0.32"/>' +
      // Subtle geometric spot markings on forehead
      '<circle cx="48" cy="35" r="3.2" fill="#16a34a" opacity="0.45"/>' +
      '<circle cx="72" cy="37" r="2.6" fill="#16a34a" opacity="0.45"/>' +
      // Brows, Eyes, Grin
      '<path d="M40 41Q45 38 50 41" fill="none" stroke="#115e38" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M70 41Q75 38 80 41" fill="none" stroke="#115e38" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="45" cy="51" r="5" fill="#102a22"/><circle cx="43.4" cy="49.2" r="1.8" fill="#ffffff"/>' +
      '<circle cx="75" cy="51" r="5" fill="#102a22"/><circle cx="73.4" cy="49.2" r="1.8" fill="#ffffff"/>' +
      eyeAccents(60, 51, 15, isGirl, '#102a22') +
      '<circle cx="57.5" cy="58" r="1.1" fill="#14532d"/>' +
      '<circle cx="62.5" cy="58" r="1.1" fill="#14532d"/>' +
      '<path d="M49 62.5Q60 71 71 62.5" fill="none" stroke="#102a22" stroke-width="2.6" stroke-linecap="round"/>';
  }

  function drawFox(isGirl) {
    // Lusa / Luso — sleek angular explorer fox
    return '' +
      // Bushy white-tipped tail
      '<path d="M78 96Q114 92 106 60Q98 76 79 81Z" fill="#ea580c" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M106 60Q109 70 103 77Q99 71 101 66Z" fill="#fff7ed"/>' +
      // Body + cream chest
      '<ellipse cx="60" cy="95" rx="23" ry="19" fill="#ea580c" stroke="#431407" stroke-width="2.2"/>' +
      '<path d="M46 80Q60 76 74 80Q71 107 60 112Q49 107 46 80Z" fill="#fff7ed"/>' +
      // Paws
      '<ellipse cx="45" cy="111" rx="8" ry="4.5" fill="#292524"/>' +
      '<ellipse cx="75" cy="111" rx="8" ry="4.5" fill="#292524"/>' +
      // Sleek pointed ears with dark tips
      '<polygon points="29,43 24,14 49,31" fill="#ea580c" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="24,14 29,28 38,24" fill="#292524"/>' +
      '<polygon points="32,39 30,24 43,32" fill="#fed7aa"/>' +
      '<polygon points="91,43 96,14 71,31" fill="#ea580c" stroke="#431407" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="96,14 91,28 82,24" fill="#292524"/>' +
      '<polygon points="88,39 90,24 77,32" fill="#fed7aa"/>' +
      // Head silhouette (wide cheek tufts, sleek snout)
      '<path d="M24 53Q25 27 60 27Q95 27 96 53Q94 74 60 80Q26 74 24 53Z" fill="#f97316" stroke="#431407" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<ellipse cx="52" cy="36" rx="14" ry="6" fill="#fdba74" opacity="0.5"/>' +
      // Cream lower mask
      '<path d="M26 55Q46 50 60 60Q74 50 94 55Q89 74 60 79Q31 74 26 55Z" fill="#fff7ed"/>' +
      // Brows, Eyes, Nose, Smile
      '<path d="M38 42Q44 38.5 50 42" fill="none" stroke="#7c2d12" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M70 42Q76 38.5 82 42" fill="none" stroke="#7c2d12" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="44" cy="52" r="5" fill="#1e293b"/><circle cx="42.4" cy="50.2" r="1.8" fill="#ffffff"/>' +
      '<circle cx="76" cy="52" r="5" fill="#1e293b"/><circle cx="74.4" cy="50.2" r="1.8" fill="#ffffff"/>' +
      eyeAccents(60, 52, 16, isGirl, '#1e293b') +
      '<polygon points="54,60 66,60 60,66.5" fill="#1e293b"/>' +
      '<path d="M51 69Q60 75 69 69" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>';
  }

  function drawLynx(isGirl) {
    // Lino / Lina — stylish Iberian lynx
    return '' +
      // Short bobtail with dark tip
      '<path d="M34 97Q18 92 17 79" fill="none" stroke="#d97706" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="17" cy="79" r="4.8" fill="#1e293b"/>' +
      // Body + spots + cream chest
      '<ellipse cx="60" cy="95" rx="23" ry="19" fill="#e0893f" stroke="#451a03" stroke-width="2.2"/>' +
      '<ellipse cx="60" cy="97" rx="14" ry="13.5" fill="#fef3c7"/>' +
      '<circle cx="42" cy="88" r="2.2" fill="#92400e" opacity="0.5"/>' +
      '<circle cx="78" cy="90" r="2.2" fill="#92400e" opacity="0.5"/>' +
      // Paws
      '<ellipse cx="44" cy="111" rx="8.5" ry="4.8" fill="#f59e0b" stroke="#451a03" stroke-width="2"/>' +
      '<ellipse cx="76" cy="111" rx="8.5" ry="4.8" fill="#f59e0b" stroke="#451a03" stroke-width="2"/>' +
      // Iconic lynx ears with dark tufts
      '<polygon points="31,42 25,15 49,30" fill="#e0893f" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="33,38 29,22 44,31" fill="#fde68a"/>' +
      '<path d="M25 15L20 6" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round"/>' +
      '<polygon points="89,42 95,15 71,30" fill="#e0893f" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="87,38 91,22 76,31" fill="#fde68a"/>' +
      '<path d="M95 15L100 6" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round"/>' +
      // Head + cheek ruffs
      '<path d="M25 54Q28 28 60 28Q92 28 95 54Q96 68 85 73Q74 79 60 79Q46 79 35 73Q24 68 25 54Z" fill="#f3a257" stroke="#451a03" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<ellipse cx="52" cy="36" rx="14" ry="6" fill="#fde68a" opacity="0.45"/>' +
      // Forehead lynx stripes
      '<path d="M54 32L52 38M60 31V39M66 32L68 38" stroke="#92400e" stroke-width="2" stroke-linecap="round" opacity="0.65"/>' +
      // Cream cheek tufts & muzzle
      '<path d="M29 58Q35 72 48 70Q41 62 39 56Z" fill="#fef3c7"/>' +
      '<path d="M91 58Q85 72 72 70Q79 62 81 56Z" fill="#fef3c7"/>' +
      '<ellipse cx="60" cy="64" rx="13" ry="9.5" fill="#fef3c7"/>' +
      // Eyes, nose, grin
      '<circle cx="44" cy="51" r="5" fill="#1e293b"/><circle cx="42.4" cy="49.2" r="1.8" fill="#ffffff"/>' +
      '<circle cx="76" cy="51" r="5" fill="#1e293b"/><circle cx="74.4" cy="49.2" r="1.8" fill="#ffffff"/>' +
      eyeAccents(60, 51, 16, isGirl, '#1e293b') +
      '<polygon points="55,58.5 65,58.5 60,64" fill="#be185d"/>' +
      '<path d="M51 67Q60 73 69 67" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>';
  }

  function drawOwl(isGirl) {
    // Pip — sleek royal-violet owl
    return '' +
      // Tucked wings
      '<ellipse cx="26" cy="76" rx="11" ry="23" transform="rotate(14 26 76)" fill="#5b21b6" stroke="#2e1065" stroke-width="2.2"/>' +
      '<ellipse cx="94" cy="76" rx="11" ry="23" transform="rotate(-14 94 76)" fill="#5b21b6" stroke="#2e1065" stroke-width="2.2"/>' +
      // Ear tufts
      '<polygon points="31,32 23,12 46,24" fill="#6d28d9" stroke="#2e1065" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="89,32 97,12 74,24" fill="#6d28d9" stroke="#2e1065" stroke-width="2.2" stroke-linejoin="round"/>' +
      // Main ovoid body + top sheen
      '<ellipse cx="60" cy="67" rx="34" ry="43" fill="#7c3aed" stroke="#2e1065" stroke-width="2.3"/>' +
      '<ellipse cx="52" cy="34" rx="15" ry="7" fill="#a78bfa" opacity="0.48"/>' +
      // Lavender chest + geometric scallops
      '<ellipse cx="60" cy="83" rx="21" ry="22" fill="#ede9fe"/>' +
      '<path d="M47 78Q53 82 59 78M61 78Q67 82 73 78M52 87Q60 91 68 87" fill="none" stroke="#a78bfa" stroke-width="2.2" stroke-linecap="round"/>' +
      // Feather brow discs
      '<circle cx="44" cy="48" r="12.5" fill="#ffffff" stroke="#5b21b6" stroke-width="1.8"/>' +
      '<circle cx="76" cy="48" r="12.5" fill="#ffffff" stroke="#5b21b6" stroke-width="1.8"/>' +
      '<circle cx="44" cy="48" r="5.3" fill="#1e1b4b"/><circle cx="42.2" cy="46.2" r="1.9" fill="#ffffff"/>' +
      '<circle cx="76" cy="48" r="5.3" fill="#1e1b4b"/><circle cx="74.2" cy="46.2" r="1.9" fill="#ffffff"/>' +
      eyeAccents(60, 48, 16, isGirl, '#1e1b4b') +
      // Sleek diamond beak
      '<polygon points="54,56 66,56 60,66" fill="#f59e0b" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
      // Feet
      '<path d="M47 109H56M64 109H73" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>';
  }

  function drawParrot(isGirl) {
    // Paco / Paca — vibrant explorer macaw
    return '' +
      // Emerald tail feathers
      '<path d="M48 96L38 117L53 106L60 118L67 106L82 117L72 96Z" fill="#10b981" stroke="#064e3b" stroke-width="2.1" stroke-linejoin="round"/>' +
      // Cobalt wings
      '<ellipse cx="30" cy="80" rx="10" ry="20" transform="rotate(14 30 80)" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.2"/>' +
      '<ellipse cx="90" cy="80" rx="10" ry="20" transform="rotate(-14 90 80)" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.2"/>' +
      // Swept golden crest
      '<path d="M51 26Q53 8 60 22Q66 9 69 26Z" fill="#facc15" stroke="#9a3412" stroke-width="2.1" stroke-linejoin="round"/>' +
      // Body + golden belly
      '<ellipse cx="60" cy="83" rx="25" ry="23" fill="#ea580c" stroke="#7c2d12" stroke-width="2.2"/>' +
      '<ellipse cx="60" cy="86" rx="15" ry="16" fill="#fde047"/>' +
      // Feet
      '<path d="M48 106V113M44 112L48 108L52 112M72 106V113M68 112L72 108L76 112" stroke="#d97706" stroke-width="2.8" stroke-linecap="round"/>' +
      // Head
      '<ellipse cx="60" cy="49" rx="29" ry="26" fill="#f97316" stroke="#7c2d12" stroke-width="2.3"/>' +
      '<ellipse cx="52" cy="31" rx="13" ry="5.5" fill="#fdba74" opacity="0.55"/>' +
      // Crisp macaw eye patches
      '<ellipse cx="44" cy="48" rx="10.5" ry="9.5" fill="#ffffff"/>' +
      '<ellipse cx="76" cy="48" rx="10.5" ry="9.5" fill="#ffffff"/>' +
      '<circle cx="44" cy="48" r="4.8" fill="#0f172a"/><circle cx="42.5" cy="46.3" r="1.7" fill="#ffffff"/>' +
      '<circle cx="76" cy="48" r="4.8" fill="#0f172a"/><circle cx="74.5" cy="46.3" r="1.7" fill="#ffffff"/>' +
      eyeAccents(60, 48, 16, isGirl, '#0f172a') +
      // Glossy curved beak
      '<path d="M51 54Q60 48 69 54Q66 67 60 70Q54 67 51 54Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.1" stroke-linejoin="round"/>' +
      '<path d="M53.5 58.5Q60 62.5 66.5 58.5" fill="none" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>';
  }

  function renderBody(id, isGirl, hasFaceItem) {
    switch (id) {
      case 'matematica': return drawBeaver(isGirl, hasFaceItem);
      case 'ciencias':   return drawTurtle(isGirl);
      case 'hgp':        return drawFox(isGirl);
      case 'portugues':  return drawLynx(isGirl);
      case 'ingles':     return drawOwl(isGirl);
      default:           return drawParrot(isGirl);
    }
  }

  /* ------------------------------------------------------------------------
     Layer 3: Neck Items (scarves, ties, medals)
     ------------------------------------------------------------------------ */
  function scarfMarkup(c1, c2, y) {
    return '<g>' +
      '<path d="M35 ' + (y - 2) + 'Q60 ' + (y + 10) + ' 85 ' + (y - 2) + 'L83 ' + (y + 9) + 'Q60 ' + (y + 20) + ' 37 ' + (y + 9) + 'Z" fill="' + c1 + '" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M68 ' + (y + 7) + 'L76 ' + (y + 25) + 'L64 ' + (y + 27) + 'L60 ' + (y + 11) + 'Z" fill="' + c1 + '" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M63 ' + (y + 16) + 'L72 ' + (y + 14) + 'M64 ' + (y + 21) + 'L74 ' + (y + 19) + '" stroke="' + c2 + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '</g>';
  }

  function renderNeck(id, a) {
    if (!id) return '';
    var y = a.neckY;
    switch (id) {
      case 'scarf_indigo': return scarfMarkup('#4f46e5', '#a5b4fc', y);
      case 'scarf_teal':   return scarfMarkup('#0d9488', '#99f6e4', y);
      case 'scarf_rose':   return scarfMarkup('#e11d48', '#fecdd3', y);
      case 'scarf_coral':  return scarfMarkup('#ea580c', '#fed7aa', y);
      case 'scarf_gold':   return scarfMarkup('#d97706', '#fef08a', y);
      case 'scarf':        return scarfMarkup('#0284c7', '#bae6fd', y);
      case 'abcscarf':     return scarfMarkup('#7c3aed', '#fde047', y);
      case 'xmasscarf':    return scarfMarkup('#dc2626', '#16a34a', y);
      case 'rainbowscarf':
        return '<g>' +
          '<path d="M35 ' + (y - 2) + 'Q60 ' + (y + 10) + ' 85 ' + (y - 2) + 'L83 ' + (y + 9) + 'Q60 ' + (y + 20) + ' 37 ' + (y + 9) + 'Z" fill="#ef4444" stroke="#0f172a" stroke-width="2"/>' +
          '<path d="M39 ' + (y + 3) + 'Q60 ' + (y + 13) + ' 81 ' + (y + 3) + '" fill="none" stroke="#facc15" stroke-width="3"/>' +
          '<path d="M40 ' + (y + 7) + 'Q60 ' + (y + 16) + ' 80 ' + (y + 7) + '" fill="none" stroke="#22c55e" stroke-width="2.6"/>' +
          '<path d="M68 ' + (y + 7) + 'L76 ' + (y + 25) + 'L64 ' + (y + 27) + 'L60 ' + (y + 11) + 'Z" fill="#3b82f6" stroke="#0f172a" stroke-width="2"/>' +
          '<path d="M63 ' + (y + 17) + 'L73 ' + (y + 15) + '" stroke="#facc15" stroke-width="2.6"/>' +
          '</g>';
      case 'bowtie':
        return '<g transform="translate(60 ' + (y + 6) + ')">' +
          '<polygon points="-15,-7 0,0 -15,7" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.9" stroke-linejoin="round"/>' +
          '<polygon points="15,-7 0,0 15,7" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.9" stroke-linejoin="round"/>' +
          '<circle cx="0" cy="0" r="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>' +
          '</g>';
      case 'tie':
        return '<g transform="translate(60 ' + (y + 3) + ')">' +
          '<polygon points="-5,0 5,0 3,6 -3,6" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<polygon points="-3,6 3,6 6,21 0,27 -6,21" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1.8" stroke-linejoin="round"/>' +
          '</g>';
      case 'medal':
        return '<g>' +
          '<path d="M48 ' + (y + 1) + 'L60 ' + (y + 16) + 'L72 ' + (y + 1) + '" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="60" cy="' + (y + 20) + '" r="8" fill="#facc15" stroke="#92400e" stroke-width="2"/>' +
          '<polygon points="60,' + (y + 15) + ' 61.5,' + (y + 18.5) + ' 65,' + (y + 19) + ' 62.3,' + (y + 21.3) + ' 63,' + (y + 24.5) + ' 60,' + (y + 22.8) + ' 57,' + (y + 24.5) + ' 57.7,' + (y + 21.3) + ' 55,' + (y + 19) + ' 58.5,' + (y + 18.5) + '" fill="#b45309"/>' +
          '</g>';
      default:
        return '';
    }
  }

  /* ------------------------------------------------------------------------
     Layer 4: Face Items (glasses, shades, VR, masks)
     ------------------------------------------------------------------------ */
  function renderFace(id, a) {
    if (!id) return '';
    var y = a.eyeY;
    var sep = a.eyeSep;
    var lx = 60 - sep;
    var rx = 60 + sep;
    switch (id) {
      case 'gl_gold':
      case 'goldglasses':
        return '<g>' +
          '<circle cx="' + lx + '" cy="' + y + '" r="10.5" fill="rgba(254,240,138,0.2)" stroke="#d97706" stroke-width="3"/>' +
          '<circle cx="' + rx + '" cy="' + y + '" r="10.5" fill="rgba(254,240,138,0.2)" stroke="#d97706" stroke-width="3"/>' +
          '<line x1="' + (lx + 10.5) + '" y1="' + y + '" x2="' + (rx - 10.5) + '" y2="' + y + '" stroke="#d97706" stroke-width="3"/>' +
          '</g>';
      case 'gl_round':
      case 'glasses':
        return '<g>' +
          '<circle cx="' + lx + '" cy="' + y + '" r="10.5" fill="rgba(255,255,255,0.24)" stroke="#1e293b" stroke-width="2.8"/>' +
          '<circle cx="' + rx + '" cy="' + y + '" r="10.5" fill="rgba(255,255,255,0.24)" stroke="#1e293b" stroke-width="2.8"/>' +
          '<line x1="' + (lx + 10.5) + '" y1="' + y + '" x2="' + (rx - 10.5) + '" y2="' + y + '" stroke="#1e293b" stroke-width="2.8"/>' +
          '</g>';
      case 'gl_lab':
        return '<g>' +
          '<rect x="' + (lx - 11.5) + '" y="' + (y - 9.5) + '" width="23" height="19" rx="7" fill="rgba(56,189,248,0.34)" stroke="#0f766e" stroke-width="3"/>' +
          '<rect x="' + (rx - 11.5) + '" y="' + (y - 9.5) + '" width="23" height="19" rx="7" fill="rgba(56,189,248,0.34)" stroke="#0f766e" stroke-width="3"/>' +
          '<line x1="' + (lx + 11.5) + '" y1="' + y + '" x2="' + (rx - 11.5) + '" y2="' + y + '" stroke="#0f766e" stroke-width="3.2"/>' +
          '</g>';
      case 'gl_sol':
      case 'sunglasses':
        return '<g>' +
          '<rect x="' + (lx - 12) + '" y="' + (y - 8) + '" width="24" height="16" rx="6" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>' +
          '<rect x="' + (rx - 12) + '" y="' + (y - 8) + '" width="24" height="16" rx="6" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>' +
          '<line x1="' + (lx + 12) + '" y1="' + (y - 2) + '" x2="' + (rx - 12) + '" y2="' + (y - 2) + '" stroke="#0f172a" stroke-width="3"/>' +
          '<path d="M' + (lx - 7) + ' ' + (y - 4) + 'L' + (lx - 2) + ' ' + (y + 3) + 'M' + (rx - 7) + ' ' + (y - 4) + 'L' + (rx - 2) + ' ' + (y + 3) + '" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>' +
          '</g>';
      case 'gl_star':
      case 'starglasses':
        return '<g>' +
          '<polygon points="' + lx + ',' + (y - 12) + ' ' + (lx + 3.5) + ',' + (y - 4) + ' ' + (lx + 12) + ',' + (y - 3) + ' ' + (lx + 5.5) + ',' + (y + 3) + ' ' + (lx + 7.5) + ',' + (y + 11.5) + ' ' + lx + ',' + (y + 7) + ' ' + (lx - 7.5) + ',' + (y + 11.5) + ' ' + (lx - 5.5) + ',' + (y + 3) + ' ' + (lx - 12) + ',' + (y - 3) + ' ' + (lx - 3.5) + ',' + (y - 4) + '" fill="#6366f1" fill-opacity="0.72" stroke="#312e81" stroke-width="2"/>' +
          '<polygon points="' + rx + ',' + (y - 12) + ' ' + (rx + 3.5) + ',' + (y - 4) + ' ' + (rx + 12) + ',' + (y - 3) + ' ' + (rx + 5.5) + ',' + (y + 3) + ' ' + (rx + 7.5) + ',' + (y + 11.5) + ' ' + rx + ',' + (y + 7) + ' ' + (rx - 7.5) + ',' + (y + 11.5) + ' ' + (rx - 5.5) + ',' + (y + 3) + ' ' + (rx - 12) + ',' + (y - 3) + ' ' + (rx - 3.5) + ',' + (y - 4) + '" fill="#6366f1" fill-opacity="0.72" stroke="#312e81" stroke-width="2"/>' +
          '<line x1="' + (lx + 10) + '" y1="' + y + '" x2="' + (rx - 10) + '" y2="' + y + '" stroke="#312e81" stroke-width="2.6"/>' +
          '</g>';
      case 'mask':
        return '<g>' +
          '<path d="M29 ' + y + 'Q42 ' + (y - 12) + ' 60 ' + (y - 4) + 'Q78 ' + (y - 12) + ' 91 ' + y + 'Q79 ' + (y + 11) + ' 60 ' + (y + 5) + 'Q41 ' + (y + 11) + ' 29 ' + y + 'Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<ellipse cx="' + lx + '" cy="' + y + '" rx="6.5" ry="4.5" fill="#ffffff"/>' +
          '<ellipse cx="' + rx + '" cy="' + y + '" rx="6.5" ry="4.5" fill="#ffffff"/>' +
          '</g>';
      case 'vr':
        return '<g>' +
          '<rect x="28" y="' + (y - 11) + '" width="64" height="22" rx="9" fill="#0f172a" stroke="#334155" stroke-width="2.4"/>' +
          '<rect x="33" y="' + (y - 6) + '" width="54" height="12" rx="5" fill="#0ea5e9" opacity="0.88"/>' +
          '<path d="M38 ' + (y - 3) + 'H60" stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>' +
          '</g>';
      default:
        return '';
    }
  }

  /* ------------------------------------------------------------------------
     Layer 5: Head Items (caps, crowns, hats, helmets, headphones)
     ------------------------------------------------------------------------ */
  function renderHead(id, a) {
    if (!id) return '';
    var y = a.headY;
    switch (id) {
      case 'hat_cap':
      case 'cap':
        return '<g>' +
          '<path d="M32 ' + (y + 10) + 'Q60 ' + (y - 16) + ' 88 ' + (y + 10) + 'Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="M30 ' + (y + 9) + 'Q60 ' + (y + 14) + ' 96 ' + (y + 12) + 'Q84 ' + (y + 4) + ' 60 ' + (y + 6) + 'Z" fill="#0369a1" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>' +
          '<circle cx="60" cy="' + (y - 3) + '" r="3" fill="#e0f2fe"/>' +
          '</g>';
      case 'beanie':
        return '<g>' +
          '<path d="M32 ' + (y + 11) + 'Q60 ' + (y - 18) + ' 88 ' + (y + 11) + 'Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<rect x="30" y="' + (y + 6) + '" width="60" height="9" rx="4.5" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>' +
          '<circle cx="60" cy="' + (y - 8) + '" r="6" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.8"/>' +
          '</g>';
      case 'hat_boina':
      case 'beret':
        return '<g>' +
          '<ellipse cx="56" cy="' + (y + 4) + '" rx="29" ry="11" transform="rotate(-8 56 ' + (y + 4) + ')" fill="#be185d" stroke="#500724" stroke-width="2.2"/>' +
          '<rect x="57" y="' + (y - 10) + '" width="4" height="6" rx="2" fill="#500724"/>' +
          '</g>';
      case 'headband':
        return '<g>' +
          '<path d="M29 ' + (y + 12) + 'Q60 ' + (y + 2) + ' 91 ' + (y + 12) + '" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M31 ' + (y + 12) + 'Q60 ' + (y + 2) + ' 89 ' + (y + 12) + '" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 5" opacity="0.8"/>' +
          '</g>';
      case 'headphones':
        return '<g>' +
          '<path d="M27 ' + (a.eyeY - 2) + 'Q27 ' + (y - 6) + ' 60 ' + (y - 6) + 'Q93 ' + (y - 6) + ' 93 ' + (a.eyeY - 2) + '" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/>' +
          '<rect x="20" y="' + (a.eyeY - 11) + '" width="12" height="22" rx="6" fill="#38bdf8" stroke="#0f172a" stroke-width="2.2"/>' +
          '<rect x="88" y="' + (a.eyeY - 11) + '" width="12" height="22" rx="6" fill="#38bdf8" stroke="#0f172a" stroke-width="2.2"/>' +
          '</g>';
      case 'hat_crown':
      case 'crown':
      case 'goldcrown':
        var shine = id === 'goldcrown' ? '#fef08a' : '#fde047';
        return '<g>' +
          '<polygon points="36,' + (y + 10) + ' 33,' + (y - 11) + ' 49,' + (y + 1) + ' 60,' + (y - 15) + ' 71,' + (y + 1) + ' 87,' + (y - 11) + ' 84,' + (y + 10) + '" fill="#facc15" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<circle cx="60" cy="' + (y + 3) + '" r="3.4" fill="#ef4444"/>' +
          '<circle cx="44" cy="' + (y + 4) + '" r="2.6" fill="#0ea5e9"/>' +
          '<circle cx="76" cy="' + (y + 4) + '" r="2.6" fill="#22c55e"/>' +
          '<line x1="39" y1="' + (y + 7) + '" x2="81" y2="' + (y + 7) + '" stroke="' + shine + '" stroke-width="2" opacity="0.7"/>' +
          '</g>';
      case 'flowers':
        return '<g>' +
          '<circle cx="38" cy="' + (y + 8) + '" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="38" cy="' + (y + 8) + '" r="2.2" fill="#fde047"/>' +
          '<circle cx="52" cy="' + (y + 4) + '" r="6.5" fill="#f472b6" stroke="#831843" stroke-width="1.5"/><circle cx="52" cy="' + (y + 4) + '" r="2.4" fill="#fde047"/>' +
          '<circle cx="68" cy="' + (y + 4) + '" r="6.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="68" cy="' + (y + 4) + '" r="2.4" fill="#fde047"/>' +
          '<circle cx="82" cy="' + (y + 8) + '" r="6" fill="#f472b6" stroke="#831843" stroke-width="1.5"/><circle cx="82" cy="' + (y + 8) + '" r="2.2" fill="#fde047"/>' +
          '</g>';
      case 'hat_grad':
        return '<g>' +
          '<rect x="40" y="' + (y + 1) + '" width="40" height="10" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>' +
          '<polygon points="60,' + (y - 12) + ' 95,' + (y + 1) + ' 60,' + (y + 12) + ' 25,' + (y + 1) + '" fill="#0f172a" stroke="#334155" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<path d="M84 ' + (y + 5) + 'V' + (y + 19) + '" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="84" cy="' + (y + 20) + '" r="3" fill="#facc15"/>' +
          '</g>';
      case 'tophat':
        return '<g>' +
          '<rect x="38" y="' + (y - 16) + '" width="44" height="25" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>' +
          '<rect x="38" y="' + (y + 1) + '" width="44" height="6" fill="#dc2626"/>' +
          '<rect x="24" y="' + (y + 6) + '" width="72" height="7" rx="3.5" fill="#0f172a"/>' +
          '</g>';
      case 'hat_sombrero':
        return '<g>' +
          '<ellipse cx="60" cy="' + (y + 8) + '" rx="38" ry="8.5" fill="#facc15" stroke="#92400e" stroke-width="2.2"/>' +
          '<path d="M40 ' + (y + 7) + 'Q60 ' + (y - 18) + ' 80 ' + (y + 7) + 'Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>' +
          '<path d="M41 ' + (y + 3) + 'Q60 ' + (y + 7) + ' 79 ' + (y + 3) + '" fill="none" stroke="#dc2626" stroke-width="3.2"/>' +
          '</g>';
      case 'pirate':
        return '<g>' +
          '<path d="M24 ' + (y + 10) + 'Q60 ' + (y - 20) + ' 96 ' + (y + 10) + 'Q60 ' + (y + 15) + ' 24 ' + (y + 10) + 'Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<circle cx="60" cy="' + (y + 1) + '" r="4.8" fill="#f8fafc"/>' +
          '<path d="M55 ' + (y + 7) + 'L65 ' + (y + 7) + '" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round"/>' +
          '</g>';
      case 'wizard':
        return '<g>' +
          '<ellipse cx="60" cy="' + (y + 9) + '" rx="34" ry="7.5" fill="#4c1d95" stroke="#2e1065" stroke-width="2.1"/>' +
          '<polygon points="39,' + (y + 8) + ' 62,' + (y - 25) + ' 81,' + (y + 8) + '" fill="#6d28d9" stroke="#2e1065" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<circle cx="57" cy="' + (y - 6) + '" r="2.6" fill="#fde047"/>' +
          '<circle cx="66" cy="' + (y + 1) + '" r="2" fill="#fde047"/>' +
          '</g>';
      case 'viking':
        return '<g>' +
          '<path d="M31 ' + (y + 11) + 'Q60 ' + (y - 16) + ' 89 ' + (y + 11) + 'Z" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>' +
          '<path d="M33 ' + (y + 2) + 'Q14 ' + (y - 8) + ' 20 ' + (y - 20) + 'Q26 ' + (y - 9) + ' 39 ' + (y - 4) + 'Z" fill="#fef3c7" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M87 ' + (y + 2) + 'Q106 ' + (y - 8) + ' 100 ' + (y - 20) + 'Q94 ' + (y - 9) + ' 81 ' + (y - 4) + 'Z" fill="#fef3c7" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>' +
          '</g>';
      case 'spacehelmet':
        return '<g>' +
          '<circle cx="60" cy="' + (a.eyeY + 2) + '" r="41" fill="rgba(186,230,253,0.22)" stroke="#e2e8f0" stroke-width="3.6"/>' +
          '<circle cx="60" cy="' + (a.eyeY + 2) + '" r="41" fill="none" stroke="#64748b" stroke-width="1.4"/>' +
          '<path d="M33 ' + (a.eyeY - 22) + 'Q42 ' + (a.eyeY - 30) + ' 55 ' + (a.eyeY - 30) + '" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3.5" stroke-linecap="round"/>' +
          '</g>';
      case 'party':
        return '<g>' +
          '<polygon points="44,' + (y + 10) + ' 60,' + (y - 24) + ' 76,' + (y + 10) + '" fill="#ec4899" stroke="#831843" stroke-width="2.1" stroke-linejoin="round"/>' +
          '<line x1="49" y1="' + (y + 2) + '" x2="71" y2="' + (y + 2) + '" stroke="#fde047" stroke-width="2.6"/>' +
          '<circle cx="60" cy="' + (y - 24) + '" r="4.5" fill="#fde047" stroke="#92400e" stroke-width="1.6"/>' +
          '</g>';
      case 'santahat':
        return '<g>' +
          '<path d="M32 ' + (y + 9) + 'Q58 ' + (y - 22) + ' 92 ' + (y - 2) + 'L85 ' + (y + 10) + 'Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<rect x="29" y="' + (y + 5) + '" width="60" height="9" rx="4.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>' +
          '<circle cx="94" cy="' + (y - 1) + '" r="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>' +
          '</g>';
      case 'elfhat':
        return '<g>' +
          '<path d="M32 ' + (y + 9) + 'Q58 ' + (y - 22) + ' 92 ' + (y - 4) + 'L84 ' + (y + 10) + 'Z" fill="#16a34a" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="M30 ' + (y + 8) + 'L40 ' + (y + 14) + 'L50 ' + (y + 8) + 'L60 ' + (y + 14) + 'L70 ' + (y + 8) + 'L80 ' + (y + 14) + 'L89 ' + (y + 8) + '" fill="none" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="93" cy="' + (y - 3) + '" r="5" fill="#fde047" stroke="#92400e" stroke-width="1.6"/>' +
          '</g>';
      case 'antlers':
        return '<g stroke="#78350f" stroke-width="4.5" stroke-linecap="round" fill="none">' +
          '<path d="M40 ' + (y + 6) + 'L26 ' + (y - 18) + 'M32 ' + (y - 7) + 'L22 ' + (y - 5) + 'M36 ' + (y - 11) + 'L39 ' + (y - 20) + '"/>' +
          '<path d="M80 ' + (y + 6) + 'L94 ' + (y - 18) + 'M88 ' + (y - 7) + 'L98 ' + (y - 5) + 'M84 ' + (y - 11) + 'L81 ' + (y - 20) + '"/>' +
          '</g>';
      default:
        return '';
    }
  }

  function render(id, opts) {
    var o = opts || {};
    var isGirl = o.gender === 'f';
    var eq = normEq(o.equipped);
    var size = o.size || 58;
    var cls = o.className || 'mascot-svg';
    var anchor = ANCHORS[id] || ANCHORS.ingles;
    return '<svg class="' + cls + '" width="' + size + '" height="' + size + '" viewBox="0 -6 120 126" aria-hidden="true">' +
      renderBack(eq.back, anchor) +
      renderBody(id, isGirl, !!eq.face) +
      renderNeck(eq.neck, anchor) +
      renderFace(eq.face, anchor) +
      renderHead(eq.head, anchor) +
      '</svg>';
  }

  window.Ano6Mascots = {
    render: render,
    hasOutfit: hasOutfit
  };
})();
