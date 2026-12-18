/* Textbook-style adaptive SVG illustrations for Inglês (6.º Ano, pt-PT + en-GB) */
(function () {
  'use strict';

  function wrap(w, h, label, body) {
    return `<div class="vis-box"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg></div>`;
  }

  /* ==================== UNIT 1 ==================== */

  function presentSimple() {
    return wrap(472, 198, 'Present Simple: regra do S em he, she, it e do ou does nas perguntas', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">PRESENT SIMPLE: A REGRA DO +S</text>

      <!-- Group 1: I / you / we / they -->
      <rect x="8" y="28" width="224" height="106" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="120" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">I / you / we / they</text>
      <rect x="20" y="58" width="200" height="30" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="120" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Verbo normal:  play, watch</text>
      <text x="120" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Neg.: don't play</text>
      <text x="120" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Perg.: DO you play?</text>

      <!-- Group 2: He / she / it -->
      <rect x="240" y="28" width="224" height="106" rx="13" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="352" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">he / she / it  (+S / +ES!)</text>
      <rect x="252" y="58" width="200" height="30" rx="8" fill="#6d28d9"/>
      <text x="352" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">plays • watches • studies</text>
      <text x="352" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Neg.: doesn't play (tira o S!)</text>
      <text x="352" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Perg.: DOES she play?</text>

      <!-- Bottom frequency ladder -->
      <rect x="8" y="142" width="456" height="48" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="236" y="159" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">100% always → usually → often → sometimes → 0% never</text>
      <text x="236" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Antes do verbo: She always plays. (Depois de "be": He is never late.)</text>
    `);
  }

  function feelingsFaces() {
    return wrap(472, 180, 'Sentimentos em inglês: happy, excited, nervous, bored e tired', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">FEELINGS (COMO ME SINTO?)</text>

      <rect x="8" y="30" width="84" height="106" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="50" y="68" text-anchor="middle" font-size="30">😄</text>
      <text x="50" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">happy</text>
      <text x="50" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">feliz</text>

      <rect x="101" y="30" width="84" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="143" y="68" text-anchor="middle" font-size="30">🤩</text>
      <text x="143" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">excited</text>
      <text x="143" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">entusiasmado</text>

      <rect x="194" y="30" width="84" height="106" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="236" y="68" text-anchor="middle" font-size="30">😰</text>
      <text x="236" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">nervous</text>
      <text x="236" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#881337">nervoso</text>

      <rect x="287" y="30" width="84" height="106" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="329" y="68" text-anchor="middle" font-size="30">😑</text>
      <text x="329" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">bored</text>
      <text x="329" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">aborrecido</text>

      <rect x="380" y="30" width="84" height="106" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="422" y="68" text-anchor="middle" font-size="30">😴</text>
      <text x="422" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">tired</text>
      <text x="422" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#4c1d95">cansado</text>

      <rect x="8" y="144" width="456" height="28" rx="8" fill="#6d28d9"/>
      <text x="236" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Truque: excited = entusiasmado  •  bored = pessoa entediada (-ed)!</text>
    `);
  }

  /* ==================== UNIT 2 ==================== */

  function mustRules() {
    return wrap(472, 184, 'Regras escolares com must, mustn’t e have to', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">SCHOOL RULES: MUST / HAVE TO</text>

      <rect x="8" y="30" width="144" height="142" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="80" y="54" text-anchor="middle" font-size="22">✅</text>
      <text x="80" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">MUST</text>
      <text x="80" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Obrigação forte</text>
      <rect x="16" y="106" width="128" height="54" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="80" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">You must listen</text>
      <text x="80" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">to the teacher.</text>
      <text x="80" y="153" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">(sem "to" depois!)</text>

      <rect x="164" y="30" width="144" height="142" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="236" y="54" text-anchor="middle" font-size="22">🚫</text>
      <text x="236" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">MUSTN'T</text>
      <text x="236" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">PROIBIDO!</text>
      <rect x="172" y="106" width="128" height="54" rx="8" fill="#b91c1c"/>
      <text x="236" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">You mustn't use</text>
      <text x="236" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">your phone in class.</text>
      <text x="236" y="153" text-anchor="middle" font-size="8.5" font-weight="600" fill="#fee2e2">(não podes mesmo!)</text>

      <rect x="320" y="30" width="144" height="142" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="392" y="54" text-anchor="middle" font-size="22">📋</text>
      <text x="392" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">DON'T HAVE TO</text>
      <text x="392" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">Não é preciso</text>
      <rect x="328" y="106" width="128" height="54" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="392" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">You don't have to</text>
      <text x="392" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">wear a tie today.</text>
      <text x="392" y="153" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">(é opcional!)</text>
    `);
  }

  function clockTime() {
    return wrap(472, 198, 'Relógio analógico em inglês: past, half past e to', `
      <!-- Clock face on left -->
      <rect x="8" y="10" width="210" height="178" rx="14" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="113" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">🕒 TELLING THE TIME</text>
      <circle cx="113" cy="108" r="56" fill="#ffffff" stroke="#6d28d9" stroke-width="3"/>
      <!-- Right half (PAST) vs Left half (TO) -->
      <path d="M113 54 A54 54 0 0 1 113 162 Z" fill="#dcfce7" opacity="0.65"/>
      <path d="M113 54 A54 54 0 0 0 113 162 Z" fill="#fee2e2" opacity="0.65"/>
      <text x="113" y="68" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">o'clock</text>
      <text x="145" y="111" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">PAST →</text>
      <text x="81" y="111" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">← TO</text>
      <text x="113" y="154" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">half past</text>
      <line x1="113" y1="108" x2="113" y2="80" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      <line x1="113" y1="108" x2="142" y2="108" stroke="#6d28d9" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="113" cy="108" r="4" fill="#6d28d9"/>

      <!-- Right examples -->
      <rect x="228" y="10" width="236" height="178" rx="14" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
      <text x="346" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#155e75">EXEMPLOS ÚTEIS</text>

      <rect x="240" y="42" width="212" height="28" rx="7" fill="#ffffff" stroke="#06b6d4"/>
      <text x="346" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">08:00  →  eight o'clock</text>

      <rect x="240" y="76" width="212" height="28" rx="7" fill="#dcfce7" stroke="#16a34a"/>
      <text x="346" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">08:15  →  quarter PAST eight</text>

      <rect x="240" y="110" width="212" height="28" rx="7" fill="#ffffff" stroke="#06b6d4"/>
      <text x="346" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#0e7490">08:30  →  half PAST eight</text>

      <rect x="240" y="144" width="212" height="32" rx="7" fill="#b91c1c"/>
      <text x="346" y="164" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">08:45  →  quarter TO nine</text>
    `);
  }

  /* ==================== UNIT 3 ==================== */

  function houseRooms() {
    return wrap(472, 196, 'Divisões da casa e mobília em inglês', `
      <text x="236" y="17" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">ROOMS & FURNITURE IN THE HOUSE</text>
      <!-- Roof -->
      <polygon points="24,62 236,24 448,62" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
      <!-- Upper floor: Bedroom + Bathroom -->
      <rect x="36" y="62" width="196" height="58" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
      <text x="134" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">🛏️ BEDROOM</text>
      <text x="134" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">bed, wardrobe, desk, lamp</text>

      <rect x="236" y="62" width="200" height="58" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="336" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">🛁 BATHROOM</text>
      <text x="336" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">shower, sink, mirror, bath</text>

      <!-- Ground floor: Living room + Kitchen -->
      <rect x="36" y="122" width="196" height="62" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="134" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">🛋️ LIVING ROOM</text>
      <text x="134" y="163" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">sofa, armchair, rug, curtains</text>

      <rect x="236" y="122" width="200" height="62" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="336" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">🍳 KITCHEN</text>
      <text x="336" y="163" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">fridge, cooker, cupboard</text>
    `);
  }

  function comparatives() {
    return wrap(472, 184, 'Comparativos em inglês: adjetivos curtos -er e longos more', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">COMPARATIVES: ADJETIVOS CURTOS vs. LONGOS</text>

      <rect x="8" y="30" width="224" height="106" rx="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="120" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">CURTOS (1 sílaba): + ER</text>
      <rect x="20" y="60" width="200" height="32" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="120" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">tall → tallER  /  big → biggER</text>
      <text x="120" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">tidy → tidIER  (y → ier!)</text>
      <text x="120" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">Ex.: A lion is faster THAN a cat.</text>

      <rect x="240" y="30" width="224" height="106" rx="13" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="352" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">LONGOS (2+ sílabas): MORE</text>
      <rect x="252" y="60" width="200" height="32" rx="8" fill="#6d28d9"/>
      <text x="352" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">MORE comfortable THAN</text>
      <text x="352" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Nunca uses *more taller!</text>
      <text x="352" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Ex.: Maths is more exciting than...</text>

      <rect x="8" y="144" width="456" height="30" rx="9" fill="#fef3c7" stroke="#d97706"/>
      <text x="236" y="163" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">⭐ Irregulares:  good → BETTER  •  bad → WORSE  •  far → FURTHER</text>
    `);
  }

  /* ==================== UNIT 4 ==================== */

  function airportScene() {
    return wrap(472, 180, 'Vocabulário de viagens: aeroporto, comboio e autoestrada', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">TRAVEL & TRANSPORT VOCABULARY</text>

      <rect x="8" y="30" width="144" height="140" rx="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="80" y="58" text-anchor="middle" font-size="26">✈️</text>
      <text x="80" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">AIRPORT</text>
      <text x="80" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">pilot & passengers</text>
      <text x="80" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">boarding pass</text>
      <text x="80" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">flight (voo)</text>
      <text x="80" y="152" text-anchor="middle" font-size="9" font-weight="600" fill="#0369a1">luggage / suitcase</text>

      <rect x="164" y="30" width="144" height="140" rx="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="236" y="58" text-anchor="middle" font-size="26">🚆</text>
      <text x="236" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">TRAIN / METRO</text>
      <text x="236" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">station & platform</text>
      <text x="236" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">underground (metro)</text>
      <text x="236" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">tram (elétrico)</text>
      <text x="236" y="152" text-anchor="middle" font-size="9" font-weight="600" fill="#92400e">coach (autocarro)</text>

      <rect x="320" y="30" width="144" height="140" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="392" y="58" text-anchor="middle" font-size="26">🛣️</text>
      <text x="392" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">ON THE ROAD</text>
      <text x="392" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">motorway (autoestr.)</text>
      <text x="392" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">traffic & traffic lights</text>
      <text x="392" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">roundabout (rotunda)</text>
      <text x="392" y="152" text-anchor="middle" font-size="9" font-weight="600" fill="#15803d">guidebook & map</text>
    `);
  }

  function pastSimpleTimeline() {
    return wrap(472, 188, 'Past Simple: verbos regulares, irregulares e did em perguntas', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">PAST SIMPLE (AÇÕES TERMINADAS)</text>

      <rect x="8" y="28" width="224" height="94" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="120" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">REGULARES (+ED)</text>
      <text x="120" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">visit → visited  •  stop → stopped</text>
      <text x="120" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">study → studied (y → ied)</text>
      <text x="120" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">yesterday, last week, in 2023</text>

      <rect x="240" y="28" width="224" height="94" rx="13" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="352" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">IRREGULARES (mudam!)</text>
      <text x="352" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">go → went  •  see → saw</text>
      <text x="352" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">buy → bought  •  take → took</text>
      <text x="352" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">be → was / were (sem DID!)</text>

      <rect x="8" y="132" width="456" height="46" rx="11" fill="#6d28d9"/>
      <text x="236" y="151" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">DID / DIDN'T + verbo BASE:  Did you GO?  (nunca *Did you went!)</text>
      <text x="236" y="167" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ede9fe">She didn't travel by plane. (o DID já está no passado!)</text>
    `);
  }

  /* ==================== UNIT 5 ==================== */

  function countableBasket() {
    return wrap(472, 186, 'Substantivos contáveis vs incontáveis com a, an, some e any', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">COUNTABLE vs. UNCOUNTABLE</text>

      <rect x="8" y="28" width="224" height="106" rx="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="120" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">🍎 COUNTABLE (contam-se)</text>
      <text x="120" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">1, 2, 3...: an apple, two books</text>
      <rect x="20" y="80" width="200" height="42" rx="8" fill="#ffffff" stroke="#f59e0b"/>
      <text x="120" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">Singular: a / an</text>
      <text x="120" y="113" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">Plural: some (+) / any (-, ?)</text>

      <rect x="240" y="28" width="224" height="106" rx="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="352" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">💧 UNCOUNTABLE (não se contam)</text>
      <text x="352" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#075985">water, money, music, bread, news</text>
      <rect x="252" y="80" width="200" height="42" rx="8" fill="#0369a1"/>
      <text x="352" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Sem plural e SEM a/an!</text>
      <text x="352" y="113" text-anchor="middle" font-size="9.5" font-weight="600" fill="#bae6fd">Always singular: some water</text>

      <rect x="8" y="144" width="456" height="32" rx="9" fill="#dcfce7" stroke="#16a34a"/>
      <text x="236" y="164" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">MANY (contáveis: How many coins?)  •  MUCH (incontáveis: How much money?)</text>
    `);
  }

  function demonstratives() {
    return wrap(472, 178, 'Demonstrativos em inglês por distância e número: this, that, these, those', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">THIS / THAT / THESE / THOSE</text>

      <rect x="8" y="30" width="224" height="138" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="120" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">👇 HERE (Perto)</text>
      <rect x="20" y="62" width="200" height="44" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="120" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">THIS (1 coisa perto)</text>
      <text x="120" y="96" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">this jacket here</text>

      <rect x="20" y="114" width="200" height="44" rx="8" fill="#15803d"/>
      <text x="120" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">THESE (várias perto)</text>
      <text x="120" y="148" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dcfce7">these trainers here</text>

      <rect x="240" y="30" width="224" height="138" rx="13" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="352" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">👉 THERE (Longe)</text>
      <rect x="252" y="62" width="200" height="44" rx="8" fill="#ffffff" stroke="#a78bfa"/>
      <text x="352" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#6d28d9">THAT (1 coisa longe)</text>
      <text x="352" y="96" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">that scarf over there</text>

      <rect x="252" y="114" width="200" height="44" rx="8" fill="#6d28d9"/>
      <text x="352" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">THOSE (várias longe)</text>
      <text x="352" y="148" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ede9fe">those jeans over there</text>
    `);
  }

  /* ==================== UNIT 6 ==================== */

  function presentPerfect() {
    return wrap(472, 184, 'Present Perfect com have ou has, past participle, ever e never', `
      <rect x="8" y="10" width="456" height="164" rx="14" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="236" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">✨ PRESENT PERFECT: EXPERIÊNCIAS DE VIDA</text>

      <rect x="22" y="44" width="196" height="48" rx="10" fill="#6d28d9"/>
      <text x="120" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">HAVE / HAS</text>
      <text x="120" y="81" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ede9fe">I/you/we/they have • he/she/it has</text>

      <text x="238" y="73" text-anchor="middle" font-size="18" font-weight="800" fill="#6d28d9">+</text>

      <rect x="254" y="44" width="196" height="48" rx="10" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>
      <text x="352" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">PAST PARTICIPLE (3.ª col.)</text>
      <text x="352" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">played • seen • been • eaten</text>

      <rect x="22" y="104" width="206" height="56" rx="9" fill="#dcfce7" stroke="#16a34a"/>
      <text x="125" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">❓ EVER (alguma vez?)</text>
      <text x="125" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Have you EVER been to London?</text>

      <rect x="242" y="104" width="208" height="56" rx="9" fill="#fee2e2" stroke="#dc2626"/>
      <text x="346" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">🚫 NEVER (nunca — sem not!)</text>
      <text x="346" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">I have NEVER seen a whale.</text>
    `);
  }

  function quantifiersScale() {
    return wrap(472, 184, 'Escala de quantificadores: all, most, some, a few e no', `
      <rect x="8" y="10" width="456" height="164" rx="14" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <text x="236" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">📊 QUANTIFIERS (DE 100% A 0%)</text>

      <rect x="22" y="44" width="428" height="22" rx="6" fill="#0f766e"/>
      <text x="236" y="59" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">100%  ALL (todos)   —   All my friends love music.</text>

      <rect x="22" y="72" width="330" height="22" rx="6" fill="#14b8a6"/>
      <text x="187" y="87" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">~80%  MOST (a maioria)</text>

      <rect x="22" y="100" width="220" height="22" rx="6" fill="#fef3c7" stroke="#d97706"/>
      <text x="132" y="115" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">~50%  SOME (alguns)</text>

      <rect x="22" y="128" width="144" height="22" rx="6" fill="#ffe4e6" stroke="#e11d48"/>
      <text x="94" y="143" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">~15%  A FEW</text>

      <rect x="178" y="128" width="272" height="22" rx="6" fill="#b91c1c"/>
      <text x="314" y="143" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">0% NO / NONE (nenhum — verbo +)</text>

      <text x="236" y="167" text-anchor="middle" font-size="9" font-weight="700" fill="#115e59">Atenção: "No students came" (verbo afirmativo com NO!)</text>
    `);
  }

  /* ==================== UNIT 7 ==================== */

  function techDevices() {
    return wrap(480, 182, 'Tecnologia e verbos em inglês: download, upload, charge e connect', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">TECH VERBS & DEVICES</text>

      <rect x="8" y="28" width="110" height="142" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="63" y="58" text-anchor="middle" font-size="24">⬇️</text>
      <text x="63" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">download</text>
      <text x="63" y="100" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">transferir da</text>
      <text x="63" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">net p/ o PC</text>
      <rect x="14" y="130" width="98" height="24" rx="6" fill="#0369a1"/>
      <text x="63" y="146" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">descarregar</text>

      <rect x="126" y="28" width="110" height="142" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="181" y="58" text-anchor="middle" font-size="24">⬆️</text>
      <text x="181" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">upload</text>
      <text x="181" y="100" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">enviar fotos</text>
      <text x="181" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">para a net</text>
      <rect x="132" y="130" width="98" height="24" rx="6" fill="#15803d"/>
      <text x="181" y="146" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">carregar p/ web</text>

      <rect x="244" y="28" width="110" height="142" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="299" y="58" text-anchor="middle" font-size="24">🔋</text>
      <text x="299" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">charge</text>
      <text x="299" y="100" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">plug in +</text>
      <text x="299" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">battery</text>
      <rect x="250" y="130" width="98" height="24" rx="6" fill="#d97706"/>
      <text x="299" y="146" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">carregar bateria</text>

      <rect x="362" y="28" width="110" height="142" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="417" y="58" text-anchor="middle" font-size="24">🖱️</text>
      <text x="417" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">keyboard</text>
      <text x="417" y="100" text-anchor="middle" font-size="9" font-weight="600" fill="#4c1d95">screen &</text>
      <text x="417" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#4c1d95">printer</text>
      <rect x="368" y="130" width="98" height="24" rx="6" fill="#6d28d9"/>
      <text x="417" y="146" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">periféricos</text>
    `);
  }

  function activePassiveEn() {
    return wrap(472, 184, 'Voz ativa para voz passiva em inglês com is ou are mais particípio', `
      <rect x="8" y="10" width="456" height="164" rx="14" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="236" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">🔄 PRESENT SIMPLE PASSIVE</text>

      <!-- Active row -->
      <rect x="24" y="42" width="124" height="34" rx="8" fill="#ffffff" stroke="#a78bfa"/>
      <text x="86" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">People</text>
      <rect x="164" y="42" width="124" height="34" rx="8" fill="#ffffff" stroke="#a78bfa"/>
      <text x="226" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">make</text>
      <rect x="304" y="42" width="144" height="34" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="376" y="63" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">robots (objeto)</text>

      <!-- Curved swap arrow -->
      <path d="M376 78 C376 96, 86 84, 86 102" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
      <polygon points="86,106 81,97 91,97" fill="#7c3aed"/>

      <!-- Passive row -->
      <rect x="24" y="108" width="124" height="38" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="86" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Robots (sujeito)</text>
      <rect x="164" y="108" width="160" height="38" rx="8" fill="#6d28d9"/>
      <text x="244" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">ARE MADE (be + V3)</text>
      <rect x="336" y="108" width="112" height="38" rx="8" fill="#ffffff" stroke="#a78bfa"/>
      <text x="392" y="131" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">in factories.</text>

      <text x="236" y="164" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Singular → IS + particípio  •  Plural → ARE + particípio (quem fez = BY)</text>
    `);
  }

  /* ==================== UNIT 8 ==================== */

  function humanBodyEn() {
    return wrap(472, 204, 'Partes do corpo humano e sintomas de saúde em inglês', `
      <text x="236" y="17" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">PARTS OF THE BODY & HEALTH</text>

      <!-- Simple friendly body silhouette on left -->
      <circle cx="96" cy="52" r="17" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
      <rect x="74" y="72" width="44" height="58" rx="14" fill="#a78bfa" stroke="#6d28d9" stroke-width="2.5"/>
      <line x1="74" y1="80" x2="48" y2="112" stroke="#6d28d9" stroke-width="9" stroke-linecap="round"/>
      <line x1="118" y1="80" x2="144" y2="112" stroke="#6d28d9" stroke-width="9" stroke-linecap="round"/>
      <line x1="84" y1="130" x2="80" y2="176" stroke="#3b82f6" stroke-width="10" stroke-linecap="round"/>
      <line x1="108" y1="130" x2="112" y2="176" stroke="#3b82f6" stroke-width="10" stroke-linecap="round"/>

      <!-- Pointers to right cards -->
      <line x1="113" y1="48" x2="196" y2="48" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="146" y1="102" x2="196" y2="92" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="116" y1="112" x2="196" y2="132" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="114" y1="166" x2="196" y2="172" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>

      <rect x="200" y="32" width="262" height="32" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="331" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">head, ear, tooth → headache / toothache</text>

      <rect x="200" y="72" width="262" height="32" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
      <text x="331" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">neck, shoulder, arm, elbow, finger</text>

      <rect x="200" y="112" width="262" height="32" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
      <text x="331" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">stomach, back → stomach ache / backache</text>

      <rect x="200" y="152" width="262" height="38" rx="8" fill="#dcfce7" stroke="#16a34a"/>
      <text x="331" y="169" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">knee, ankle, toe  (foot → feet)</text>
      <text x="331" y="183" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">(-ache = dor!)  •  temperature = febre</text>
    `);
  }

  function shouldAdvice() {
    return wrap(472, 180, 'Dar conselhos de saúde em inglês com should e shouldn’t', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">GIVING ADVICE: SHOULD / SHOULDN'T</text>

      <rect x="8" y="30" width="224" height="106" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="120" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">💚 SHOULD (deverias fazer)</text>
      <rect x="20" y="64" width="200" height="58" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="120" y="83" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">You should drink water.</text>
      <text x="120" y="100" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">She should rest in bed.</text>
      <text x="120" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">(igual para he/she/they!)</text>

      <rect x="240" y="30" width="224" height="106" rx="13" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="352" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">🚫 SHOULDN'T (não deverias)</text>
      <rect x="252" y="64" width="200" height="58" rx="8" fill="#be123c"/>
      <text x="352" y="83" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">You shouldn't eat sweets.</text>
      <text x="352" y="100" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">He shouldn't stay up late.</text>
      <text x="352" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#ffe4e6">(sempre + verbo base, sem TO)</text>

      <rect x="8" y="144" width="456" height="28" rx="8" fill="#6d28d9"/>
      <text x="236" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Pergunta:  What SHOULD I do?  →  You shouldn't carry heavy bags.</text>
    `);
  }

  /* ==================== UNIT 9 ==================== */

  function natureMap() {
    return wrap(472, 188, 'Elementos da natureza em inglês: mountain, valley, river, waterfall, cliff e cave', `
      <rect x="8" y="10" width="456" height="168" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <!-- Sky sun -->
      <circle cx="52" cy="40" r="16" fill="#facc15"/>
      <!-- Mountains & Valley -->
      <polygon points="18,136 96,46 176,136" fill="#64748b"/>
      <polygon points="78,67 96,46 114,67 104,63 96,70 88,63" fill="#ffffff"/>
      <polygon points="130,136 218,60 306,136" fill="#475569"/>
      <!-- Waterfall + River -->
      <rect x="208" y="96" width="16" height="40" fill="#38bdf8"/>
      <path d="M188 136 Q240 156 324 142" fill="none" stroke="#0284c7" stroke-width="14" stroke-linecap="round"/>
      <!-- Cliff + Sea + Cave -->
      <rect x="336" y="76" width="114" height="60" rx="6" fill="#a8a29e"/>
      <ellipse cx="386" cy="122" rx="18" ry="14" fill="#1e293b"/>
      <rect x="316" y="136" width="136" height="28" rx="4" fill="#0369a1"/>

      <!-- Crisp Labels -->
      <rect x="44" y="22" width="102" height="20" rx="6" fill="#ffffff" stroke="#0284c7"/>
      <text x="95" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">mountain</text>

      <rect x="166" y="42" width="102" height="20" rx="6" fill="#ffffff" stroke="#0284c7"/>
      <text x="217" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">waterfall</text>

      <rect x="342" y="56" width="102" height="20" rx="6" fill="#ffffff" stroke="#0284c7"/>
      <text x="393" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">cliff & cave</text>

      <rect x="128" y="150" width="144" height="22" rx="6" fill="#0c4a6e"/>
      <text x="200" y="165" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">valley  &  river</text>

      <rect x="326" y="148" width="118" height="22" rx="6" fill="#15803d"/>
      <text x="385" y="163" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">ocean / coast</text>
    `);
  }

  function futureGoingWill() {
    return wrap(472, 184, 'Futuro em inglês: going to para planos e will para previsões', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">THE FUTURE: GOING TO vs. WILL</text>

      <rect x="8" y="30" width="224" height="106" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="120" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">📅 GOING TO (Planos)</text>
      <rect x="20" y="60" width="200" height="32" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="120" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">am / is / are + going to + verbo</text>
      <text x="120" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Já decidiste antes!</text>
      <text x="120" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">We're going to visit Porto.</text>

      <rect x="240" y="30" width="224" height="106" rx="13" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="352" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">🔮 WILL / WON'T (Previsões)</text>
      <rect x="252" y="60" width="200" height="32" rx="8" fill="#6d28d9"/>
      <text x="352" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">I think / maybe + will + verbo</text>
      <text x="352" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Decisão na hora / opinião</text>
      <text x="352" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">I think it will rain later.</text>

      <rect x="8" y="144" width="456" height="28" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="236" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Negativa:  will + not = WON'T   •   Nunca uses "going to" sem "be"!</text>
    `);
  }

  /* ==================== UNIT 10 ==================== */

  function jobsGrid() {
    return wrap(472, 184, 'Profissões e adjetivos de pessoa em inglês', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">DREAM JOBS & PERSONALITY</text>

      <rect x="8" y="30" width="107" height="106" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="61" y="62" text-anchor="middle" font-size="24">🩺</text>
      <text x="61" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">nurse / vet</text>
      <text x="61" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#881337">helpful &</text>
      <text x="61" y="116" text-anchor="middle" font-size="9" font-weight="600" fill="#881337">kind</text>

      <rect x="123" y="30" width="107" height="106" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="176" y="62" text-anchor="middle" font-size="24">💻</text>
      <text x="176" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">engineer</text>
      <text x="176" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">clever &</text>
      <text x="176" y="116" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">patient</text>

      <rect x="238" y="30" width="107" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="291" y="62" text-anchor="middle" font-size="24">👨‍🍳</text>
      <text x="291" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">chef</text>
      <text x="291" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">creative &</text>
      <text x="291" y="116" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">hard-working</text>

      <rect x="353" y="30" width="107" height="106" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="406" y="62" text-anchor="middle" font-size="24">🚒</text>
      <text x="406" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">firefighter</text>
      <text x="406" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">brave &</text>
      <text x="406" y="116" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">active</text>

      <rect x="8" y="144" width="456" height="28" rx="8" fill="#6d28d9"/>
      <text x="236" y="162" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Relativos:  WHO (pessoas)  •  WHICH (coisas)  •  WHERE (lugares)</text>
    `);
  }

  function firstConditional() {
    return wrap(472, 180, 'Primeira condicional em inglês: if mais presente e will na consequência', `
      <rect x="8" y="10" width="456" height="160" rx="14" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="236" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">⚡ FIRST CONDITIONAL (CONDIÇÃO REAL)</text>

      <rect x="20" y="44" width="206" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="123" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">IF + Present Simple</text>
      <text x="123" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">If you STUDY hard,</text>

      <path d="M230 73 H248" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="253,73 245,68 245,78" fill="#6d28d9"/>

      <rect x="256" y="44" width="196" height="58" rx="10" fill="#6d28d9"/>
      <text x="354" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">WILL / WON'T + base</text>
      <text x="354" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#ede9fe">you WILL pass the test!</text>

      <rect x="20" y="114" width="432" height="42" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="236" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">🚫 Regra de ouro: NUNCA uses WILL depois de IF!</text>
      <text x="236" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">✅ If it rains, I'll stay home.   ❌ Never: If it will rain...</text>
    `);
  }

  const FOR_LESSON = {
    'u1|present': 'presentSimple',
    'u1|feel': 'feelingsFaces',
    'u2|must': 'mustRules',
    'u2|sb-time': 'clockTime',
    'u3|things': 'houseRooms',
    'u3|adj': 'comparatives',
    'u4|travel': 'airportScene',
    'u4|past': 'pastSimpleTimeline',
    'u5|count': 'countableBasket',
    'u5|this': 'demonstratives',
    'u6|ever': 'presentPerfect',
    'u6|quant': 'quantifiersScale',
    'u7|tech': 'techDevices',
    'u7|passive': 'activePassiveEn',
    'u8|body': 'humanBodyEn',
    'u8|should': 'shouldAdvice',
    'u9|nature': 'natureMap',
    'u9|future': 'futureGoingWill',
    'u10|jobs': 'jobsGrid',
    'u10|if': 'firstConditional'
  };

  window.InglesIllus = {
    FOR_LESSON,
    presentSimple,
    feelingsFaces,
    mustRules,
    clockTime,
    houseRooms,
    comparatives,
    airportScene,
    pastSimpleTimeline,
    countableBasket,
    demonstratives,
    presentPerfect,
    quantifiersScale,
    techDevices,
    activePassiveEn,
    humanBodyEn,
    shouldAdvice,
    natureMap,
    futureGoingWill,
    jobsGrid,
    firstConditional
  };
})();
