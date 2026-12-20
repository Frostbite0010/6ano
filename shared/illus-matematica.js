/* Textbook-style adaptive SVG illustrations for Matemática (6.º Ano, pt-PT) */
(function () {
  'use strict';

  function wrap(w, h, label, body) {
    return `<div class="vis-box"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg></div>`;
  }

  /* ==================== UNIDADE 1: NÚMEROS NATURAIS ==================== */

  function potMulRules() {
    return wrap(480, 190, 'Regras da multiplicação de potências: mesma base e mesmo expoente', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">MULTIPLICAR POTÊNCIAS: 2 REGRAS DE OURO</text>

      <!-- Same base -->
      <rect x="8" y="30" width="228" height="148" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="18" y="40" width="208" height="24" rx="7" fill="#15803d"/>
      <text x="122" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">1. MESMA BASE → SOMA</text>
      <text x="122" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">2³ × 2⁴ = 2³⁺⁴ = 2⁷</text>
      <rect x="20" y="102" width="204" height="44" rx="8" fill="#ffffff" stroke="#4ade80"/>
      <text x="122" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">(2×2×2) × (2×2×2×2)</text>
      <text x="122" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">= 7 vezes o número 2!</text>
      <text x="122" y="165" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">A base mantém-se sempre igual!</text>

      <!-- Same exponent -->
      <rect x="244" y="30" width="228" height="148" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="254" y="40" width="208" height="24" rx="7" fill="#0369a1"/>
      <text x="358" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">2. MESMO EXPOENTE → ×</text>
      <text x="358" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#0c4a6e">2³ × 5³ = (2×5)³ = 10³</text>
      <rect x="256" y="102" width="204" height="44" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="358" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Multiplica as bases (2 × 5 = 10)</text>
      <text x="358" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">e mantém o expoente 3!</text>
      <text x="358" y="165" text-anchor="middle" font-size="9" font-weight="700" fill="#075985">Dica: 5 = 5¹ (expoente escondido)</text>
    `);
  }

  function potDivRules() {
    return wrap(480, 190, 'Regras da divisão de potências: mesma base subtrai expoentes e mesmo expoente divide bases', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">DIVIDIR POTÊNCIAS (INVERSO DE MULTIPLICAR)</text>

      <!-- Same base -->
      <rect x="8" y="30" width="228" height="148" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="18" y="40" width="208" height="24" rx="7" fill="#b45309"/>
      <text x="122" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">1. MESMA BASE → SUBTRAI</text>
      <text x="122" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#92400e">5⁶ ÷ 5² = 5⁶⁻² = 5⁴</text>
      <rect x="20" y="102" width="204" height="44" rx="8" fill="#ffffff" stroke="#f59e0b"/>
      <text x="122" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Cortas 2 fatores "5" em cima</text>
      <text x="122" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">e sobram 6 − 2 = 4 fatores!</text>
      <text x="122" y="165" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">× soma (+)  •  ÷ subtrai (−)</text>

      <!-- Same exponent -->
      <rect x="244" y="30" width="228" height="148" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <rect x="254" y="40" width="208" height="24" rx="7" fill="#6d28d9"/>
      <text x="358" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">2. MESMO EXPOENTE → ÷</text>
      <text x="358" y="88" text-anchor="middle" font-size="14.5" font-weight="800" fill="#5b21b6">12³ ÷ 4³ = (12÷4)³ = 3³</text>
      <rect x="256" y="102" width="204" height="44" rx="8" fill="#ffffff" stroke="#a78bfa"/>
      <text x="358" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Divide as bases (12 ÷ 4 = 3)</text>
      <text x="358" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6d28d9">e mantém o expoente 3!</text>
      <text x="358" y="165" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">Sempre com divisor ≠ 0</text>
    `);
  }

  function potZero() {
    return wrap(480, 184, 'Escada visual mostrando porque qualquer número diferente de zero elevado a zero é igual a um', `
      <rect x="8" y="10" width="464" height="164" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="240" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">⭐ PORQUE É QUE a⁰ = 1? (DESCE A ESCADA A DIVIDIR POR 2!)</text>

      <!-- 4 step blocks -->
      <rect x="22" y="48" width="84" height="66" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
      <text x="64" y="75" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">2³</text>
      <text x="64" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">= 8</text>

      <text x="120" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">÷2 →</text>

      <rect x="135" y="56" width="84" height="58" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
      <text x="177" y="80" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">2²</text>
      <text x="177" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">= 4</text>

      <text x="233" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">÷2 →</text>

      <rect x="248" y="64" width="84" height="50" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
      <text x="290" y="85" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">2¹</text>
      <text x="290" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">= 2</text>

      <text x="346" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">÷2 →</text>

      <rect x="361" y="64" width="96" height="50" rx="10" fill="#15803d"/>
      <text x="409" y="85" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">2⁰ = 1!</text>
      <text x="409" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#dcfce7">(2 ÷ 2 = 1)</text>

      <rect x="22" y="130" width="435" height="32" rx="8" fill="#14532d"/>
      <text x="240" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">a⁰ = 1 (a ≠ 0)  •  a¹ = a  •  1ⁿ = 1  (Cuidado: 7⁰ é 1, NUNCA 0!)</text>
    `);
  }

  function mdcMmcVenn() {
    return wrap(480, 204, 'Diagrama de Venn dos fatores primos de 12 e 18 mostrando m.d.c. e m.m.c.', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">DIAGRAMA DE VENN: m.d.c. e m.m.c. DE 12 E 18</text>

      <!-- Left circle: 12 -->
      <circle cx="192" cy="92" r="64" fill="#38bdf8" fill-opacity="0.28" stroke="#0284c7" stroke-width="2.5"/>
      <!-- Right circle: 18 -->
      <circle cx="288" cy="92" r="64" fill="#facc15" fill-opacity="0.28" stroke="#d97706" stroke-width="2.5"/>

      <!-- Circle headers -->
      <text x="150" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">12</text>
      <text x="330" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">18</text>

      <!-- Only 12 factor -->
      <circle cx="164" cy="92" r="17" fill="#0284c7"/>
      <text x="164" y="97" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">2</text>

      <!-- Common factors (overlap) -->
      <circle cx="240" cy="74" r="17" fill="#15803d"/>
      <text x="240" y="79" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">2</text>
      <circle cx="240" cy="114" r="17" fill="#15803d"/>
      <text x="240" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">3</text>

      <!-- Only 18 factor -->
      <circle cx="316" cy="92" r="17" fill="#d97706"/>
      <text x="316" y="97" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">3</text>

      <!-- Bottom explanation pills -->
      <rect x="8" y="164" width="228" height="32" rx="9" fill="#15803d"/>
      <text x="122" y="184" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">m.d.c.(12,18) = meio: 2×3 = 6</text>

      <rect x="244" y="164" width="228" height="32" rx="9" fill="#0369a1"/>
      <text x="358" y="184" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">m.m.c.(12,18) = tudo: 2×2×3×3 = 36</text>
    `);
  }

  function mdcMmcProblems() {
    return wrap(480, 184, 'Palavras-chave para saber quando usar m.d.c. ou m.m.c. num problema', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">QUAL USAR NUM PROBLEMA?</text>

      <rect x="8" y="30" width="228" height="142" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="18" y="40" width="208" height="24" rx="7" fill="#15803d"/>
      <text x="122" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">✂️ USAR m.d.c.</text>
      <text x="122" y="83" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">• Dividir / repartir igualmente</text>
      <text x="122" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">• Maior número de grupos/caixas</text>
      <text x="122" y="121" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">• Sem sobrar nenhum elemento</text>
      <rect x="20" y="136" width="204" height="26" rx="7" fill="#ffffff" stroke="#22c55e"/>
      <text x="122" y="153" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">Ex.: 18 mirtilos e 24 morangos → 6</text>

      <rect x="244" y="30" width="228" height="142" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="254" y="40" width="208" height="24" rx="7" fill="#b45309"/>
      <text x="358" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">⏰ USAR m.m.c.</text>
      <text x="358" y="83" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">• Voltar a coincidir / juntos</text>
      <text x="358" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">• Ao mesmo tempo outra vez</text>
      <text x="358" y="121" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">• De X em X minutos / dias</text>
      <rect x="256" y="136" width="204" height="26" rx="7" fill="#ffffff" stroke="#f59e0b"/>
      <text x="358" y="153" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Ex.: de 6 em 6 e de 8 em 8 → 24</text>
    `);
  }

  /* ==================== UNIDADE 2: ÂNGULOS E ROTAÇÕES ==================== */

  function poligonosRegulares() {
    return wrap(480, 184, 'Galeria dos polígonos regulares: triângulo equilátero, quadrado, pentágono e hexágono', `
      <text x="240" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">POLÍGONOS REGULARES (LADOS = E ÂNGULOS =)</text>

      <!-- Triangle -->
      <rect x="8" y="28" width="110" height="114" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <polygon points="63,46 93,98 33,98" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
      <text x="63" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">Triângulo eq.</text>
      <text x="63" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">3 lados • 60°</text>

      <!-- Square -->
      <rect x="126" y="28" width="110" height="114" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="155" y="48" width="52" height="52" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>
      <text x="181" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">Quadrado</text>
      <text x="181" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#075985">4 lados • 90°</text>

      <!-- Pentagon -->
      <rect x="244" y="28" width="110" height="114" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <polygon points="299,45 327,65 316,98 282,98 271,65" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
      <text x="299" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Pentágono</text>
      <text x="299" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">5 lados • 108°</text>

      <!-- Hexagon -->
      <rect x="362" y="28" width="110" height="114" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <polygon points="417,45 443,60 443,88 417,103 391,88 391,60" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.5"/>
      <text x="417" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Hexágono</text>
      <text x="417" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">6 lados • 120°</text>

      <rect x="8" y="150" width="464" height="26" rx="8" fill="#15803d"/>
      <text x="240" y="167" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Cuidado: o losango tem 4 lados iguais, mas ângulos diferentes (não é regular!)</text>
    `);
  }

  /* ==================== UNIDADE 3: FRAÇÕES ==================== */

  function fracMulGrid() {
    // 3 columns x 4 rows area grid showing 2/3 x 3/4 = 6/12 = 1/2
    const x0 = 26, y0 = 42, cw = 54, ch = 26;
    let cells = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const inA = c < 2;      // 2/3 columns
        const inB = r < 3;      // 3/4 rows
        const fill = inA && inB ? '#16a34a' : inA ? '#bae6fd' : inB ? '#fde68a' : '#f8fafc';
        cells += `<rect x="${x0 + c * cw}" y="${y0 + r * ch}" width="${cw}" height="${ch}" fill="${fill}" stroke="#334155" stroke-width="1.5"/>`;
        if (inA && inB) {
          cells += `<text x="${x0 + c * cw + cw / 2}" y="${y0 + r * ch + 17}" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">✓</text>`;
        }
      }
    }
    return wrap(480, 196, 'Grelha visual da multiplicação de frações dois terços vezes três quartos igual a seis doze avos', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">MULTIPLICAR FRAÇÕES NA GRELHA</text>

      <!-- Left: Area model -->
      ${cells}
      <text x="107" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">2/3 (2 colunas de 3)</text>
      <text x="14" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706" transform="rotate(-90 14 88)">3/4</text>
      <text x="107" y="162" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">6 quadrados ✓ de 12 totais</text>

      <!-- Right: Formula & Power rule -->
      <rect x="210" y="32" width="262" height="72" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="341" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">CIMA × CIMA  /  BAIXO × BAIXO</text>
      <text x="341" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">2/3 × 3/4 = 6/12 = 1/2</text>
      <text x="341" y="94" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">Não precisas do mesmo denominador!</text>

      <rect x="210" y="114" width="262" height="58" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="341" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Potência de fração:  (2/3)² = 2²/3² = 4/9</text>
      <text x="341" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">"de" significa ×  (ex.: 1/2 de 3/5 = 3/10)</text>
    `);
  }

  function fracDivMTI() {
    return wrap(480, 186, 'Truque M.T.I. da divisão de frações: mantém, troca e inverte', `
      <rect x="8" y="10" width="464" height="166" rx="14" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="240" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">🚀 TRUQUE M.T.I. — DIVIDIR FRAÇÕES</text>

      <!-- Step 1: Mantém -->
      <rect x="20" y="44" width="132" height="72" rx="11" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="86" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">M • MANTÉM</text>
      <text x="86" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="#0369a1">2/3</text>
      <text x="86" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">1.ª fração igual</text>

      <!-- Step 2: Troca -->
      <rect x="174" y="44" width="132" height="72" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="240" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">T • TROCA</text>
      <text x="240" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">÷  →  ×</text>
      <text x="240" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">passa a multiplicar</text>

      <!-- Step 3: Inverte -->
      <rect x="328" y="44" width="132" height="72" rx="11" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="394" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9d174d">I • INVERTE</text>
      <text x="394" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="#be185d">1/5  ⇄  5/1</text>
      <text x="394" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#831843">cima ↔ baixo!</text>

      <!-- Result bar -->
      <rect x="20" y="128" width="440" height="36" rx="9" fill="#15803d"/>
      <text x="240" y="151" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">2/3 ÷ 1/5   =   2/3 × 5/1   =   10/3</text>
    `);
  }

  /* ==================== 3 READING STORY BANNERS ==================== */

  function storyConchas() {
    return wrap(480, 108, 'Ilustração: A loja de conchas na praia e cestinhos com m.d.c.', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🐚</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">24 rosa + 36 amarelas</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">cestinhos iguais sem sobrar</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#15803d"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">m.d.c.(24, 36) = 12</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#dcfce7">2 rosa + 3 amarelas cada</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">A Loja de Conchas — m.d.c. num problema real</text>
    `);
  }

  function storyAzulejos() {
    return wrap(480, 108, 'Ilustração: Azulejos portugueses e rosáceas com simetrias', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🏛️</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Azulejos & Rosáceas</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">reflexão e rotação</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#0369a1"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">12 pétalas = 360° ÷ 12</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#bae6fd">ângulo mínimo: 30°</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">Azulejos e Rosáceas — a matemática nos monumentos</text>
    `);
  }

  function storyCompota() {
    return wrap(480, 108, 'Ilustração: A compota de framboesa da Laís em frascos e frações', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🍓</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">10 kg de compota</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">3/5 de 10 = 6 kg grandes</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#be185d"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">4 kg ÷ 8 potes = 1/2 kg</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#fce7f3">meio quilograma cada</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">A Compota da Laís — frações na cozinha</text>
    `);
  }

  window.MatematicaIllus = {
    potMulRules,
    potDivRules,
    potZero,
    mdcMmcVenn,
    mdcMmcProblems,
    poligonosRegulares,
    fracMulGrid,
    fracDivMTI,
    storyConchas,
    storyAzulejos,
    storyCompota
  };
})();
