/* Textbook-style adaptive SVG illustrations for Ciências Naturais (6.º Ano, pt-PT) */
(function () {
  'use strict';

  function wrap(w, h, label, body) {
    return `<div class="vis-box"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg></div>`;
  }

  /* ==================== UNIDADE A: ALIMENTOS ==================== */

  function nutrients7() {
    return wrap(460, 215, 'Os 7 nutrientes agrupados por função: energéticos, plásticos e reguladores', `
      <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">OS 7 NUTRIENTES POR FUNÇÃO</text>

      <!-- Col 1: Energéticos -->
      <rect x="8" y="30" width="142" height="176" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="16" y="38" width="126" height="24" rx="8" fill="#d97706"/>
      <text x="79" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">⚡ ENERGÉTICOS</text>
      <text x="79" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Dão energia e calor</text>
      <rect x="16" y="92" width="126" height="38" rx="9" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="25" y="114" font-size="14">🍞</text>
      <text x="90" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Glícidos</text>
      <text x="90" y="122" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">pão, arroz, fruta</text>
      <rect x="16" y="138" width="126" height="38" rx="9" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="25" y="160" font-size="14">🫒</text>
      <text x="90" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Lípidos</text>
      <text x="90" y="168" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">azeite, nozes</text>
      <text x="79" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Combustível do corpo</text>

      <!-- Col 2: Plásticos -->
      <rect x="159" y="30" width="142" height="176" rx="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <rect x="167" y="38" width="126" height="24" rx="8" fill="#be123c"/>
      <text x="230" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🧱 PLÁSTICOS</text>
      <text x="230" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#881337">Constroem tecidos</text>
      <rect x="167" y="92" width="126" height="38" rx="9" fill="#ffffff" stroke="#f43f5e" stroke-width="1.5"/>
      <text x="176" y="114" font-size="14">🐟</text>
      <text x="240" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Prótidos</text>
      <text x="240" y="122" text-anchor="middle" font-size="9" font-weight="600" fill="#881337">peixe, ovo, feijão</text>
      <rect x="167" y="138" width="126" height="38" rx="9" fill="#ffffff" stroke="#f43f5e" stroke-width="1.5"/>
      <text x="230" y="153" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">+ Lípidos</text>
      <text x="230" y="168" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">+ Minerais e Água</text>
      <text x="230" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Músculos, ossos, pele</text>

      <!-- Col 3: Reguladores -->
      <rect x="310" y="30" width="142" height="176" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="318" y="38" width="126" height="24" rx="8" fill="#15803d"/>
      <text x="381" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🛡️ REGULADORES</text>
      <text x="381" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Protegem e regulam</text>
      <rect x="318" y="92" width="126" height="38" rx="9" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="327" y="114" font-size="14">🍊</text>
      <text x="391" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Vitaminas</text>
      <text x="391" y="122" text-anchor="middle" font-size="9" font-weight="600" fill="#14532d">fruta e legumes</text>
      <rect x="318" y="138" width="126" height="38" rx="9" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="327" y="160" font-size="14">🥦</text>
      <text x="391" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Fibras</text>
      <text x="391" y="168" text-anchor="middle" font-size="9" font-weight="600" fill="#14532d">+ Minerais e Água</text>
      <text x="381" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Defesas e equilíbrio</text>
    `);
  }

  function fibersWater() {
    return wrap(420, 195, 'Papel das fibras no intestino e da água no corpo humano', `
      <!-- Left panel: Fibras -->
      <rect x="8" y="10" width="196" height="175" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
      <text x="106" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">🌾 FIBRAS</text>
      <!-- Intestine tube path -->
      <path d="M40 60 H164 Q176 60 176 74 Q176 88 164 88 H52 Q40 88 40 102 Q40 116 52 116 H172"
            fill="none" stroke="#f9a8d4" stroke-width="20" stroke-linecap="round"/>
      <path d="M40 60 H164 Q176 60 176 74 Q176 88 164 88 H52 Q40 88 40 102 Q40 116 52 116 H172"
            fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
      <!-- Arrows & fibers -->
      <circle cx="72" cy="60" r="4" fill="#15803d"/>
      <circle cx="118" cy="60" r="4" fill="#15803d"/>
      <circle cx="98" cy="88" r="4" fill="#15803d"/>
      <polygon points="178,116 168,110 168,122" fill="#065f46"/>
      <text x="106" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Não são absorvidas, mas</text>
      <text x="106" y="161" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">"varrem" e regulam o intestino</text>
      <text x="106" y="176" text-anchor="middle" font-size="9.5" font-weight="600" fill="#065f46">(fruta, hortícolas, cereais integrais)</text>

      <!-- Right panel: Água -->
      <rect x="216" y="10" width="196" height="175" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="314" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0c4a6e">💧 ÁGUA (~65%)</text>
      <!-- Simple human silhouette filled 65% -->
      <defs>
        <clipPath id="ciBodyClip">
          <circle cx="268" cy="58" r="13"/>
          <path d="M248 77 Q268 71 288 77 L292 122 H281 V162 H271 V126 H265 V162 H255 V122 H244 Z"/>
        </clipPath>
      </defs>
      <circle cx="268" cy="58" r="13" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>
      <path d="M248 77 Q268 71 288 77 L292 122 H281 V162 H271 V126 H265 V162 H255 V122 H244 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>
      <rect x="238" y="88" width="60" height="80" fill="#0284c7" opacity="0.82" clip-path="url(#ciBodyClip)"/>
      <text x="268" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">65%</text>
      <!-- Callouts -->
      <rect x="304" y="54" width="100" height="34" rx="8" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="354" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Transporta</text>
      <text x="354" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">nutrientes</text>
      <rect x="304" y="96" width="100" height="34" rx="8" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="354" y="111" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Regula a</text>
      <text x="354" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">temperatura</text>
      <rect x="304" y="138" width="100" height="32" rx="8" fill="#0369a1"/>
      <text x="354" y="158" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">1,5 a 2 L / dia</text>
    `);
  }

  function foodLabel() {
    return wrap(460, 222, 'Como ler um rótulo alimentar e o descodificador DGS', `
      <!-- Mock package card on left -->
      <rect x="8" y="12" width="224" height="198" rx="14" fill="#ffffff" stroke="#0f766e" stroke-width="2.5"/>
      <rect x="8" y="12" width="224" height="30" rx="12" fill="#0f766e"/>
      <text x="120" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">📦 BOLACHAS DE AVEIA</text>

      <!-- 1. Ingredients -->
      <rect x="18" y="50" width="204" height="36" rx="7" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="25" y="64" font-size="9.5" font-weight="800" fill="#0f172a">① Ingredientes (maior → menor):</text>
      <text x="25" y="78" font-size="9.5" font-weight="600" fill="#334155">Aveia (55%), óleo, açúcar, E500</text>

      <!-- 2. Nutrition table -->
      <rect x="18" y="92" width="204" height="44" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="25" y="106" font-size="9.5" font-weight="800" fill="#0f172a">② Por 100 g: 410 kcal</text>
      <circle cx="30" cy="122" r="6" fill="#22c55e"/>
      <text x="40" y="125" font-size="9.5" font-weight="700" fill="#166534">Açúcar: 4g</text>
      <circle cx="110" cy="122" r="6" fill="#eab308"/>
      <text x="120" y="125" font-size="9.5" font-weight="700" fill="#854d0e">Gord.: 10g</text>
      <circle cx="186" cy="122" r="6" fill="#ef4444"/>
      <text x="195" y="125" font-size="9.5" font-weight="700" fill="#991b1b">Sal</text>

      <!-- 3. Validity & conservation -->
      <rect x="18" y="142" width="204" height="24" rx="6" fill="#ecfeff" stroke="#67e8f9"/>
      <text x="25" y="158" font-size="9.5" font-weight="700" fill="#155e75">③ Validade: 12/2027 • Local fresco</text>

      <!-- 4. Additives -->
      <rect x="18" y="172" width="204" height="24" rx="6" fill="#fef3c7" stroke="#fcd34d"/>
      <text x="25" y="188" font-size="9.5" font-weight="700" fill="#92400e">④ Aditivos: E322, E500 (letra E)</text>

      <!-- Right callout panel: Descodificador DGS -->
      <rect x="244" y="12" width="208" height="198" rx="14" fill="#0f766e" fill-opacity="0.12" stroke="#0f766e" stroke-width="2"/>
      <text x="348" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">🚦 Descodificador DGS</text>
      <rect x="254" y="46" width="188" height="38" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <circle cx="271" cy="65" r="8" fill="#16a34a"/>
      <text x="285" y="61" font-size="10.5" font-weight="800" fill="#14532d">VERDE = Baixo</text>
      <text x="285" y="75" font-size="9.5" font-weight="600" fill="#166534">Preferir sempre!</text>

      <rect x="254" y="92" width="188" height="38" rx="9" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>
      <circle cx="271" cy="111" r="8" fill="#eab308"/>
      <text x="285" y="107" font-size="10.5" font-weight="800" fill="#713f12">AMARELO = Médio</text>
      <text x="285" y="121" font-size="9.5" font-weight="600" fill="#854d0e">Consumir com moderação</text>

      <rect x="254" y="138" width="188" height="38" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
      <circle cx="271" cy="157" r="8" fill="#dc2626"/>
      <text x="285" y="153" font-size="10.5" font-weight="800" fill="#7f1d1d">VERMELHO = Alto</text>
      <text x="285" y="167" font-size="9.5" font-weight="600" fill="#991b1b">Evitar no dia a dia</text>

      <text x="348" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">1.º ingrediente = maior quantidade</text>
    `);
  }

  function foodPreservation() {
    return wrap(420, 185, 'Métodos de conservação dos alimentos e novos alimentos', `
      <text x="210" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">CONSERVAÇÃO E CIÊNCIA DOS ALIMENTOS</text>

      <rect x="10" y="30" width="94" height="142" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="57" y="58" text-anchor="middle" font-size="24">🧂</text>
      <text x="57" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Salga e Fumo</text>
      <text x="57" y="98" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Retira a água</text>
      <text x="57" y="112" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">para travar</text>
      <text x="57" y="126" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">micróbios</text>
      <rect x="20" y="140" width="74" height="20" rx="6" fill="#d97706"/>
      <text x="57" y="154" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Ex: Bacalhau</text>

      <rect x="112" y="30" width="94" height="142" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="159" y="58" text-anchor="middle" font-size="24">🥛</text>
      <text x="159" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Calor / Vácuo</text>
      <text x="159" y="98" text-anchor="middle" font-size="9.5" font-weight="600" fill="#881337">Pasteurização</text>
      <text x="159" y="112" text-anchor="middle" font-size="9.5" font-weight="600" fill="#881337">e embalagens</text>
      <text x="159" y="126" text-anchor="middle" font-size="9.5" font-weight="600" fill="#881337">sem ar (Tetra Pak)</text>
      <rect x="122" y="140" width="74" height="20" rx="6" fill="#be123c"/>
      <text x="159" y="154" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Ex: Leite UHT</text>

      <rect x="214" y="30" width="94" height="142" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="261" y="58" text-anchor="middle" font-size="24">❄️</text>
      <text x="261" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">Frio Intenso</text>
      <text x="261" y="98" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">Refrigeração e</text>
      <text x="261" y="112" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">congelação</text>
      <text x="261" y="126" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">atrasam bactérias</text>
      <rect x="224" y="140" width="74" height="20" rx="6" fill="#0369a1"/>
      <text x="261" y="154" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">-18 °C</text>

      <rect x="316" y="30" width="94" height="142" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="363" y="58" text-anchor="middle" font-size="24">🔬</text>
      <text x="363" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Do Futuro</text>
      <text x="363" y="98" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4c1d95">Algas, insetos e</text>
      <text x="363" y="112" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4c1d95">carne cultivada</text>
      <text x="363" y="126" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4c1d95">em laboratório</text>
      <rect x="326" y="140" width="74" height="20" rx="6" fill="#6d28d9"/>
      <text x="363" y="154" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Sustentável</text>
    `);
  }

  /* ==================== UNIDADE B: SISTEMA DIGESTIVO ==================== */

  function teethEpiglottis() {
    return wrap(430, 198, 'Os 4 tipos de dentes e a função da epiglote ao engolir', `
      <!-- Left: 4 Tooth types -->
      <rect x="8" y="10" width="242" height="178" rx="14" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
      <text x="129" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">🦷 OS 4 TIPOS DE DENTES</text>

      <!-- Incisivo -->
      <path d="M26 52 H52 L49 78 Q39 84 29 78 Z" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
      <path d="M34 79 L39 95 L44 79" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="39" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Incisivo</text>
      <text x="39" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Cortar</text>

      <!-- Canino -->
      <path d="M84 64 L97 46 L110 64 L106 80 H88 Z" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
      <path d="M92 80 L97 98 L102 80" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="97" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Canino</text>
      <text x="97" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Rasgar</text>

      <!-- Pré-molar -->
      <path d="M138 56 Q146 48 155 55 Q164 48 172 56 L169 80 H141 Z" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
      <path d="M145 80 L149 95 L155 81 L161 95 L165 80" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="155" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Pré-molar</text>
      <text x="155" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Amassar</text>

      <!-- Molar -->
      <path d="M194 54 Q203 47 213 54 Q223 47 232 54 L230 80 H196 Z" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
      <path d="M199 80 L203 97 L213 82 L223 97 L227 80" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="213" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Molar</text>
      <text x="213" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Triturar</text>

      <rect x="20" y="142" width="218" height="34" rx="8" fill="#ccfbf1"/>
      <text x="129" y="157" text-anchor="middle" font-size="10" font-weight="700" fill="#115e59">Mastigação = ação mecânica</text>
      <text x="129" y="170" text-anchor="middle" font-size="9.5" font-weight="600" fill="#134e4a">Facilita o trabalho dos sucos digestivos</text>

      <!-- Right: Epiglottis -->
      <rect x="260" y="10" width="162" height="178" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="341" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">🚦 A EPIGLOTE</text>
      <!-- Two pipes branching -->
      <path d="M320 46 V82 L302 152" fill="none" stroke="#94a3b8" stroke-width="18" stroke-linecap="round"/>
      <path d="M342 82 L364 152" fill="none" stroke="#fca5a5" stroke-width="18" stroke-linecap="round"/>
      <!-- Epiglottis flap closing trachea -->
      <line x1="334" y1="84" x2="294" y2="96" stroke="#ea580c" stroke-width="6" stroke-linecap="round"/>
      <!-- Food bolus going right into esophagus -->
      <circle cx="352" cy="112" r="7" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <text x="292" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Traqueia</text>
      <text x="292" y="179" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">(FECHADA)</text>
      <text x="372" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">Esófago</text>
      <text x="372" y="179" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">(comida passa)</text>
      <rect x="270" y="42" width="142" height="22" rx="6" fill="#ffedd5"/>
      <text x="341" y="57" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">Fecha ao engolir!</text>
    `);
  }

  function digestionMechChem() {
    return wrap(430, 195, 'Ações mecânicas e químicas na boca, estômago e duodeno', `
      <text x="215" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">TRANSFORMAÇÃO AO LONGO DO TUBO</text>

      <!-- Stage 1: Boca -->
      <rect x="8" y="30" width="124" height="152" rx="14" fill="#dcfaf7" stroke="#0d9488" stroke-width="2"/>
      <text x="70" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">1. BOCA</text>
      <text x="70" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">⚙️ Dentes + língua</text>
      <text x="70" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">🧪 Saliva → amido</text>
      <rect x="18" y="106" width="104" height="32" rx="9" fill="#0d9488"/>
      <text x="70" y="121" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Bolo alimentar</text>
      <text x="70" y="133" text-anchor="middle" font-size="9" font-weight="600" fill="#ccfbf1">glícidos simples</text>
      <text x="70" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#115e59">Esófago empurra</text>
      <text x="70" y="174" text-anchor="middle" font-size="9" font-weight="600" fill="#134e4a">(peristaltismo)</text>

      <!-- Arrow 1->2 -->
      <path d="M134 106 H150" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <polygon points="154,106 146,101 146,111" fill="currentColor"/>

      <!-- Stage 2: Estômago -->
      <rect x="155" y="30" width="122" height="152" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="216" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">2. ESTÔMAGO</text>
      <text x="216" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">⚙️ Mistura muscular</text>
      <text x="216" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">🧪 Suco gástrico</text>
      <rect x="165" y="106" width="102" height="32" rx="9" fill="#d97706"/>
      <text x="216" y="121" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Quimo</text>
      <text x="216" y="133" text-anchor="middle" font-size="9" font-weight="600" fill="#fef3c7">digere prótidos</text>
      <text x="216" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Massa semilíquida</text>
      <text x="216" y="174" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">esbranquiçada</text>

      <!-- Arrow 2->3 -->
      <path d="M279 106 H295" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <polygon points="299,106 291,101 291,111" fill="currentColor"/>

      <!-- Stage 3: Duodeno -->
      <rect x="300" y="30" width="122" height="152" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="361" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">3. DUODENO</text>
      <text x="361" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">🧪 Bílis ("detergente")</text>
      <text x="361" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">🧪 Suco pancreático</text>
      <rect x="310" y="106" width="102" height="32" rx="9" fill="#15803d"/>
      <text x="361" y="121" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Quilo</text>
      <text x="361" y="133" text-anchor="middle" font-size="9" font-weight="600" fill="#dcfce7">nutrientes simples</text>
      <text x="361" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Pronto para a</text>
      <text x="361" y="174" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">absorção!</text>
    `);
  }

  function villiAbsorption() {
    return wrap(430, 195, 'Vilosidades intestinais na absorção e função do intestino grosso', `
      <!-- Left: Villi cross-section -->
      <rect x="8" y="10" width="246" height="175" rx="14" fill="#fef2f2" stroke="#f43f5e" stroke-width="2"/>
      <text x="131" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">INTESTINO DELGADO: VILOSIDADES</text>
      <!-- Finger-like villi -->
      <path d="M22 145 V80 Q40 48 58 80 V130 Q74 138 90 130 V80 Q108 48 126 80 V130 Q142 138 158 130 V80 Q176 48 194 80 V145 Z"
            fill="#fecdd3" stroke="#e11d48" stroke-width="2.5"/>
      <!-- Capillary loops inside villi -->
      <path d="M36 142 V84 Q40 66 44 84 V142" fill="none" stroke="#dc2626" stroke-width="3"/>
      <path d="M104 142 V84 Q108 66 112 84 V142" fill="none" stroke="#2563eb" stroke-width="3"/>
      <path d="M172 142 V84 Q176 66 180 84 V142" fill="none" stroke="#dc2626" stroke-width="3"/>
      <!-- Nutrient dots entering -->
      <circle cx="40" cy="50" r="4" fill="#16a34a"/>
      <circle cx="108" cy="50" r="4" fill="#eab308"/>
      <circle cx="176" cy="50" r="4" fill="#0ea5e9"/>
      <path d="M40 56 V70 M108 56 V70 M176 56 V70" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
      <text x="218" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Sangue</text>
      <text x="218" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">e Linfa</text>
      <text x="131" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">Mais área → maior absorção dos nutrientes!</text>

      <!-- Right: Intestino Grosso -->
      <rect x="264" y="10" width="158" height="175" rx="14" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <text x="343" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#115e59">INTESTINO GROSSO</text>
      <rect x="276" y="42" width="134" height="36" rx="8" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
      <text x="343" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">💧 Absorve água</text>
      <text x="343" y="71" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f766e">e sais minerais</text>
      <rect x="276" y="86" width="134" height="36" rx="8" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
      <text x="343" y="101" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">🦠 Bactérias boas</text>
      <text x="343" y="115" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f766e">produzem vitaminas</text>
      <rect x="276" y="130" width="134" height="40" rx="8" fill="#0f766e"/>
      <text x="343" y="147" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Formam-se as fezes</text>
      <text x="343" y="162" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ccfbf1">(~75% água + fibras)</text>
    `);
  }

  function cariesHealth() {
    return wrap(430, 190, 'Camadas do dente, evolução da cárie e prevenção', `
      <!-- Tooth cross-section -->
      <rect x="8" y="10" width="224" height="170" rx="14" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
      <text x="120" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">🦷 ANATOMIA DA CÁRIE</text>
      <!-- Enamel outer -->
      <path d="M44 58 Q74 42 104 58 L98 112 L86 156 L74 122 L62 156 L50 112 Z" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
      <!-- Dentin -->
      <path d="M52 64 Q74 52 96 64 L91 108 L83 144 L74 114 L65 144 L57 108 Z" fill="#fef08a"/>
      <!-- Pulp -->
      <path d="M65 76 Q74 70 83 76 L80 105 L78 130 L74 106 L70 130 L68 105 Z" fill="#f87171"/>
      <!-- Caries spot -->
      <path d="M84 52 Q96 62 86 78 Q78 72 78 62 Z" fill="#451a03"/>
      <!-- Labels -->
      <line x1="94" y1="54" x2="122" y2="54" stroke="#0f172a" stroke-width="1.5"/>
      <text x="126" y="58" font-size="10" font-weight="800" fill="#0f172a">1. Esmalte</text>
      <line x1="92" y1="78" x2="122" y2="78" stroke="#854d0e" stroke-width="1.5"/>
      <text x="126" y="82" font-size="10" font-weight="800" fill="#854d0e">2. Dentina (dor)</text>
      <line x1="80" y1="102" x2="122" y2="102" stroke="#b91c1c" stroke-width="1.5"/>
      <text x="126" y="106" font-size="10" font-weight="800" fill="#b91c1c">3. Polpa (nervos)</text>
      <rect x="20" y="144" width="200" height="26" rx="7" fill="#fee2e2"/>
      <text x="120" y="161" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Açúcar + bactérias → ácidos!</text>

      <!-- Prevention shields -->
      <rect x="242" y="10" width="180" height="170" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="332" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">🛡️ PREVENIR</text>
      <rect x="254" y="44" width="156" height="34" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="332" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">🪥 Escovar + fio + flúor</text>
      <rect x="254" y="86" width="156" height="34" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="332" y="107" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">🥗 Fibras, água e fruta</text>
      <rect x="254" y="128" width="156" height="38" rx="8" fill="#15803d"/>
      <text x="332" y="145" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">🍬 Menos doces e</text>
      <text x="332" y="159" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">ir ao dentista</text>
    `);
  }

  function animalDigestion() {
    return wrap(430, 195, 'Comparação do sistema digestivo de uma ave granívora e de um ruminante', `
      <!-- Left: Ave Granívora -->
      <rect x="8" y="10" width="202" height="175" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="109" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">🐦 AVE GRANÍVORA</text>
      <text x="109" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Sem dentes — come sementes</text>
      <rect x="22" y="56" width="174" height="26" rx="7" fill="#ffffff" stroke="#f59e0b"/>
      <text x="109" y="73" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">1. Bico → Papo (amolece)</text>
      <rect x="22" y="88" width="174" height="26" rx="7" fill="#ffffff" stroke="#f59e0b"/>
      <text x="109" y="105" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">2. Proventrículo (sucos)</text>
      <rect x="22" y="120" width="174" height="30" rx="7" fill="#d97706"/>
      <text x="109" y="139" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">3. Moela (tritura grãos!)</text>
      <text x="109" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">→ Intestino → Cloaca</text>

      <!-- Right: Ruminante -->
      <rect x="220" y="10" width="202" height="175" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="321" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">🐄 RUMINANTE (4 partes)</text>
      <text x="321" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Erva rica em fibras difíceis</text>
      <!-- 4 chambers grid -->
      <rect x="234" y="58" width="82" height="36" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="275" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">1. Pança</text>
      <text x="275" y="88" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">bactérias</text>

      <rect x="326" y="58" width="82" height="36" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="367" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">2. Barrete</text>
      <text x="367" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="#d97706">↺ volta à boca!</text>

      <rect x="234" y="114" width="82" height="36" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="275" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">3. Folhoso</text>
      <text x="275" y="144" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">absorve água</text>

      <rect x="326" y="114" width="82" height="36" rx="8" fill="#15803d"/>
      <text x="367" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">4. Coalheira</text>
      <text x="367" y="144" text-anchor="middle" font-size="9" font-weight="600" fill="#dcfce7">suco gástrico</text>

      <text x="321" y="106" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">⬆️ Ruminação: 2.ª mastigação na boca ⬇️</text>
      <text x="321" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">→ Intestino muito comprido</text>
    `);
  }

  /* ==================== UNIDADE C: SISTEMA RESPIRATÓRIO ==================== */

  function cellularResp() {
    return wrap(460, 182, 'Equação da respiração celular e comparação entre ar inspirado e expirado', `
      <!-- Cell box -->
      <rect x="8" y="10" width="444" height="92" rx="16" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
      <text x="230" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#155e75">⚡ RESPIRAÇÃO CELULAR (DENTRO DAS CÉLULAS)</text>
      <rect x="22" y="40" width="132" height="48" rx="10" fill="#ffffff" stroke="#06b6d4" stroke-width="1.5"/>
      <text x="88" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Nutrientes + O₂</text>
      <text x="88" y="77" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0e7490">glicose + oxigénio</text>

      <path d="M160 64 H188" stroke="#0891b2" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="194,64 184,58 184,70" fill="#0891b2"/>

      <circle cx="220" cy="64" r="22" fill="#0e7490"/>
      <text x="220" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Célula</text>
      <text x="220" y="73" text-anchor="middle" font-size="11" fill="#fef08a">⚡</text>

      <path d="M246 64 H274" stroke="#0891b2" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="280,64 270,58 270,70" fill="#0891b2"/>

      <rect x="284" y="40" width="154" height="48" rx="10" fill="#15803d"/>
      <text x="361" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">⚡ ENERGIA</text>
      <text x="361" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#dcfce7">+ CO₂ + Vapor de água</text>

      <!-- Air inspired vs expired strip -->
      <rect x="8" y="112" width="444" height="60" rx="12" fill="#0f766e" fill-opacity="0.12" stroke="#0f766e" stroke-width="1.5"/>
      <text x="230" y="131" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">Ar Inspirado vs. Ar Expirado</text>
      <rect x="18" y="140" width="136" height="23" rx="6" fill="#dbeafe"/>
      <text x="86" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">O₂: 21% → 14% (desce)</text>
      <rect x="160" y="140" width="144" height="23" rx="6" fill="#fee2e2"/>
      <text x="232" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">CO₂: 0,04% → 3% (sobe)</text>
      <rect x="310" y="140" width="132" height="23" rx="6" fill="#e2e8f0"/>
      <text x="376" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">N₂: 78% = 78% (igual)</text>
    `);
  }

  function respiratoryMap() {
    return wrap(465, 225, 'Vias respiratórias e pulmões com legenda do percurso do ar', `
      <text x="232" y="17" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">PERCURSO DO AR NAS VIAS RESPIRATÓRIAS</text>

      <!-- Left: Anatomical diagram -->
      <path d="M92 34 C76 34 68 44 68 52 C68 58 78 62 90 62 L100 62 V82" fill="none" stroke="#0284c7" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="94" y="76" width="12" height="44" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
      <line x1="94" y1="86" x2="106" y2="86" stroke="#0369a1" stroke-width="2"/>
      <line x1="94" y1="96" x2="106" y2="96" stroke="#0369a1" stroke-width="2"/>
      <line x1="94" y1="106" x2="106" y2="106" stroke="#0369a1" stroke-width="2"/>
      <path d="M90 116 C58 114 36 146 40 184 C42 196 68 198 92 192 Z" fill="#fda4af" stroke="#e11d48" stroke-width="2.5"/>
      <path d="M110 116 C142 114 164 146 160 184 C158 196 132 198 108 192 Z" fill="#fda4af" stroke="#e11d48" stroke-width="2.5"/>
      <path d="M100 118 L72 142 M100 118 L128 142 M72 142 L56 162 M72 142 L80 166 M128 142 L144 162 M128 142 L120 166"
            fill="none" stroke="#be123c" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="54" cy="166" r="4" fill="#ffffff" stroke="#be123c" stroke-width="1.5"/>
      <circle cx="80" cy="170" r="4" fill="#ffffff" stroke="#be123c" stroke-width="1.5"/>
      <circle cx="146" cy="166" r="4" fill="#ffffff" stroke="#be123c" stroke-width="1.5"/>
      <circle cx="120" cy="170" r="4" fill="#ffffff" stroke="#be123c" stroke-width="1.5"/>
      <path d="M32 206 Q100 190 168 206" fill="none" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>
      <text x="100" y="220" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">Diafragma</text>

      <!-- Pointer lines to clean numbered boxes on right -->
      <line x1="84" y1="38" x2="200" y2="38" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="106" y1="64" x2="200" y2="68" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="108" y1="96" x2="200" y2="98" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="132" y1="138" x2="200" y2="128" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="148" y1="166" x2="200" y2="162" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2"/>

      <rect x="202" y="26" width="254" height="25" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="212" y="43" font-size="10" font-weight="800" fill="#0c4a6e">1. Fossas nasais (filtram e aquecem)</text>

      <rect x="202" y="56" width="254" height="25" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="212" y="73" font-size="10" font-weight="800" fill="#0c4a6e">2. Faringe → Laringe (cordas vocais)</text>

      <rect x="202" y="86" width="254" height="25" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="212" y="103" font-size="10" font-weight="800" fill="#0c4a6e">3. Traqueia (anéis cartilagíneos)</text>

      <rect x="202" y="116" width="254" height="25" rx="7" fill="#ffe4e6" stroke="#e11d48"/>
      <text x="212" y="133" font-size="10" font-weight="800" fill="#881337">4. Brônquios → Bronquíolos</text>

      <rect x="202" y="146" width="254" height="32" rx="7" fill="#be123c"/>
      <text x="329" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">5. Alvéolos pulmonares</text>
      <text x="329" y="173" text-anchor="middle" font-size="9" font-weight="600" fill="#ffe4e6">milhões de sacos → trocas de gases!</text>

      <rect x="202" y="185" width="254" height="28" rx="7" fill="#fef3c7" stroke="#d97706"/>
      <text x="329" y="203" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">👃 Inspirar sempre pelo nariz!</text>
    `);
  }

  function hematose() {
    return wrap(430, 200, 'Hematose pulmonar nos alvéolos e hematose tecidular nas células', `
      <!-- Left: Hematose Pulmonar -->
      <rect x="8" y="10" width="202" height="180" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
      <text x="109" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">🫁 HEMATOSE PULMONAR</text>
      <!-- Alveolus circle -->
      <circle cx="109" cy="76" r="34" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <text x="109" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Alvéolo</text>
      <text x="109" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Ar fresco</text>
      <!-- Blood capillary below transitioning blue -> red -->
      <defs>
        <linearGradient id="ciHemP" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3b82f6"/>
          <stop offset="50%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>
        <linearGradient id="ciHemT" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="50%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <rect x="26" y="122" width="166" height="24" rx="12" fill="url(#ciHemP)"/>
      <text x="52" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Venoso</text>
      <text x="166" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Arterial</text>
      <!-- Gas arrows -->
      <path d="M84 120 V94" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
      <polygon points="84,88 79,96 89,96" fill="#2563eb"/>
      <text x="55" y="108" font-size="10" font-weight="800" fill="#1d4ed8">CO₂ ↑</text>

      <path d="M134 88 V114" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
      <polygon points="134,120 129,112 139,112" fill="#dc2626"/>
      <text x="142" y="108" font-size="10" font-weight="800" fill="#b91c1c">↓ O₂</text>
      <text x="109" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">O₂ entra no sangue</text>
      <text x="109" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">CO₂ sai para o alvéolo</text>

      <!-- Right: Hematose Tecidular -->
      <rect x="220" y="10" width="202" height="180" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <text x="321" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#881337">🧬 HEMATOSE TECIDULAR</text>
      <!-- Capillary above transitioning red -> blue -->
      <rect x="238" y="46" width="166" height="24" rx="12" fill="url(#ciHemT)"/>
      <text x="264" y="62" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Arterial</text>
      <text x="378" y="62" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Venoso</text>
      <!-- Tissue cells below -->
      <rect x="242" y="102" width="74" height="44" rx="14" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
      <circle cx="279" cy="120" r="7" fill="#be123c"/>
      <text x="279" y="139" text-anchor="middle" font-size="9.5" font-weight="800" fill="#881337">Célula</text>
      <rect x="326" y="102" width="74" height="44" rx="14" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
      <circle cx="363" cy="120" r="7" fill="#be123c"/>
      <text x="363" y="139" text-anchor="middle" font-size="9.5" font-weight="800" fill="#881337">Célula</text>
      <!-- Gas arrows -->
      <path d="M290 72 V96" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
      <polygon points="290,101 285,93 295,93" fill="#dc2626"/>
      <text x="255" y="90" font-size="10" font-weight="800" fill="#b91c1c">↓ O₂</text>

      <path d="M352 101 V77" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
      <polygon points="352,72 347,80 357,80" fill="#2563eb"/>
      <text x="360" y="90" font-size="10" font-weight="800" fill="#1d4ed8">CO₂ ↑</text>

      <text x="321" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">O₂ entra nas células</text>
      <text x="321" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">CO₂ volta ao sangue</text>
    `);
  }

  function lungHealth() {
    return wrap(430, 185, 'Efeitos do tabaco nos pulmões e regras de higiene respiratória', `
      <!-- Left: Tobacco danger -->
      <rect x="8" y="10" width="202" height="165" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <text x="109" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">🚭 PERIGOS DO TABACO</text>
      <rect x="20" y="42" width="178" height="32" rx="8" fill="#ffffff" stroke="#fca5a5"/>
      <text x="109" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#7f1d1d">~7000 substâncias químicas</text>
      <text x="109" y="69" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">Nicotina (vício) + alcatrão + CO</text>
      <rect x="20" y="82" width="178" height="36" rx="8" fill="#ffffff" stroke="#fca5a5"/>
      <text x="109" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#7f1d1d">DPOC e Cancro do pulmão</text>
      <text x="109" y="111" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">Destrói alvéolos e cílios</text>
      <rect x="20" y="126" width="178" height="36" rx="8" fill="#b91c1c"/>
      <text x="109" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Asma e Pneumonia:</text>
      <text x="109" y="155" text-anchor="middle" font-size="9.5" font-weight="600" fill="#fee2e2">muco bloqueia a passagem de ar</text>

      <!-- Right: 4 protection shields -->
      <rect x="220" y="10" width="202" height="165" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="321" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">🛡️ PROTEGER OS PULMÕES</text>
      <rect x="230" y="42" width="88" height="54" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="274" y="64" text-anchor="middle" font-size="18">🪟</text>
      <text x="274" y="82" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Arejar salas</text>

      <rect x="324" y="42" width="88" height="54" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="368" y="64" text-anchor="middle" font-size="18">🧼</text>
      <text x="368" y="82" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Lavar mãos</text>

      <rect x="230" y="104" width="88" height="58" rx="10" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
      <text x="274" y="126" text-anchor="middle" font-size="18">💪</text>
      <text x="274" y="143" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Espirrar p/</text>
      <text x="274" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">o braço</text>

      <rect x="324" y="104" width="88" height="58" rx="10" fill="#15803d"/>
      <text x="368" y="126" text-anchor="middle" font-size="18">🏃</text>
      <text x="368" y="143" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Ar limpo e</text>
      <text x="368" y="155" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">exercício</text>
    `);
  }

  function animalRespiration() {
    return wrap(430, 195, 'Os 4 tipos de respiração nos animais: pulmonar, branquial, traqueal e cutânea', `
      <text x="215" y="17" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">4 TIPOS DE RESPIRAÇÃO NOS ANIMAIS</text>

      <rect x="10" y="28" width="200" height="74" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="36" y="64" font-size="26">🐬</text>
      <text x="128" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">PULMONAR (pulmões)</text>
      <text x="128" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">Mamíferos (até o golfinho!),</text>
      <text x="128" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">aves, répteis e anfíbios</text>

      <rect x="220" y="28" width="200" height="74" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="244" y="64" font-size="26">🐟</text>
      <text x="336" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">BRANQUIAL (brânquias)</text>
      <text x="336" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">Peixes (sob o opérculo),</text>
      <text x="336" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">caranguejos e polvos</text>

      <rect x="10" y="110" width="200" height="74" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="36" y="146" font-size="26">🐝</text>
      <text x="128" y="131" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">TRAQUEAL (traqueias)</text>
      <text x="128" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Insetos: tubinhos levam</text>
      <text x="128" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">o ar direto às células</text>

      <rect x="220" y="110" width="200" height="74" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="244" y="146" font-size="26">🐸</text>
      <text x="336" y="131" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">CUTÂNEA (pele húmida)</text>
      <text x="336" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Rãs, salamandras e</text>
      <text x="336" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">minhocas (trocas na pele)</text>
    `);
  }

  /* ==================== UNIDADE D: SISTEMA CARDIOVASCULAR ==================== */

  function heartValvesVessels() {
    return wrap(430, 198, 'Válvulas cardíacas e comparação entre artéria, veia e capilar', `
      <!-- Left: Valve one-way gate -->
      <rect x="8" y="10" width="166" height="178" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <text x="91" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#881337">🚪 VÁLVULAS</text>
      <rect x="30" y="42" width="122" height="36" rx="10" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
      <text x="91" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#881337">Aurícula (recebe)</text>
      <!-- Valve flaps -->
      <path d="M56 80 L84 96 M126 80 L98 96" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>
      <path d="M91 78 V106" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="91,111 85,102 97,102" fill="#15803d"/>
      <rect x="30" y="112" width="122" height="40" rx="10" fill="#f87171" stroke="#b91c1c" stroke-width="2"/>
      <text x="91" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Ventrículo</text>
      <text x="91" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#fff1f2">bombeia com força</text>
      <text x="91" y="174" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9f1239">Sentido único: não recua!</text>

      <!-- Right: 3 Vessels comparison -->
      <rect x="184" y="10" width="238" height="178" rx="14" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
      <text x="303" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">🩸 3 TIPOS DE VASOS</text>

      <!-- Artery -->
      <circle cx="218" cy="64" r="18" fill="#dc2626"/>
      <circle cx="218" cy="64" r="8" fill="#fecaca"/>
      <text x="246" y="58" font-size="11" font-weight="800" fill="#991b1b">Artéria (sai do coração)</text>
      <text x="246" y="73" font-size="9.5" font-weight="600" fill="#334155">Parede espessa e elástica (alta pressão)</text>

      <!-- Vein -->
      <circle cx="218" cy="114" r="18" fill="#2563eb"/>
      <circle cx="218" cy="114" r="13" fill="#dbeafe"/>
      <path d="M210 110 L218 117 L226 110" fill="none" stroke="#1e40af" stroke-width="2"/>
      <text x="246" y="108" font-size="11" font-weight="800" fill="#1e40af">Veia (volta ao coração)</text>
      <text x="246" y="123" font-size="9.5" font-weight="600" fill="#334155">Parede fina + válvulas internas</text>

      <!-- Capillary -->
      <circle cx="218" cy="158" r="10" fill="#a855f7"/>
      <circle cx="218" cy="158" r="7" fill="#f3e8ff"/>
      <text x="246" y="153" font-size="11" font-weight="800" fill="#6b21a8">Capilar (microscópico)</text>
      <text x="246" y="168" font-size="9.5" font-weight="600" fill="#334155">1 camada de células: trocas c/ células</text>
    `);
  }

  function doubleCirculation() {
    return wrap(460, 236, 'Dupla circulação pulmonar e sistémica e as 3 fases do ciclo cardíaco', `
      <!-- Top: Lungs -->
      <rect x="148" y="8" width="164" height="34" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="230" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">🫁 PULMÕES (ganha O₂)</text>

      <!-- Center: Heart -->
      <rect x="165" y="66" width="65" height="58" rx="8" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="230" y="66" width="65" height="58" rx="8" fill="#f87171" stroke="#b91c1c" stroke-width="2"/>
      <text x="197" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">AD</text>
      <text x="197" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">VD</text>
      <text x="263" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7f1d1d">AE</text>
      <text x="263" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7f1d1d">VE</text>

      <!-- Bottom: Body -->
      <rect x="135" y="146" width="190" height="34" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="230" y="167" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7f1d1d">🧬 RESTO DO CORPO (deixa O₂)</text>

      <!-- Pulmonary loop: Left (VD -> Pulmões) & Right (Pulmões -> AE) kept completely outside text zones -->
      <path d="M165 108 H114 V25 H143" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="148,25 140,20 140,30" fill="#2563eb"/>
      <path d="M312 25 H346 V82 H299" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="295,82 303,77 303,87" fill="#dc2626"/>

      <text x="58" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#3b82f6">Pequena circ.</text>
      <text x="58" y="67" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">(Pulmonar)</text>
      <text x="404" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#ef4444">Volta c/ O₂</text>
      <text x="404" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">(V. Pulmonares)</text>

      <!-- Systemic loop: Right (VE -> Corpo) & Left (Corpo -> AD) -->
      <path d="M295 108 H346 V163 H329" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="325,163 333,158 333,168" fill="#dc2626"/>
      <path d="M135 163 H102 V82 H161" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="165,82 157,77 157,87" fill="#2563eb"/>

      <text x="404" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#ef4444">Grande circ.</text>
      <text x="404" y="145" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">(Aorta → Corpo)</text>
      <text x="52" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="#3b82f6">Veias Cavas</text>
      <text x="52" y="137" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">(venoso)</text>

      <!-- Cardiac cycle strip at bottom (two clean lines, zero clipping) -->
      <rect x="10" y="190" width="440" height="38" rx="10" fill="#0f766e" fill-opacity="0.14" stroke="#0f766e" stroke-width="1.5"/>
      <text x="230" y="205" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">⏱️ Ciclo cardíaco (~0,8 s):</text>
      <text x="230" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">1. Sístole auricular → 2. Sístole ventricular → 3. Relaxamento geral</text>
    `);
  }

  function cardioPrevention() {
    return wrap(430, 185, 'Aterosclerose na artéria e prevenção de doenças cardiovasculares', `
      <!-- Left: Artery healthy vs blocked -->
      <rect x="8" y="10" width="206" height="165" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <text x="111" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#881337">❤️‍🩹 ATEROSCLEROSE</text>

      <text x="111" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">Artéria saudável (fluxo livre)</text>
      <rect x="24" y="56" width="174" height="26" rx="13" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <rect x="26" y="62" width="170" height="14" rx="7" fill="#fca5a5"/>
      <path d="M40 69 H182" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="10 6"/>

      <text x="111" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">Placa de gordura (estreita!)</text>
      <rect x="24" y="110" width="174" height="28" rx="14" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <path d="M68 112 Q111 124 154 112 Z" fill="#fde047"/>
      <path d="M74 136 Q111 125 148 136 Z" fill="#fde047"/>
      <text x="111" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">Pode causar Enfarte ou AVC!</text>

      <!-- Right: Prevention -->
      <rect x="224" y="10" width="198" height="165" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="323" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">💚 PROTEGER O CORAÇÃO</text>
      <rect x="236" y="42" width="174" height="28" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="323" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">🥗 Menos sal, açúcar e fritos</text>
      <rect x="236" y="76" width="174" height="28" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="323" y="94" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">🏃 Exercício físico diário</text>
      <rect x="236" y="110" width="174" height="28" rx="8" fill="#ffffff" stroke="#22c55e"/>
      <text x="323" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">🚭 Zero tabaco e zero álcool</text>
      <rect x="236" y="143" width="174" height="24" rx="8" fill="#15803d"/>
      <text x="323" y="159" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">🩺 Medir a pressão arterial</text>
    `);
  }

  function emergency112() {
    return wrap(430, 185, 'Os 6 passos numa paragem cardiorrespiratória e chamada 112', `
      <text x="215" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">🚑 SEQUÊNCIA DE SOCORRO (112)</text>

      <!-- Row 1: steps 1, 2, 3 -->
      <rect x="10" y="30" width="130" height="64" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="28" cy="48" r="10" fill="#0284c7"/><text x="28" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">1</text>
      <text x="86" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">Segurança</text>
      <text x="75" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">Garantir que o local</text>
      <text x="75" y="84" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">não tem perigo</text>

      <rect x="150" y="30" width="130" height="64" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="168" cy="48" r="10" fill="#d97706"/><text x="168" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">2</text>
      <text x="226" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Consciência</text>
      <text x="215" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Tocar nos ombros:</text>
      <text x="215" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">"Sente-se bem?"</text>

      <rect x="290" y="30" width="130" height="64" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="308" cy="48" r="10" fill="#7c3aed"/><text x="308" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">3</text>
      <text x="366" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Pedir ajuda</text>
      <text x="355" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4c1d95">Chamar um adulto</text>
      <text x="355" y="84" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4c1d95">próximo</text>

      <!-- Row 2: steps 4, 5, 6 -->
      <rect x="10" y="106" width="130" height="68" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <circle cx="28" cy="124" r="10" fill="#16a34a"/><text x="28" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">4</text>
      <text x="86" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Abrir vias</text>
      <text x="75" y="148" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">Inclinar cabeça e</text>
      <text x="75" y="160" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">elevar o queixo</text>

      <rect x="150" y="106" width="130" height="68" rx="12" fill="#dcfaf7" stroke="#0d9488" stroke-width="2"/>
      <circle cx="168" cy="124" r="10" fill="#0d9488"/><text x="168" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">5</text>
      <text x="226" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#115e59">Ver, Ouvir</text>
      <text x="215" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#134e4a">e Sentir (10 s)</text>
      <text x="215" y="160" text-anchor="middle" font-size="9.5" font-weight="600" fill="#134e4a">Respira normalmente?</text>

      <rect x="290" y="106" width="130" height="68" rx="12" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <circle cx="308" cy="124" r="10" fill="#ffffff"/><text x="308" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">6</text>
      <text x="366" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">Ligar 112</text>
      <text x="355" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fee2e2">Dizer ONDE, O QUÊ</text>
      <text x="355" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fee2e2">e estado da vítima</text>
    `);
  }

  /* ==================== 4 READING STORY BANNERS ==================== */

  function storyMarket() {
    return wrap(430, 108, 'Ilustração: Banca de mercado com fruta, legumes e peixe fresco', `
      <rect x="6" y="6" width="418" height="96" rx="16" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <!-- Awning stripes -->
      <path d="M18 14 H412 V32 H18 Z" fill="#0d9488"/>
      <rect x="52" y="14" width="38" height="18" fill="#fef3c7"/>
      <rect x="128" y="14" width="38" height="18" fill="#fef3c7"/>
      <rect x="204" y="14" width="38" height="18" fill="#fef3c7"/>
      <rect x="280" y="14" width="38" height="18" fill="#fef3c7"/>
      <rect x="356" y="14" width="38" height="18" fill="#fef3c7"/>
      <!-- Baskets -->
      <text x="64" y="76" text-anchor="middle" font-size="30">🥦</text>
      <text x="142" y="76" text-anchor="middle" font-size="30">🍊</text>
      <text x="220" y="76" text-anchor="middle" font-size="30">🐟</text>
      <text x="298" y="76" text-anchor="middle" font-size="30">🥖</text>
      <text x="372" y="76" text-anchor="middle" font-size="28">🔍</text>
      <text x="215" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#115e59">No Mercado: vitaminas, proteínas, fibras e leitura de rótulos</text>
    `);
  }

  function storyApple() {
    return wrap(430, 108, 'Ilustração: A viagem de uma maçã pelo tubo digestivo', `
      <rect x="6" y="6" width="418" height="96" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <path d="M72 52 H360" stroke="#fdba74" stroke-width="4" stroke-dasharray="7 6"/>
      <circle cx="58" cy="52" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="58" y="60" text-anchor="middle" font-size="24">🍎</text>
      <rect x="122" y="32" width="76" height="38" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
      <text x="160" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">Boca</text>
      <text x="160" y="62" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">bolo alimentar</text>
      <rect x="216" y="32" width="76" height="38" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
      <text x="254" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Estômago</text>
      <text x="254" y="62" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">quimo</text>
      <rect x="310" y="32" width="94" height="38" rx="10" fill="#15803d"/>
      <text x="357" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Intestinos</text>
      <text x="357" y="62" text-anchor="middle" font-size="9" font-weight="600" fill="#dcfce7">absorção → sangue</text>
      <text x="215" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">A Viagem de uma Maçã: da dentada até às vilosidades</text>
    `);
  }

  function storyRun() {
    return wrap(430, 108, 'Ilustração: Corrida na escola, energia e respiração', `
      <rect x="6" y="6" width="418" height="96" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="58" y="66" text-anchor="middle" font-size="34">🏃</text>
      <path d="M92 44 H140 M96 58 H134" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
      <rect x="150" y="24" width="130" height="50" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
      <text x="215" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">👃 +O₂ → ⚡ Energia</text>
      <text x="215" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Diafragma acelera!</text>
      <rect x="294" y="24" width="116" height="50" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="352" y="48" text-anchor="middle" font-size="16">🐸  🐟</text>
      <text x="352" y="64" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">Cutânea vs. Branquial</text>
      <text x="215" y="93" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">No exercício físico, as células pedem mais oxigénio</text>
    `);
  }

  function storyBasket() {
    return wrap(430, 108, 'Ilustração: Basquetebol e sistema cardiovascular em ação', `
      <rect x="6" y="6" width="418" height="96" rx="16" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <text x="56" y="66" text-anchor="middle" font-size="34">🏀</text>
      <!-- ECG pulse line -->
      <path d="M98 54 H134 L144 30 L156 76 L168 42 L176 54 H228"
            fill="none" stroke="#e11d48" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="238" y="24" width="172" height="50" rx="12" fill="#ffffff" stroke="#e11d48" stroke-width="1.5"/>
      <text x="324" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">VE → Aorta → Músculos</text>
      <text x="324" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Venoso → Veias Cavas → Pulmões</text>
      <text x="215" y="93" text-anchor="middle" font-size="10" font-weight="800" fill="#881337">O coração bate mais depressa para levar O₂ aos músculos</text>
    `);
  }

  window.CienciasIllus = {
    nutrients7,
    fibersWater,
    foodLabel,
    foodPreservation,
    teethEpiglottis,
    digestionMechChem,
    villiAbsorption,
    cariesHealth,
    animalDigestion,
    cellularResp,
    respiratoryMap,
    hematose,
    lungHealth,
    animalRespiration,
    heartValvesVessels,
    doubleCirculation,
    cardioPrevention,
    emergency112,
    storyMarket,
    storyApple,
    storyRun,
    storyBasket
  };
})();
