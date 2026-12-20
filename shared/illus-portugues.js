/* Textbook-style adaptive SVG illustrations for Português (6.º Ano, pt-PT) */
(function () {
  'use strict';

  function wrap(w, h, label, body) {
    return `<div class="vis-box"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg></div>`;
  }

  /* ==================== UNIDADE 1: TEXTOS DIVERSOS E BASES ==================== */

  function textosIntencao() {
    return wrap(480, 194, 'Intenção comunicativa do anúncio, texto expositivo, roteiro e entrevista', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">CADA TEXTO TEM A SUA INTENÇÃO</text>

      <rect x="8" y="30" width="110" height="152" rx="12" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="63" y="58" text-anchor="middle" font-size="24">📢</text>
      <text x="63" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9d174d">Anúncio</text>
      <text x="63" y="100" text-anchor="middle" font-size="8.8" font-weight="600" fill="#831843">imagem +</text>
      <text x="63" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#831843">slogan curto</text>
      <rect x="16" y="138" width="94" height="28" rx="7" fill="#be185d"/>
      <text x="63" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Persuadir</text>

      <rect x="126" y="30" width="110" height="152" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="181" y="58" text-anchor="middle" font-size="24">📘</text>
      <text x="181" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">Expositivo</text>
      <text x="181" y="100" text-anchor="middle" font-size="8.8" font-weight="600" fill="#075985">factos claros</text>
      <text x="181" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#075985">e objetivos</text>
      <rect x="134" y="138" width="94" height="28" rx="7" fill="#0369a1"/>
      <text x="181" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Informar</text>

      <rect x="244" y="30" width="110" height="152" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="299" y="58" text-anchor="middle" font-size="24">🗺️</text>
      <text x="299" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">Roteiro</text>
      <text x="299" y="100" text-anchor="middle" font-size="8.8" font-weight="600" fill="#166534">percursos e</text>
      <text x="299" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#166534">paragens</text>
      <rect x="252" y="138" width="94" height="28" rx="7" fill="#15803d"/>
      <text x="299" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Orientar</text>

      <rect x="362" y="30" width="110" height="152" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="417" y="58" text-anchor="middle" font-size="24">🎤</text>
      <text x="417" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Entrevista</text>
      <text x="417" y="100" text-anchor="middle" font-size="8.8" font-weight="600" fill="#78350f">perguntas e</text>
      <text x="417" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#78350f">respostas</text>
      <rect x="370" y="138" width="94" height="28" rx="7" fill="#b45309"/>
      <text x="417" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Dialogar</text>
    `);
  }

  function silabasAcentuacao() {
    return wrap(480, 206, 'Escada da sílaba tónica: aguda, grave e esdrúxula, e número de sílabas', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">ESCADA DA SÍLABA TÓNICA</text>

      <!-- 3-step staircase -->
      <!-- Esdrúxula (tallest left) -->
      <rect x="12" y="34" width="146" height="106" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="85" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">ESDRÚXULA</text>
      <text x="85" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">Antepenúltima</text>
      <rect x="22" y="80" width="40" height="26" rx="6" fill="#7c3aed"/>
      <text x="42" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">PÁ</text>
      <rect x="65" y="80" width="40" height="26" rx="6" fill="#ffffff" stroke="#a78bfa"/>
      <text x="85" y="97" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">gi</text>
      <rect x="108" y="80" width="40" height="26" rx="6" fill="#ffffff" stroke="#a78bfa"/>
      <text x="128" y="97" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">na</text>
      <text x="85" y="127" text-anchor="middle" font-size="8.8" font-weight="800" fill="#6d28d9">Leva sempre acento!</text>

      <!-- Grave (middle) -->
      <rect x="167" y="50" width="146" height="90" rx="12" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="240" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">GRAVE</text>
      <text x="240" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#be185d">Penúltima sílaba</text>
      <rect x="190" y="96" width="48" height="26" rx="6" fill="#db2777"/>
      <text x="214" y="113" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">LI</text>
      <rect x="242" y="96" width="48" height="26" rx="6" fill="#ffffff" stroke="#f472b6"/>
      <text x="266" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">vro</text>

      <!-- Aguda (right) -->
      <rect x="322" y="66" width="146" height="74" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="395" y="86" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">AGUDA</text>
      <text x="395" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Última sílaba</text>
      <rect x="345" y="109" width="48" height="24" rx="6" fill="#ffffff" stroke="#f59e0b"/>
      <text x="369" y="125" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">ca</text>
      <rect x="397" y="109" width="48" height="24" rx="6" fill="#d97706"/>
      <text x="421" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">FÉ</text>

      <!-- Syllable count strip -->
      <rect x="12" y="150" width="456" height="44" rx="10" fill="#0f172a" fill-opacity="0.08" stroke="#db2777" stroke-width="1.5"/>
      <text x="240" y="168" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">Número de sílabas:</text>
      <text x="240" y="185" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">1: monossílabo (sol)  •  2: dissílabo (ca-sa)  •  3: trissílabo  •  4+: polissílabo</text>
    `);
  }

  function tiposFrase() {
    return wrap(480, 198, 'Os 4 tipos de frase e a polaridade afirmativa ou negativa', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">4 TIPOS DE FRASE</text>

      <rect x="8" y="30" width="228" height="58" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="34" cy="59" r="16" fill="#0369a1"/><text x="34" y="64" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">.</text>
      <text x="142" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">DECLARATIVA</text>
      <text x="142" y="71" text-anchor="middle" font-size="9.2" font-weight="600" fill="#075985">Informa: "Li o livro."</text>

      <rect x="244" y="30" width="228" height="58" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="270" cy="59" r="16" fill="#6d28d9"/><text x="270" y="64" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">?</text>
      <text x="378" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">INTERROGATIVA</text>
      <text x="378" y="71" text-anchor="middle" font-size="9.2" font-weight="600" fill="#4c1d95">Pergunta: "Leste o livro?"</text>

      <rect x="8" y="96" width="228" height="58" rx="12" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <circle cx="34" cy="125" r="16" fill="#be185d"/><text x="34" y="130" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">!</text>
      <text x="142" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">EXCLAMATIVA</text>
      <text x="142" y="137" text-anchor="middle" font-size="9.2" font-weight="600" fill="#831843">Emoção: "Que livro incrível!"</text>

      <rect x="244" y="96" width="228" height="58" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="270" cy="125" r="16" fill="#b45309"/><text x="270" y="130" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">»</text>
      <text x="378" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">IMPERATIVA</text>
      <text x="378" y="137" text-anchor="middle" font-size="9.2" font-weight="600" fill="#78350f">Ordem/conselho: "Lê o texto!"</text>

      <!-- Polarity strip -->
      <rect x="8" y="162" width="464" height="28" rx="8" fill="#15803d"/>
      <text x="240" y="180" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Polaridade:  Afirmativa (sim)  ↔  Negativa (com "não", "nunca", "ninguém")</text>
    `);
  }

  function nomesDetPron() {
    return wrap(480, 198, 'Diferença entre nome, determinante que acompanha e pronome que substitui', `
      <!-- Top: Nomes -->
      <rect x="8" y="10" width="464" height="52" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="240" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">🏷️ NOMES: dão nome a seres, lugares ou ideias</text>
      <text x="240" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Próprio: Lisboa  •  Comum: cidade  •  Coletivo: arquipélago (várias ilhas)</text>

      <!-- Split: Determinante vs Pronome -->
      <rect x="8" y="72" width="228" height="114" rx="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="18" y="82" width="208" height="24" rx="7" fill="#0369a1"/>
      <text x="122" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">DETERMINANTE</text>
      <text x="122" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">ACOMPANHA o nome!</text>
      <text x="122" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">"Aquele livro é giro."</text>
      <text x="122" y="159" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">(det. + nome logo a seguir)</text>
      <text x="122" y="175" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">o, este, meu, algum</text>

      <rect x="244" y="72" width="228" height="114" rx="13" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <rect x="254" y="82" width="208" height="24" rx="7" fill="#be185d"/>
      <text x="358" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">PRONOME</text>
      <text x="358" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#9d174d">SUBSTITUI o nome!</text>
      <text x="358" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">"Ele é giro." / "Ninguém faltou."</text>
      <text x="358" y="159" text-anchor="middle" font-size="9" font-weight="600" fill="#831843">(sozinho no lugar do nome)</text>
      <text x="358" y="175" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be185d">ele, isto, alguém, o/a/lhe</text>
    `);
  }

  function advPrep() {
    return wrap(480, 188, 'Palavras invariáveis: advérbios e preposições em português', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">PALAVRAS INVARIÁVEIS (NÃO MUDAM)</text>

      <!-- Advérbios -->
      <rect x="8" y="30" width="228" height="148" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="18" y="40" width="208" height="24" rx="7" fill="#15803d"/>
      <text x="122" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">ADVÉRBIOS</text>
      <text x="122" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">• Tempo: ontem, hoje, logo</text>
      <text x="122" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">• Lugar: aqui, ali, perto</text>
      <text x="122" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">• Modo: depressa, calmamente</text>
      <text x="122" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">• Quantidade: muito, pouco</text>
      <text x="122" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">• Negação / Afirm.: não, sim</text>

      <!-- Preposições -->
      <rect x="244" y="30" width="228" height="148" rx="13" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <rect x="254" y="40" width="208" height="24" rx="7" fill="#be185d"/>
      <text x="358" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">PREPOSIÇÕES (ligam!)</text>
      <rect x="258" y="74" width="200" height="58" rx="9" fill="#ffffff" stroke="#f472b6"/>
      <text x="358" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">a, ante, após, com, contra</text>
      <text x="358" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">de, em, entre, para, por</text>
      <text x="358" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">sem, sob, sobre</text>
      <text x="358" y="152" text-anchor="middle" font-size="9.2" font-weight="700" fill="#831843">Contrações: de + a = da</text>
      <text x="358" y="167" text-anchor="middle" font-size="9.2" font-weight="700" fill="#831843">em + o = no  •  a + o = ao</text>
    `);
  }

  /* ==================== UNIDADE 2: NARRATIVA E SINTAXE ==================== */

  function narrativaArco() {
    return wrap(480, 196, 'Arco da narrativa: situação inicial, conflito, desenvolvimento e desenlace', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">O ARCO DA NARRATIVA</text>

      <!-- Narrative arc curve -->
      <path d="M36 112 Q128 110 210 56 Q270 18 334 62 Q400 110 446 112"
            fill="none" stroke="#db2777" stroke-width="4" stroke-linecap="round"/>

      <!-- 4 nodes -->
      <circle cx="52" cy="111" r="8" fill="#0284c7"/><circle cx="174" cy="77" r="8" fill="#d97706"/>
      <circle cx="272" cy="37" r="9" fill="#dc2626"/><circle cx="428" cy="111" r="8" fill="#16a34a"/>

      <rect x="8" y="124" width="110" height="32" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="63" y="138" text-anchor="middle" font-size="9" font-weight="800" fill="#0c4a6e">1. Situação</text>
      <text x="63" y="150" text-anchor="middle" font-size="9" font-weight="800" fill="#0c4a6e">inicial</text>

      <rect x="126" y="88" width="110" height="32" rx="7" fill="#fef3c7" stroke="#d97706"/>
      <text x="181" y="102" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">2. Conflito /</text>
      <text x="181" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">Peripécias</text>

      <rect x="218" y="50" width="108" height="24" rx="7" fill="#be185d"/>
      <text x="272" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">3. Clímax!</text>

      <rect x="362" y="124" width="110" height="32" rx="7" fill="#dcfce7" stroke="#16a34a"/>
      <text x="417" y="138" text-anchor="middle" font-size="9" font-weight="800" fill="#14532d">4. Desenlace</text>
      <text x="417" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">(conclusão)</text>

      <!-- Bottom elements strip -->
      <rect x="8" y="164" width="464" height="24" rx="7" fill="#6d28d9"/>
      <text x="240" y="180" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">Narrador • Personagens • Tempo • Espaço • Interjeições (Ufa!) • Onomatopeias (Bum!)</text>
    `);
  }

  function contoAventura() {
    return wrap(480, 186, 'Comparação entre conto tradicional maravilhoso e narrativa de aventura', `
      <rect x="8" y="10" width="228" height="166" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="122" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🧞 CONTO MARAVILHOSO</text>
      <rect x="18" y="44" width="208" height="36" rx="8" fill="#ffffff" stroke="#f59e0b"/>
      <text x="122" y="60" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">Elementos mágicos</text>
      <text x="122" y="73" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">génios, cavernas secretas</text>
      <rect x="18" y="88" width="208" height="36" rx="8" fill="#ffffff" stroke="#f59e0b"/>
      <text x="122" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">Suspense e tradição oral</text>
      <text x="122" y="117" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">Ex.: Ali Babá</text>
      <rect x="18" y="132" width="208" height="32" rx="8" fill="#d97706"/>
      <text x="122" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Transmite uma lição ou valor</text>

      <rect x="244" y="10" width="228" height="166" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="358" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">⛵ AVENTURA E RETRATO</text>
      <rect x="254" y="44" width="208" height="36" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="358" y="60" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Viagens e obstáculos</text>
      <text x="358" y="73" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">astúcia vence a força (Ulisses)</text>
      <rect x="254" y="88" width="208" height="36" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="358" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Retrato físico vs. psicológico</text>
      <text x="358" y="117" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">aspeto exterior vs. caráter</text>
      <rect x="254" y="132" width="208" height="32" rx="8" fill="#0369a1"/>
      <text x="358" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Humor e dia a dia (Pedro Alecrim)</text>
    `);
  }

  function verbosModos() {
    return wrap(480, 194, 'Modos verbais: indicativo, conjuntivo, imperativo e condicional', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">MODOS VERBAIS E REGULARIDADE</text>

      <rect x="8" y="30" width="110" height="106" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="63" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">INDICATIVO</text>
      <text x="63" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Facto real</text>
      <text x="63" y="96" text-anchor="middle" font-size="9" font-weight="600" fill="#0f172a">Eu li o livro.</text>
      <text x="63" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">certeza</text>

      <rect x="126" y="30" width="110" height="106" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="181" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">CONJUNTIVO</text>
      <text x="181" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">Dúvida/desejo</text>
      <text x="181" y="96" text-anchor="middle" font-size="9" font-weight="600" fill="#0f172a">Talvez leia...</text>
      <text x="181" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">se estudasses</text>

      <rect x="244" y="30" width="110" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="299" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">IMPERATIVO</text>
      <text x="299" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Ordem/pedido</text>
      <text x="299" y="96" text-anchor="middle" font-size="9" font-weight="600" fill="#0f172a">Lê este texto!</text>
      <text x="299" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">Abre-te!</text>

      <rect x="362" y="30" width="110" height="106" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="417" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">CONDICIONAL</text>
      <text x="417" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">Hipótese</text>
      <text x="417" y="96" text-anchor="middle" font-size="9" font-weight="600" fill="#0f172a">Eu leria mais!</text>
      <text x="417" y="114" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">termina em -ia</text>

      <rect x="8" y="146" width="464" height="38" rx="10" fill="#be185d"/>
      <text x="240" y="162" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Regular: mantém o radical (cantar: canto, cantava)</text>
      <text x="240" y="177" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fce7f3">Irregular: muda o radical (fazer: faço, fiz  •  ser: sou, fui)</text>
    `);
  }

  function subclassesVerbo() {
    return wrap(480, 184, 'Subclasses do verbo: principal, copulativo e auxiliar', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">AS 3 SUBCLASSES DO VERBO</text>

      <rect x="8" y="30" width="150" height="142" rx="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="16" y="40" width="134" height="24" rx="7" fill="#0369a1"/>
      <text x="83" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">PRINCIPAL</text>
      <text x="83" y="81" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">Transitivo:</text>
      <text x="83" y="96" text-anchor="middle" font-size="8.8" font-weight="600" fill="#075985">pede complemento</text>
      <text x="83" y="109" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">(leu um livro)</text>
      <text x="83" y="131" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0c4a6e">Intransitivo:</text>
      <text x="83" y="146" text-anchor="middle" font-size="8.8" font-weight="600" fill="#075985">sozinho (dormiu)</text>

      <rect x="165" y="30" width="150" height="142" rx="13" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <rect x="173" y="40" width="134" height="24" rx="7" fill="#be185d"/>
      <text x="240" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">COPULATIVO</text>
      <text x="240" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#9d174d">Liga sujeito ao estado:</text>
      <text x="240" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">ser, estar, ficar,</text>
      <text x="240" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">parecer, continuar</text>
      <text x="240" y="148" text-anchor="middle" font-size="8.8" font-weight="700" fill="#831843">Ex.: A sala ficou quieta.</text>

      <rect x="322" y="30" width="150" height="142" rx="13" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="330" y="40" width="134" height="24" rx="7" fill="#15803d"/>
      <text x="397" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">AUXILIAR</text>
      <text x="397" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">Ajuda outro verbo:</text>
      <text x="397" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">ter / haver / ser</text>
      <text x="397" y="122" text-anchor="middle" font-size="8.8" font-weight="600" fill="#166534">+ particípio passado</text>
      <text x="397" y="148" text-anchor="middle" font-size="8.8" font-weight="700" fill="#14532d">Tenho lido • Foi escrito</text>
    `);
  }

  function funcoesSintaticas() {
    return wrap(480, 200, 'Mapa de funções sintáticas: CD, CI, CO, predicativo do sujeito e modificador', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">FUNÇÕES SINTÁTICAS DENTRO DA FRASE</text>

      <rect x="8" y="30" width="228" height="44" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="122" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#9d174d">COMPLEMENTO DIRETO (CD)</text>
      <text x="122" y="64" text-anchor="middle" font-size="9" font-weight="600" fill="#831843">o quê? / quem? → leu o conto (o/a)</text>

      <rect x="244" y="30" width="228" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="358" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">COMPLEMENTO INDIRETO (CI)</text>
      <text x="358" y="64" text-anchor="middle" font-size="9" font-weight="600" fill="#075985">a quem? → deu ao colega (lhe)</text>

      <rect x="8" y="84" width="228" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="122" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">COMPLEMENTO OBLÍQUO (CO)</text>
      <text x="122" y="118" text-anchor="middle" font-size="9" font-weight="600" fill="#78350f">obrigatório: fui ao teatro / mora ali</text>

      <rect x="244" y="84" width="228" height="44" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="358" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">PREDICATIVO DO SUJEITO</text>
      <text x="358" y="118" text-anchor="middle" font-size="9" font-weight="600" fill="#4c1d95">após copulativo: é fascinante</text>

      <rect x="8" y="138" width="228" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="122" y="157" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">MODIFICADOR (opcional!)</text>
      <text x="122" y="173" text-anchor="middle" font-size="9" font-weight="600" fill="#166534">tempo / lugar: ontem, no jardim</text>

      <rect x="244" y="138" width="228" height="48" rx="10" fill="#be185d"/>
      <text x="358" y="157" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">VOCATIVO (chamar alguém)</text>
      <text x="358" y="173" text-anchor="middle" font-size="9" font-weight="600" fill="#fce7f3">entre vírgulas: "Amigos, entrem!"</text>
    `);
  }

  /* ==================== UNIDADE 3: TEATRO, DISCURSO E RECURSOS ==================== */

  function teatroPalco() {
    return wrap(480, 198, 'Anatomia de um texto dramático: elenco, texto principal e didascálias', `
      <rect x="8" y="10" width="464" height="178" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <rect x="18" y="20" width="444" height="24" rx="7" fill="#be123c"/>
      <text x="240" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🎭 ANATOMIA DE UMA PEÇA DE TEATRO (SEM NARRADOR!)</text>

      <!-- Mock script box -->
      <rect x="18" y="52" width="272" height="124" rx="10" fill="#ffffff" stroke="#fb7185" stroke-width="1.5"/>
      <text x="30" y="72" font-size="9.5" font-weight="800" fill="#4c1d95">ELENCO: Capitão, Grumete</text>
      <line x1="28" y1="80" x2="278" y2="80" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="30" y="98" font-size="9.2" font-weight="700" fill="#b45309">(Convés escuro, luz azul.)</text>
      <text x="30" y="120" font-size="9.5" font-weight="800" fill="#0f172a">CAPITÃO</text>
      <text x="80" y="120" font-size="9" font-weight="700" fill="#b45309">(sorrindo):</text>
      <text x="30" y="138" font-size="9.5" font-weight="700" fill="#be123c">— Vejo terra à vista!</text>
      <text x="30" y="160" font-size="9.2" font-weight="600" fill="#334155">GRUMETE: — Vamos içar as velas!</text>

      <!-- Callout legend on right -->
      <rect x="302" y="54" width="160" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
      <text x="382" y="69" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">① Paratextos / Elenco</text>
      <text x="382" y="83" text-anchor="middle" font-size="8.6" font-weight="600" fill="#4c1d95">título, autor, personagens</text>

      <rect x="302" y="98" width="160" height="36" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="382" y="113" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">② Didascálias</text>
      <text x="382" y="127" text-anchor="middle" font-size="8.6" font-weight="600" fill="#78350f">gestos, luz, som, cenário</text>

      <rect x="302" y="142" width="160" height="34" rx="8" fill="#be123c"/>
      <text x="382" y="157" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">③ Texto principal</text>
      <text x="382" y="170" text-anchor="middle" font-size="8.6" font-weight="600" fill="#ffe4e6">as falas das personagens</text>
    `);
  }

  function atosCenas() {
    return wrap(480, 186, 'Organização do texto dramático em peça, atos, cenas e monólogo', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">COMO SE ORGANIZA UMA PEÇA</text>

      <rect x="130" y="28" width="220" height="30" rx="9" fill="#be185d"/>
      <text x="240" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">OBRA / PEÇA TEATRAL</text>

      <line x1="240" y1="58" x2="240" y2="70" stroke="currentColor" stroke-width="2.5"/>
      <line x1="120" y1="70" x2="360" y2="70" stroke="currentColor" stroke-width="2.5"/>
      <line x1="120" y1="70" x2="120" y2="80" stroke="currentColor" stroke-width="2.5"/>
      <line x1="360" y1="70" x2="360" y2="80" stroke="currentColor" stroke-width="2.5"/>

      <rect x="14" y="80" width="212" height="58" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="120" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">ATOS (grandes divisões)</text>
      <text x="120" y="118" text-anchor="middle" font-size="9.2" font-weight="600" fill="#78350f">Muda o cenário ou o tempo</text>
      <text x="120" y="131" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">(fecha o pano!)</text>

      <rect x="254" y="80" width="212" height="58" rx="11" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="360" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">CENAS (dentro do ato)</text>
      <text x="360" y="118" text-anchor="middle" font-size="9.2" font-weight="600" fill="#075985">Muda quando entra ou sai</text>
      <text x="360" y="131" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">uma personagem em palco!</text>

      <rect x="14" y="148" width="452" height="28" rx="8" fill="#6d28d9"/>
      <text x="240" y="166" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Diálogo (2+ pessoas)  •  Monólogo (1 personagem fala sozinha)</text>
    `);
  }

  function discursoTransform() {
    return wrap(480, 186, 'Transformação de discurso direto em discurso indireto', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">DISCURSO DIRETO  →  DISCURSO INDIRETO</text>

      <!-- Direct speech bubble -->
      <rect x="8" y="34" width="206" height="106" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="111" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9d174d">💬 DISCURSO DIRETO</text>
      <text x="111" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">O Lino disse:</text>
      <text x="111" y="99" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be185d">— Hoje estou aqui feliz!</text>
      <text x="111" y="122" text-anchor="middle" font-size="8.8" font-weight="600" fill="#831843">travessão / aspas / ! / ?</text>

      <!-- Arrow -->
      <path d="M220 87 H256" stroke="#be185d" stroke-width="4" stroke-linecap="round"/>
      <polygon points="262,87 252,81 252,93" fill="#be185d"/>

      <!-- Indirect speech bubble -->
      <rect x="266" y="34" width="206" height="106" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="369" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">📝 DISCURSO INDIRETO</text>
      <text x="369" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">O Lino disse que estava</text>
      <text x="369" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">ali feliz naquele dia.</text>
      <text x="369" y="122" text-anchor="middle" font-size="8.8" font-weight="600" fill="#075985">verbo declarativo + que / se</text>

      <rect x="8" y="149" width="464" height="27" rx="8" fill="#15803d"/>
      <text x="240" y="166" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Nas perguntas fechadas entra "se":  "Gostaste?" → perguntou SE tinha gostado.</text>
    `);
  }

  function discursoTabela() {
    return wrap(480, 198, 'Tabela rápida com as 5 mudanças do discurso direto para o indireto', `
      <rect x="8" y="10" width="464" height="178" rx="14" fill="#f8fafc" stroke="#db2777" stroke-width="2"/>
      <rect x="18" y="18" width="444" height="24" rx="7" fill="#be185d"/>
      <text x="240" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">⭐ OS 5 TRUQUES DE OURO (DIRETO → INDIRETO)</text>

      <rect x="20" y="50" width="440" height="22" rx="6" fill="#fce7f3"/>
      <text x="128" y="65" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">1. eu / nós</text>
      <text x="240" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#be185d">→</text>
      <text x="352" y="65" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">ele / ela / eles</text>

      <rect x="20" y="77" width="440" height="22" rx="6" fill="#e0f2fe"/>
      <text x="128" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">2. Presente / Futuro</text>
      <text x="240" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">→</text>
      <text x="352" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Imperfeito / Condicional</text>

      <rect x="20" y="104" width="440" height="22" rx="6" fill="#fef3c7"/>
      <text x="128" y="119" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">3. hoje / aqui</text>
      <text x="240" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">→</text>
      <text x="352" y="119" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">naquele dia / ali</text>

      <rect x="20" y="131" width="440" height="22" rx="6" fill="#dcfce7"/>
      <text x="128" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">4. amanhã / este</text>
      <text x="240" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">→</text>
      <text x="352" y="146" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">no dia seguinte / aquele</text>

      <rect x="20" y="158" width="440" height="22" rx="6" fill="#ede9fe"/>
      <text x="128" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">5. Imperativo ("Lê!")</text>
      <text x="240" y="173" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">→</text>
      <text x="352" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Conjuntivo ("que lesse")</text>
    `);
  }

  function recursosExpressivos() {
    return wrap(480, 198, 'Os 6 recursos expressivos do 6.º ano: comparação, metáfora, personificação, anáfora, enumeração e onomatopeia', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">OS 6 RECURSOS EXPRESSIVOS</text>

      <rect x="8" y="28" width="150" height="74" rx="11" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="83" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9d174d">⚖️ Comparação</text>
      <text x="83" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="#831843">Usa "como / parece"</text>
      <text x="83" y="84" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0f172a">Veloz como o vento.</text>

      <rect x="165" y="28" width="150" height="74" rx="11" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="240" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">🌟 Metáfora</text>
      <text x="240" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">SEM usar "como"</text>
      <text x="240" y="84" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0f172a">Cabelos são ouro.</text>

      <rect x="322" y="28" width="150" height="74" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="397" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">🌳 Personificação</text>
      <text x="397" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">Gestos humanos</text>
      <text x="397" y="84" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0f172a">A floresta sussurrou.</text>

      <rect x="8" y="110" width="150" height="74" rx="11" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="83" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0c4a6e">🔁 Anáfora</text>
      <text x="83" y="149" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">Repetição inicial</text>
      <text x="83" y="166" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0f172a">Sem livros... / Sem...</text>

      <rect x="165" y="110" width="150" height="74" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="240" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">📋 Enumeração</text>
      <text x="240" y="149" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Lista c/ vírgulas</text>
      <text x="240" y="166" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0f172a">mapas, bússolas...</text>

      <rect x="322" y="110" width="150" height="74" rx="11" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="397" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">💥 Onomatopeia</text>
      <text x="397" y="149" text-anchor="middle" font-size="9" font-weight="700" fill="#be123c">Imita sons reais</text>
      <text x="397" y="166" text-anchor="middle" font-size="8.8" font-weight="600" fill="#0f172a">Zás! Plaf! Bzzz!</text>
    `);
  }

  /* ==================== UNIDADE 4: POESIA E FRASE COMPLEXA ==================== */

  function silabasMetricas() {
    return wrap(480, 184, 'Contagem de sílabas métricas até à última sílaba tónica do verso', `
      <rect x="8" y="10" width="464" height="164" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="240" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9d174d">📏 COMO CONTAR SÍLABAS MÉTRICAS (ATÉ À ÚLTIMA TÓNICA!)</text>

      <!-- 7 syllable blocks for "O céu brilha na manhã" -->
      <rect x="18" y="48" width="54" height="44" rx="8" fill="#ffffff" stroke="#f472b6"/>
      <text x="45" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">O</text>
      <text x="45" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="#be185d">1</text>

      <rect x="78" y="48" width="54" height="44" rx="8" fill="#ffffff" stroke="#f472b6"/>
      <text x="105" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">céu</text>
      <text x="105" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="#be185d">2</text>

      <rect x="138" y="48" width="54" height="44" rx="8" fill="#ffffff" stroke="#f472b6"/>
      <text x="165" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">bri</text>
      <text x="165" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="#be185d">3</text>

      <rect x="198" y="48" width="54" height="44" rx="8" fill="#ffffff" stroke="#f472b6"/>
      <text x="225" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">lha</text>
      <text x="225" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="#be185d">4</text>

      <rect x="258" y="48" width="54" height="44" rx="8" fill="#ffffff" stroke="#f472b6"/>
      <text x="285" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">na</text>
      <text x="285" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="#be185d">5</text>

      <rect x="318" y="48" width="54" height="44" rx="8" fill="#ffffff" stroke="#f472b6"/>
      <text x="345" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">ma</text>
      <text x="345" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="#be185d">6</text>

      <rect x="378" y="48" width="82" height="44" rx="8" fill="#be185d"/>
      <text x="419" y="67" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">NHÃ (tónica)</text>
      <text x="419" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fce7f3">7 ★ PARA!</text>

      <!-- Grave word cut rule -->
      <rect x="18" y="104" width="442" height="56" rx="10" fill="#ffffff" stroke="#db2777" stroke-width="1.5"/>
      <text x="239" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="#9d174d">Se terminar em palavra grave (ex.: "lu-a"):</text>
      <text x="239" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">A última átona ("-a") NÃO conta!  •  7 sílabas = redondilha maior</text>
    `);
  }

  function derivacaoBlocos() {
    return wrap(480, 198, 'Formação de palavras por derivação: prefixação, sufixação, ambas e parassíntese', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">DERIVAÇÃO: CONSTRUIR COM BLOCOS</text>

      <!-- Row 1: Prefixação -->
      <rect x="8" y="30" width="464" height="34" rx="9" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="88" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">Prefixação</text>
      <rect x="166" y="36" width="58" height="22" rx="6" fill="#0369a1"/><text x="195" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">des-</text>
      <text x="236" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">+</text>
      <rect x="248" y="36" width="76" height="22" rx="6" fill="#ffffff" stroke="#0284c7"/><text x="286" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">leal</text>
      <text x="394" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">→ desleal</text>

      <!-- Row 2: Sufixação -->
      <rect x="8" y="70" width="464" height="34" rx="9" fill="#dcfce7" stroke="#16a34a"/>
      <text x="88" y="91" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">Sufixação</text>
      <rect x="166" y="76" width="76" height="22" rx="6" fill="#ffffff" stroke="#16a34a"/><text x="204" y="91" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">feliz</text>
      <text x="254" y="91" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">+</text>
      <rect x="266" y="76" width="58" height="22" rx="6" fill="#15803d"/><text x="295" y="91" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">-mente</text>
      <text x="394" y="91" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">→ felizmente</text>

      <!-- Row 3: Prefixação + Sufixação -->
      <rect x="8" y="110" width="464" height="34" rx="9" fill="#fef3c7" stroke="#d97706"/>
      <text x="88" y="131" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Pref. + Suf.</text>
      <rect x="166" y="116" width="42" height="22" rx="6" fill="#b45309"/><text x="187" y="131" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">in-</text>
      <rect x="212" y="116" width="54" height="22" rx="6" fill="#ffffff" stroke="#d97706"/><text x="239" y="131" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">feliz</text>
      <rect x="270" y="116" width="54" height="22" rx="6" fill="#b45309"/><text x="297" y="131" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">-mente</text>
      <text x="398" y="131" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">existem "infeliz"!</text>

      <!-- Row 4: Parassíntese -->
      <rect x="8" y="150" width="464" height="38" rx="9" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="88" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9d174d">Parassíntese</text>
      <rect x="166" y="158" width="42" height="22" rx="6" fill="#be185d"/><text x="187" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">en-</text>
      <rect x="212" y="158" width="54" height="22" rx="6" fill="#ffffff" stroke="#db2777"/><text x="239" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">velh</text>
      <rect x="270" y="158" width="54" height="22" rx="6" fill="#be185d"/><text x="297" y="173" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">-ecer</text>
      <text x="398" y="173" text-anchor="middle" font-size="9.2" font-weight="800" fill="#9d174d">NÃO existe *velhecer</text>
    `);
  }

  function composicaoBlocos() {
    return wrap(480, 180, 'Composição morfológica e composição morfossintática', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">COMPOSIÇÃO: JUNTAR 2 RADICAIS OU PALAVRAS</text>

      <rect x="8" y="30" width="228" height="138" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <rect x="18" y="40" width="208" height="24" rx="7" fill="#6d28d9"/>
      <text x="122" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">COMPOSIÇÃO MORFOLÓGICA</text>
      <text x="122" y="82" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Radical + Radical</text>
      <rect x="22" y="94" width="200" height="32" rx="8" fill="#ffffff" stroke="#a78bfa"/>
      <text x="122" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">auto + móvel = automóvel</text>
      <text x="122" y="148" text-anchor="middle" font-size="9.2" font-weight="700" fill="#4c1d95">agricultura • luso-descendente</text>

      <rect x="244" y="30" width="228" height="138" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="254" y="40" width="208" height="24" rx="7" fill="#15803d"/>
      <text x="358" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">COMPOSIÇÃO MORFOSSINTÁTICA</text>
      <text x="358" y="82" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">Palavra + Palavra</text>
      <rect x="258" y="94" width="200" height="32" rx="8" fill="#ffffff" stroke="#4ade80"/>
      <text x="358" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">guarda + chuva = guarda-chuva</text>
      <text x="358" y="148" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">fim de semana • saca-rolhas</text>
    `);
  }

  function coordenacaoPonte() {
    return wrap(480, 184, 'Orações coordenadas copulativas e adversativas na frase complexa', `
      <rect x="8" y="10" width="464" height="164" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
      <text x="240" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">🔗 COORDENAÇÃO: DUAS ORAÇÕES EM PÉ DE IGUALDADE</text>

      <!-- Copulativa row -->
      <rect x="18" y="46" width="166" height="44" rx="9" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
      <text x="101" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">O Lino leu o poema</text>
      <text x="101" y="80" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15803d">Oração 1</text>

      <rect x="194" y="46" width="92" height="44" rx="9" fill="#15803d"/>
      <text x="240" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">e / nem</text>
      <text x="240" y="80" text-anchor="middle" font-size="8.5" font-weight="600" fill="#dcfce7">copulativa</text>

      <rect x="296" y="46" width="166" height="44" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="379" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">gostou muito.</text>
      <text x="379" y="80" text-anchor="middle" font-size="8.6" font-weight="700" fill="#14532d">soma ideias (+)</text>

      <!-- Adversativa row -->
      <rect x="18" y="106" width="166" height="44" rx="9" fill="#ffffff" stroke="#db2777" stroke-width="2"/>
      <text x="101" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Estava cansado,</text>
      <text x="101" y="140" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be185d">Oração 1</text>

      <rect x="194" y="106" width="92" height="44" rx="9" fill="#be185d"/>
      <text x="240" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">mas / porém</text>
      <text x="240" y="140" text-anchor="middle" font-size="8.5" font-weight="600" fill="#fce7f3">adversativa</text>

      <rect x="296" y="106" width="166" height="44" rx="9" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
      <text x="379" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">acabou a leitura.</text>
      <text x="379" y="140" text-anchor="middle" font-size="8.6" font-weight="700" fill="#9d174d">contraste (≠)</text>
    `);
  }

  function subordinacaoCausaTempo() {
    return wrap(480, 184, 'Orações subordinadas adverbiais causais e temporais', `
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">SUBORDINAÇÃO ADVERBIAL: CAUSA E TEMPO</text>

      <rect x="8" y="30" width="228" height="142" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="18" y="40" width="208" height="24" rx="7" fill="#b45309"/>
      <text x="122" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">💡 CAUSAL (Porquê?)</text>
      <text x="122" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">porque • visto que • já que</text>
      <rect x="20" y="96" width="204" height="58" rx="9" fill="#ffffff" stroke="#f59e0b"/>
      <text x="122" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Fiquei feliz</text>
      <text x="122" y="135" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">porque tirei boa nota.</text>

      <rect x="244" y="30" width="228" height="142" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="254" y="40" width="208" height="24" rx="7" fill="#0369a1"/>
      <text x="358" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">🕒 TEMPORAL (Quando?)</text>
      <text x="358" y="84" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">quando • enquanto • antes que</text>
      <rect x="256" y="96" width="204" height="58" rx="9" fill="#ffffff" stroke="#38bdf8"/>
      <text x="358" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Quando cheguei a casa,</text>
      <text x="358" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">li dois poemas.</text>
    `);
  }

  /* ==================== 4 READING STORY BANNERS ==================== */

  function storyEletrico() {
    return wrap(480, 108, 'Ilustração: O Elétrico 28 em Alfama, Lisboa', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🚋</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Alfama • Elétrico 28</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">roteiro e azulejos antigos</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#be185d"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Castelo de São Jorge</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#fce7f3">facto vs. opinião</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">O Mistério do Elétrico 28 — lê cada frase com calma</text>
    `);
  }

  function storyUlisses() {
    return wrap(480, 108, 'Ilustração: A astúcia de Ulisses no navio e na ilha', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">⛵</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">Ilha do Ciclope</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">"Meu nome é Ninguém"</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#0369a1"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Corajoso e astuto</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#bae6fd">retrato psicológico</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">A Astúcia de Ulisses — interpretação e sintaxe</text>
    `);
  }

  function storyTeatro() {
    return wrap(480, 108, 'Ilustração: Palco de teatro com cortinas e arca antiga', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🎭</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#fb7185" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Ato I — Cena I</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">didascálias e falas</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#be123c"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Capitão & Grumete</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#ffe4e6">discurso e recursos</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#881337">A Arca do Teatro — texto dramático em ação</text>
    `);
  }

  function storyEstrelas() {
    return wrap(480, 108, 'Ilustração: Poema noturno com lua prateada e estrelas', `
      <rect x="6" y="6" width="468" height="96" rx="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🌙</text>
      <rect x="92" y="22" width="174" height="50" rx="12" fill="#ffffff" stroke="#a78bfa" stroke-width="1.5"/>
      <text x="179" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">Quadra (4 versos)</text>
      <text x="179" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">rima emparelhada AABB</text>
      <rect x="278" y="22" width="180" height="50" rx="12" fill="#6d28d9"/>
      <text x="368" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Quando... / Porque...</text>
      <text x="368" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#ede9fe">temporal e causal</text>
      <text x="240" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#4c1d95">No Jardim das Estrelas — poesia e frase complexa</text>
    `);
  }

  window.PortuguesIllus = {
    textosIntencao,
    silabasAcentuacao,
    tiposFrase,
    nomesDetPron,
    advPrep,
    narrativaArco,
    contoAventura,
    verbosModos,
    subclassesVerbo,
    funcoesSintaticas,
    teatroPalco,
    atosCenas,
    discursoTransform,
    discursoTabela,
    recursosExpressivos,
    silabasMetricas,
    derivacaoBlocos,
    composicaoBlocos,
    coordenacaoPonte,
    subordinacaoCausaTempo,
    storyEletrico,
    storyUlisses,
    storyTeatro,
    storyEstrelas
  };
})();
