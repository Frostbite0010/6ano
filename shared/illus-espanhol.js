/* Textbook-style adaptive SVG illustrations for Espanhol (6.º Ano, pt-PT + es-ES) */
(function () {
  'use strict';

  function wrap(w, h, label, body) {
    return `<div class="vis-box"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg></div>`;
  }

  /* ==================== UNIDADE 1 ==================== */

  function soundsEs() {
    return wrap(472, 204, 'Sons especiais e pontuação em espanhol: interrogação invertida, ñ, ll, j e z', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">SONS E PONTUAÇÃO DO ESPANHOL</text>

      <!-- Top banner: ¿...? ¡...! -->
      <rect x="8" y="28" width="456" height="44" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
      <text x="236" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">¿...?  e  ¡...!   Abrem E fecham sempre!</text>
      <text x="236" y="63" text-anchor="middle" font-size="9.5" font-weight="600" fill="#7c2d12">Ex.: ¡Hola! ¿Cómo estás? (invertidos no início da frase)</text>

      <!-- 4 sound cards (2x2) -->
      <rect x="8" y="80" width="224" height="54" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="36" cy="107" r="20" fill="#d97706"/><text x="36" y="112" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">ñ</text>
      <text x="142" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Soa como "nh"</text>
      <text x="142" y="120" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">España, año, cumpleaños</text>

      <rect x="240" y="80" width="224" height="54" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <circle cx="268" cy="107" r="20" fill="#15803d"/><text x="268" y="112" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">ll</text>
      <text x="374" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Soa como "lh" ou "i"</text>
      <text x="374" y="120" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">me llamo, calle, lluvia</text>

      <rect x="8" y="142" width="224" height="54" rx="11" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <circle cx="36" cy="169" r="20" fill="#be123c"/><text x="36" y="173" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">j / g</text>
      <text x="142" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Som forte na garganta</text>
      <text x="142" y="182" text-anchor="middle" font-size="9.5" font-weight="600" fill="#881337">jueves, colegio, gente</text>

      <rect x="240" y="142" width="224" height="54" rx="11" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="268" cy="169" r="20" fill="#0369a1"/><text x="268" y="173" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">z / c</text>
      <text x="374" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">Som "th" / s suave</text>
      <text x="374" y="182" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">zapato, cero, cinco</text>
    `);
  }

  function tuUsted() {
    return wrap(472, 198, 'Diferença entre tú e usted e alcunhas familiares em espanhol', `
      <!-- Left: Tú vs Usted -->
      <rect x="8" y="10" width="224" height="178" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="120" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">💬 TÚ vs. USTED</text>
      <rect x="18" y="42" width="204" height="60" rx="10" fill="#ffffff" stroke="#fb923c" stroke-width="1.5"/>
      <text x="120" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">TÚ (Informal — amigos)</text>
      <text x="120" y="77" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">¿Cómo te llamas? (2.ª pessoa)</text>
      <text x="120" y="92" text-anchor="middle" font-size="9" font-weight="600" fill="#64748b">¿Qué tal estás tú?</text>

      <rect x="18" y="110" width="204" height="66" rx="10" fill="#9a3412"/>
      <text x="120" y="129" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">USTED (Formal — adultos)</text>
      <text x="120" y="147" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ffedd5">¿Cómo se llama usted?</text>
      <text x="120" y="163" text-anchor="middle" font-size="9" font-weight="700" fill="#fed7aa">Conjuga na 3.ª pessoa!</text>

      <!-- Right: Nombres familiares -->
      <rect x="242" y="10" width="222" height="178" rx="14" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <text x="353" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#115e59">🏷️ NOMBRES FAMILIARES</text>
      <rect x="252" y="44" width="202" height="36" rx="8" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
      <text x="353" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">Francisco  →  Paco / Pancho</text>

      <rect x="252" y="88" width="202" height="36" rx="8" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
      <text x="353" y="111" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">José  →  Pepe</text>

      <rect x="252" y="132" width="202" height="42" rx="8" fill="#0f766e"/>
      <text x="353" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Dolores  →  Lola</text>
      <text x="353" y="165" text-anchor="middle" font-size="9" font-weight="600" fill="#ccfbf1">Nacionalidade: português → portuguesa</text>
    `);
  }

  function articulosAlDel() {
    return wrap(472, 192, 'Artigos definidos e as duas únicas contrações: al e del', `
      <!-- Left: Articles -->
      <rect x="8" y="10" width="194" height="172" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="105" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">ARTIGOS DEFINIDOS</text>
      <rect x="18" y="42" width="82" height="58" rx="9" fill="#ffffff" stroke="#38bdf8"/>
      <text x="59" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">el / los</text>
      <text x="59" y="79" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">el libro</text>
      <text x="59" y="92" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">los libros</text>

      <rect x="108" y="42" width="82" height="58" rx="9" fill="#ffffff" stroke="#f472b6"/>
      <text x="149" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#be185d">la / las</text>
      <text x="149" y="79" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">la mesa</text>
      <text x="149" y="92" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">las mesas</text>

      <rect x="18" y="110" width="172" height="60" rx="9" fill="#0c4a6e"/>
      <text x="104" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Sem contração com "en"!</text>
      <text x="104" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">en la clase  /  en el parque</text>
      <text x="104" y="162" text-anchor="middle" font-size="9" font-weight="600" fill="#fde047">(Nunca uses *na nem *no!)</text>

      <!-- Right: ONLY 2 contractions -->
      <rect x="212" y="10" width="252" height="172" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="338" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">🔗 SÓ HÁ 2 CONTRAÇÕES!</text>

      <rect x="224" y="46" width="228" height="54" rx="10" fill="#ffffff" stroke="#fb923c" stroke-width="2"/>
      <text x="338" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">a + el  =  AL</text>
      <text x="338" y="88" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Voy al colegio. (Vou ao colégio.)</text>

      <rect x="224" y="112" width="228" height="54" rx="10" fill="#ea580c"/>
      <text x="338" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">de + el  =  DEL</text>
      <text x="338" y="154" text-anchor="middle" font-size="10" font-weight="600" fill="#ffedd5">El libro del profesor. (do professor)</text>
    `);
  }

  function presenteEs() {
    return wrap(472, 206, 'Presente de indicativo regular e verbos irregulares tener e ir', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">PRESENTE DE INDICATIVO</text>

      <!-- -AR -->
      <rect x="8" y="28" width="144" height="114" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="16" y="36" width="128" height="22" rx="7" fill="#15803d"/>
      <text x="80" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">HABLAR (-ar)</text>
      <text x="80" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">hablo / hablas / habla</text>
      <text x="80" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">hablamos / habláis</text>
      <text x="80" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">hablan</text>
      <text x="80" y="131" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">terminação em -a</text>

      <!-- -ER -->
      <rect x="164" y="28" width="144" height="114" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="172" y="36" width="128" height="22" rx="7" fill="#d97706"/>
      <text x="236" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">COMER (-er)</text>
      <text x="236" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">como / comes / come</text>
      <text x="236" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">comemos / coméis</text>
      <text x="236" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">comen</text>
      <text x="236" y="131" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">terminação em -e</text>

      <!-- -IR -->
      <rect x="320" y="28" width="144" height="114" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <rect x="328" y="36" width="128" height="22" rx="7" fill="#0369a1"/>
      <text x="392" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">VIVIR (-ir)</text>
      <text x="392" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">vivo / vives / vive</text>
      <text x="392" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">vivimos / vivís</text>
      <text x="392" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">viven</text>
      <text x="392" y="131" text-anchor="middle" font-size="9" font-weight="800" fill="#075985">nosotros = -imos!</text>

      <!-- Irregulars -->
      <rect x="8" y="150" width="224" height="46" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="120" y="168" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">⭐ TENER (G na 1.ª pessoa):</text>
      <text x="120" y="185" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">yo tengo, tú tienes, él tiene</text>

      <rect x="240" y="150" width="224" height="46" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="352" y="168" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">⭐ IR (começa por V!):</text>
      <text x="352" y="185" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">yo voy, tú vas, él va, vamos</text>
    `);
  }

  function serEstarLlevar() {
    return wrap(472, 206, 'Uso de ser, estar, tener, llevar e comparativos em espanhol', `
      <!-- Top row: SER vs ESTAR -->
      <rect x="8" y="10" width="224" height="68" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="120" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">SER (identidade e origem)</text>
      <text x="120" y="48" text-anchor="middle" font-size="9.5" font-weight="600" fill="#075985">Soy portugués. Ana es simpática.</text>
      <text x="120" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">Características permanentes</text>

      <rect x="240" y="10" width="224" height="68" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="352" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">ESTAR (lugar e estado)</text>
      <text x="352" y="48" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Lisboa está en Portugal.</text>
      <text x="352" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Estoy muy contento hoy.</text>

      <!-- Middle row: TENER vs LLEVAR -->
      <rect x="8" y="86" width="224" height="68" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="120" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">👀 TENER (olhos / cabelo)</text>
      <text x="120" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Tiene el pelo rubio (loiro)</text>
      <text x="120" y="139" text-anchor="middle" font-size="9.5" font-weight="600" fill="#166534">y los ojos verdes.</text>

      <rect x="240" y="86" width="224" height="68" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="352" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">👓 LLEVAR (roupa / óculos)</text>
      <text x="352" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">Paco lleva gafas doradas</text>
      <text x="352" y="139" text-anchor="middle" font-size="9.5" font-weight="600" fill="#881337">y una camiseta roja.</text>

      <!-- Bottom: Comparativos -->
      <rect x="8" y="162" width="456" height="34" rx="10" fill="#c2410c"/>
      <text x="236" y="183" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Comparar:  más alto QUE  •  tan simpático COMO  •  menos tímido QUE</text>
    `);
  }

  /* ==================== UNIDADE 2 ==================== */

  function ordDemo() {
    return wrap(472, 198, 'Ordinais com apócope e demonstrativos este, ese e aquel por distância', `
      <!-- Left: Apócope -->
      <rect x="8" y="10" width="204" height="178" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="110" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">✂️ APÓCOPE (corta o -o!)</text>
      <text x="110" y="49" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Antes de masculino singular:</text>
      <rect x="20" y="60" width="180" height="44" rx="9" fill="#ffffff" stroke="#f59e0b"/>
      <text x="110" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">primero → PRIMER piso</text>
      <text x="110" y="95" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">tercero → TERCER grado</text>
      <rect x="20" y="114" width="180" height="60" rx="9" fill="#d97706"/>
      <text x="110" y="135" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Mas no feminino fica igual:</text>
      <text x="110" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#fef3c7">la primera planta</text>
      <text x="110" y="166" text-anchor="middle" font-size="9.5" font-weight="600" fill="#fef3c7">2.º = segundo • 4.º = cuarto</text>

      <!-- Right: 3 distances -->
      <rect x="222" y="10" width="242" height="178" rx="14" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
      <text x="343" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#155e75">👉 DEMONSTRATIVOS</text>
      <rect x="234" y="44" width="218" height="38" rx="8" fill="#ffffff" stroke="#06b6d4"/>
      <text x="343" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">1. ESTE / ESTA (perto de mim)</text>
      <text x="343" y="74" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">este libro aquí</text>

      <rect x="234" y="90" width="218" height="38" rx="8" fill="#ffffff" stroke="#06b6d4"/>
      <text x="343" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">2. ESE / ESA (média distância)</text>
      <text x="343" y="120" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">esos zapatos ahí</text>

      <rect x="234" y="136" width="218" height="40" rx="8" fill="#0891b2"/>
      <text x="343" y="153" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">3. AQUEL / AQUELLA (longe)</text>
      <text x="343" y="168" text-anchor="middle" font-size="9" font-weight="600" fill="#cffafe">aquella casa allí</text>
    `);
  }

  /* ==================== UNIDADE 3 ==================== */

  function ropaColores() {
    return wrap(472, 198, 'Vocabulário de roupa e cores traiçoeiras em espanhol', `
      <!-- Left: Clothes outfit schematic -->
      <rect x="8" y="10" width="234" height="178" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="125" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">👕 LA ROPA (Vestuário)</text>
      <!-- T-shirt SVG -->
      <path d="M52 54 L68 48 H92 L108 54 L116 70 L102 74 L98 66 V104 H62 V66 L58 74 L44 70 Z"
            fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
      <text x="80" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c2d12">la camiseta</text>
      <!-- Pants SVG -->
      <path d="M148 52 H186 L192 104 H174 L167 74 L160 104 H142 Z"
            fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
      <text x="167" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0c4a6e">los pantalones</text>
      <!-- Bottom labels -->
      <rect x="20" y="132" width="210" height="44" rx="9" fill="#ffffff" stroke="#fdba74"/>
      <text x="125" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">🧥 chaqueta  •  👟 zapatillas</text>
      <text x="125" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">🧢 gorra  •  👗 falda (saia)</text>

      <!-- Right: Tricky colors -->
      <rect x="252" y="10" width="212" height="178" rx="14" fill="#fef2f2" stroke="#e11d48" stroke-width="2"/>
      <text x="358" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">🎨 CORES TRAIÇOEIRAS</text>

      <circle cx="278" cy="58" r="12" fill="#dc2626"/>
      <text x="300" y="62" font-size="10.5" font-weight="800" fill="#991b1b">rojo = vermelho!</text>

      <circle cx="278" cy="94" r="12" fill="#9333ea"/>
      <text x="300" y="98" font-size="10.5" font-weight="800" fill="#6b21a8">morado = roxo!</text>

      <circle cx="278" cy="130" r="12" fill="#facc15"/>
      <text x="300" y="134" font-size="10.5" font-weight="800" fill="#854d0e">rubio = cabelo loiro</text>

      <rect x="264" y="150" width="188" height="26" rx="7" fill="#be123c"/>
      <text x="358" y="167" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">ruivo = pelirrojo  •  azul / verde</text>
    `);
  }

  function enLaTienda() {
    return wrap(472, 194, 'Frases na loja de roupa e diferença entre ponerse e llevar', `
      <!-- Shop dialogue -->
      <rect x="8" y="10" width="256" height="174" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
      <text x="136" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">🛍️ DIÁLOGO NA LOJA</text>
      <rect x="18" y="42" width="206" height="36" rx="10" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="121" y="57" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Vendedor: ¿Qué talla lleva?</text>
      <text x="121" y="71" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">(Que tamanho veste?)</text>

      <rect x="48" y="86" width="206" height="40" rx="10" fill="#0284c7"/>
      <text x="151" y="103" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Cliente: ¿Puedo probármelo?</text>
      <text x="151" y="118" text-anchor="middle" font-size="9" font-weight="600" fill="#e0f2fe">Posso experimentar nos probadores?</text>

      <rect x="18" y="134" width="236" height="38" rx="10" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="136" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">¿Cuánto cuesta? → 20 euros</text>
      <text x="136" y="164" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">Pagar en la caja (na caixa)</text>

      <!-- Ponerse vs Llevar -->
      <rect x="274" y="10" width="190" height="174" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="369" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">🧥 PONERSE vs LLEVAR</text>
      <rect x="284" y="44" width="170" height="58" rx="9" fill="#ffffff" stroke="#22c55e"/>
      <text x="369" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">PONERSE (ação de vestir)</text>
      <text x="369" y="78" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Me pongo el abrigo.</text>
      <text x="369" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">(yo me pongo — com G!)</text>

      <rect x="284" y="112" width="170" height="58" rx="9" fill="#15803d"/>
      <text x="369" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">LLEVAR (já ter vestido)</text>
      <text x="369" y="148" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dcfce7">Hoy llevo una chaqueta</text>
      <text x="369" y="162" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dcfce7">verde.</text>
    `);
  }

  function pronombresCD() {
    return wrap(472, 186, 'Pronomes lo, la, los, las colocados antes do verbo', `
      <rect x="8" y="10" width="456" height="166" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="236" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">🔁 PRONOMES LO / LA / LOS / LAS — ANTES DO VERBO!</text>

      <!-- Row 1 transformation -->
      <rect x="22" y="44" width="176" height="38" rx="9" fill="#ffffff" stroke="#a78bfa"/>
      <text x="110" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Compro <tspan fill="#dc2626" font-weight="800">el libro</tspan>.</text>
      <path d="M204 63 H236" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
      <polygon points="242,63 233,58 233,68" fill="#7c3aed"/>
      <rect x="248" y="44" width="202" height="38" rx="9" fill="#6d28d9"/>
      <text x="349" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">LO compro.  (antes!)</text>

      <!-- Row 2 transformation -->
      <rect x="22" y="90" width="176" height="38" rx="9" fill="#ffffff" stroke="#a78bfa"/>
      <text x="110" y="113" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Leo <tspan fill="#db2777" font-weight="800">las revistas</tspan>.</text>
      <path d="M204 109 H236" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
      <polygon points="242,109 233,104 233,114" fill="#7c3aed"/>
      <rect x="248" y="90" width="202" height="38" rx="9" fill="#db2777"/>
      <text x="349" y="113" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">LAS leo.  (nunca *leo-las!)</text>

      <!-- Grid legend -->
      <rect x="22" y="138" width="428" height="28" rx="8" fill="#ffffff" stroke="#c4b5fd"/>
      <text x="236" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="#4c1d95">lo (masc. sg.) • la (fem. sg.) • los (masc. pl.) • las (fem. pl.)</text>
    `);
  }

  function ciudadDirecciones() {
    return wrap(482, 198, 'Mapa de direções na cidade e números de 100 a 1000 em espanhol', `
      <!-- Left: City map arrows -->
      <rect x="8" y="10" width="242" height="178" rx="14" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <text x="129" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#115e59">🗺️ DAR DIREÇÕES</text>
      <!-- Street grid -->
      <rect x="22" y="42" width="214" height="84" rx="10" fill="#e2e8f0" stroke="#94a3b8"/>
      <path d="M22 84 H236 M129 42 V126" stroke="#ffffff" stroke-width="14"/>
      <!-- Path arrows -->
      <path d="M38 84 H123" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="129,84 120,79 120,89" fill="#0f766e"/>
      <path d="M129 84 V54" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="129,48 124,57 134,57" fill="#ea580c"/>
      <path d="M129 84 V116" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="129,122 124,113 134,113" fill="#2563eb"/>
      <text x="78" y="70" text-anchor="middle" font-size="9" font-weight="800" fill="#0f766e">todo recto</text>
      <text x="182" y="64" text-anchor="middle" font-size="9" font-weight="800" fill="#ea580c">a la izquierda ⬆️</text>
      <text x="182" y="114" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">a la derecha ⬇️</text>

      <rect x="22" y="136" width="214" height="40" rx="8" fill="#0f766e"/>
      <text x="129" y="153" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Cruza la calle • Enfrente de • Al lado</text>
      <text x="129" y="167" text-anchor="middle" font-size="9" font-weight="600" fill="#ccfbf1">librería, farmacia, panadería</text>

      <!-- Right: Numbers 100-1000 -->
      <rect x="260" y="10" width="214" height="178" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="367" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🔢 CENTENAS ATÉ 1000</text>
      <rect x="270" y="42" width="194" height="28" rx="7" fill="#ffffff" stroke="#f59e0b"/>
      <text x="367" y="60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">100 = cien / 105 = ciento cinco</text>
      <rect x="270" y="76" width="194" height="28" rx="7" fill="#ffffff" stroke="#f59e0b"/>
      <text x="367" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">500 = quinientos (irregular!)</text>
      <rect x="270" y="110" width="194" height="28" rx="7" fill="#ffffff" stroke="#f59e0b"/>
      <text x="367" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">700 = setecientos</text>
      <rect x="270" y="144" width="194" height="32" rx="7" fill="#d97706"/>
      <text x="367" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">900 = novecientos • 1000 = mil</text>
    `);
  }

  /* ==================== UNIDADE 4 ==================== */

  function horasTelefono() {
    return wrap(472, 198, 'Como dizer as horas e atender o telefone em espanhol', `
      <!-- Left: Clock -->
      <rect x="8" y="10" width="234" height="178" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="125" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">🕒 ¿QUÉ HORA ES?</text>
      <!-- Clock face -->
      <circle cx="72" cy="96" r="46" fill="#ffffff" stroke="#ea580c" stroke-width="3"/>
      <text x="72" y="64" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">12</text>
      <text x="100" y="99" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f766e">+ ¼</text>
      <text x="72" y="133" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">y media</text>
      <text x="45" y="99" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">- ¼</text>
      <line x1="72" y1="96" x2="72" y2="74" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="96" x2="94" y2="96" stroke="#ea580c" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="72" cy="96" r="3.5" fill="#ea580c"/>

      <!-- Clock rules on right of left panel -->
      <rect x="126" y="44" width="106" height="44" rx="8" fill="#ffffff" stroke="#fb923c"/>
      <text x="179" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">Es la una (1h)</text>
      <text x="179" y="77" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Son las dos (2h+)</text>

      <rect x="126" y="96" width="106" height="46" rx="8" fill="#ea580c"/>
      <text x="179" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">menos cuarto</text>
      <text x="179" y="129" text-anchor="middle" font-size="9" font-weight="600" fill="#ffedd5">(= um quarto para)</text>
      <text x="125" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="#7c2d12">+ ¼: y cuarto • y media • en punto</text>

      <!-- Right: Phone -->
      <rect x="252" y="10" width="212" height="178" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="358" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">📞 AL TELÉFONO</text>
      <rect x="264" y="44" width="188" height="36" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="358" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">¿Dígame? / ¿Sí?</text>
      <text x="358" y="74" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">Ao atender uma chamada</text>

      <rect x="264" y="88" width="188" height="40" rx="8" fill="#ffffff" stroke="#38bdf8"/>
      <text x="358" y="105" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">¿De parte de quién?</text>
      <text x="358" y="120" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">Quem fala? / De parte de Ana.</text>

      <rect x="264" y="136" width="188" height="40" rx="8" fill="#0369a1"/>
      <text x="358" y="153" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">¿Está Marcos, por favor?</text>
      <text x="358" y="167" text-anchor="middle" font-size="9" font-weight="600" fill="#bae6fd">Un momento, ahora se pone.</text>
    `);
  }

  function estarGerundio() {
    return wrap(472, 184, 'Estrutura estar mais gerúndio para ações a acontecer agora', `
      <rect x="8" y="10" width="456" height="164" rx="14" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <text x="236" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">⚡ AÇÃO NO MOMENTO: ESTAR + GERUNDIO</text>

      <!-- Formula row -->
      <rect x="22" y="44" width="176" height="48" rx="10" fill="#0f766e"/>
      <text x="110" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">ESTAR (presente)</text>
      <text x="110" y="81" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ccfbf1">estoy / estás / está / estamos</text>

      <text x="218" y="73" text-anchor="middle" font-size="18" font-weight="800" fill="#0f766e">+</text>

      <rect x="238" y="44" width="212" height="48" rx="10" fill="#ffffff" stroke="#14b8a6" stroke-width="2"/>
      <text x="344" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">-ANDO (-ar) / -IENDO (-er, -ir)</text>
      <text x="344" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">hablando • comiendo • escribiendo</text>

      <!-- Irregulars -->
      <rect x="22" y="104" width="206" height="56" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="125" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">⚠️ Irregulares:</text>
      <text x="125" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">dormir → durmiendo (o → u)</text>
      <text x="125" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">leer → leyendo (i → y)</text>

      <rect x="242" y="104" width="208" height="56" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
      <text x="346" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#115e59">Exemplo agora:</text>
      <text x="346" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Paco está estudiando.</text>
      <text x="346" y="154" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">(nunca uses "está a estudar"!)</text>
    `);
  }

  function dosPasados() {
    return wrap(472, 186, 'Diferença entre pretérito perfecto hoy e indefinido ayer', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">LINHA DO TEMPO: DOIS PASSADOS</text>

      <!-- Timeline axis -->
      <line x1="28" y1="44" x2="444" y2="44" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <circle cx="118" cy="44" r="7" fill="#dc2626"/>
      <circle cx="354" cy="44" r="7" fill="#16a34a"/>
      <text x="118" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#ef4444">AYER (fechado)</text>
      <text x="354" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#22c55e">HOY (aberto)</text>

      <!-- Left card: Indefinido -->
      <rect x="8" y="58" width="222" height="118" rx="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="119" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Pretérito INDEFINIDO</text>
      <text x="119" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">ayer, anoche, el año pasado</text>
      <rect x="20" y="106" width="198" height="58" rx="9" fill="#ffffff" stroke="#fb7185"/>
      <text x="119" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">Ayer JUGUÉ al tenis.</text>
      <text x="119" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">ir / ser → fui, fuiste, fue</text>
      <text x="119" y="157" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">(tempo já terminado)</text>

      <!-- Right card: Perfecto -->
      <rect x="242" y="58" width="222" height="118" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="353" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Pretérito PERFECTO</text>
      <text x="353" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">hoy, esta mañana, ya, nunca</text>
      <rect x="254" y="106" width="198" height="58" rx="9" fill="#ffffff" stroke="#4ade80"/>
      <text x="353" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Hoy HE JUGADO mucho.</text>
      <text x="353" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">haber (he/has/ha) + -ado/-ido</text>
      <text x="353" y="157" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">escrito, hecho, visto (irreg.)</text>
    `);
  }

  function climaFuturo() {
    return wrap(472, 194, 'Estações do ano, clima e futuro próximo com ir a mais infinitivo', `
      <!-- Top: Weather icons row -->
      <rect x="8" y="10" width="456" height="94" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="236" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">☀️ EL TIEMPO Y LAS ESTACIONES</text>

      <rect x="18" y="40" width="102" height="54" rx="9" fill="#ffffff" stroke="#38bdf8"/>
      <text x="69" y="61" text-anchor="middle" font-size="16">☀️</text>
      <text x="69" y="77" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">Hace calor</text>
      <text x="69" y="89" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">el verano</text>

      <rect x="128" y="40" width="102" height="54" rx="9" fill="#ffffff" stroke="#38bdf8"/>
      <text x="179" y="61" text-anchor="middle" font-size="16">🍂</text>
      <text x="179" y="77" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">Hace viento</text>
      <text x="179" y="89" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">el otoño</text>

      <rect x="238" y="40" width="102" height="54" rx="9" fill="#ffffff" stroke="#38bdf8"/>
      <text x="289" y="61" text-anchor="middle" font-size="16">❄️</text>
      <text x="289" y="77" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Nieva / Frío</text>
      <text x="289" y="89" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">el invierno</text>

      <rect x="348" y="40" width="106" height="54" rx="9" fill="#ffffff" stroke="#38bdf8"/>
      <text x="401" y="61" text-anchor="middle" font-size="16">🌸</text>
      <text x="401" y="77" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">Llueve / Sol</text>
      <text x="401" y="89" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">la primavera</text>

      <!-- Bottom: Future ir a + infinitivo -->
      <rect x="8" y="114" width="456" height="70" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="236" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🚀 PLANES (Futuro): IR + A + INFINITIVO</text>
      <rect x="22" y="144" width="428" height="30" rx="8" fill="#d97706"/>
      <text x="236" y="163" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Mañana VOY A VIAJAR a Madrid.  (nunca esqueças o "a"!)</text>
    `);
  }

  function falsosAmigos1() {
    return wrap(472, 198, 'Falsos amigos entre português e espanhol: vaso, escoba, oficina e exquisito', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">🚨 ¡OJO! FALSOS AMIGOS (PARTE 1)</text>

      <rect x="8" y="28" width="224" height="76" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="34" y="68" text-anchor="middle" font-size="24">🥛</text>
      <text x="142" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c">el vaso = o COPO</text>
      <text x="142" y="68" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Para água ou sumo!</text>
      <text x="142" y="84" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">(vaso de plantas = la maceta)</text>

      <rect x="240" y="28" width="224" height="76" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="266" y="68" text-anchor="middle" font-size="24">🧹</text>
      <text x="374" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">la escoba = VASSOURA</text>
      <text x="374" y="68" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Varre o chão!</text>
      <text x="374" y="84" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">(escova de dentes = el cepillo)</text>

      <rect x="8" y="112" width="224" height="76" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="34" y="152" text-anchor="middle" font-size="24">💼</text>
      <text x="142" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">la oficina = ESCRITÓRIO</text>
      <text x="142" y="152" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Onde se trabalha no PC!</text>
      <text x="142" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">(oficina de carros = el taller)</text>

      <rect x="240" y="112" width="224" height="76" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="266" y="152" text-anchor="middle" font-size="24">😋</text>
      <text x="374" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">exquisito = DELICIOSO</text>
      <text x="374" y="152" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Elogio ótimo à comida!</text>
      <text x="374" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">(esquisito = raro / extraño)</text>
    `);
  }

  function falsosAmigos2() {
    return wrap(472, 198, 'Mais falsos amigos: largo, embarazada, apellido e rato', `
      <text x="236" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">🚨 ¡OJO! MAIS FALSOS AMIGOS</text>

      <rect x="8" y="28" width="224" height="76" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
      <text x="34" y="68" text-anchor="middle" font-size="24">📏</text>
      <text x="142" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">largo = COMPRIDO</text>
      <text x="142" y="68" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">el pelo largo (cabelo comprido)</text>
      <text x="142" y="84" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">(largo em PT = ancho)</text>

      <rect x="240" y="28" width="224" height="76" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="266" y="68" text-anchor="middle" font-size="24">🤰</text>
      <text x="374" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">embarazada = GRÁVIDA</text>
      <text x="374" y="68" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Vai ter um bebé!</text>
      <text x="374" y="84" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">(embaraçado = avergonzado)</text>

      <rect x="8" y="112" width="224" height="76" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="34" y="152" text-anchor="middle" font-size="24">🪪</text>
      <text x="142" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">apellido = SOBRENOME</text>
      <text x="142" y="152" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Ex.: Silva, Costa, López</text>
      <text x="142" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">(alcunha = el apodo)</text>

      <rect x="240" y="112" width="224" height="76" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="266" y="152" text-anchor="middle" font-size="24">⏳</text>
      <text x="374" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">un rato = UM BOCADO</text>
      <text x="374" y="152" text-anchor="middle" font-size="9.2" font-weight="600" fill="#334155">Tempo curto: Hasta luego!</text>
      <text x="374" y="168" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">(o animal rato = el ratón)</text>
    `);
  }

  /* ==================== 4 READING STORY BANNERS ==================== */

  function storyCole() {
    return wrap(472, 108, 'Ilustração: Primeiro dia no colégio com mochila e amigos', `
      <rect x="6" y="6" width="460" height="96" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🎒</text>
      <rect x="92" y="22" width="166" height="50" rx="12" fill="#ffffff" stroke="#fb923c" stroke-width="1.5"/>
      <text x="175" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">Sofía y Paco en Madrid</text>
      <text x="175" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">ojos verdes • gafas nuevas</text>
      <rect x="272" y="22" width="176" height="50" rx="12" fill="#c2410c"/>
      <text x="360" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">El estuche y los libros</text>
      <text x="360" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#ffedd5">y al parque por la tarde</text>
      <text x="236" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#9a3412">El primer día en el cole — ouve cada frase com atenção</text>
    `);
  }

  function storyCasa() {
    return wrap(472, 108, 'Ilustração: Casa acolhedora e menu escolar', `
      <rect x="6" y="6" width="460" height="96" rx="16" fill="#ecfdf5" stroke="#0d9488" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🏠</text>
      <rect x="92" y="22" width="168" height="50" rx="12" fill="#ffffff" stroke="#14b8a6" stroke-width="1.5"/>
      <text x="176" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Hay camas y escritorio</text>
      <text x="176" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">tercer piso • mi cuarto</text>
      <rect x="272" y="22" width="176" height="50" rx="12" fill="#0f766e"/>
      <text x="360" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Me gustan las fresas</text>
      <text x="360" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#ccfbf1">y tortilla española</text>
      <text x="236" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#115e59">Mi casa y el menú escolar — hay vs. está e me gusta(n)</text>
    `);
  }

  function storyCentro() {
    return wrap(472, 108, 'Ilustração: Passeio e compras pelo centro da cidade', `
      <rect x="6" y="6" width="460" height="96" rx="16" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">🛍️</text>
      <rect x="92" y="22" width="168" height="50" rx="12" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="176" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Sudadera morada</text>
      <text x="176" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">zapatillas blancas</text>
      <rect x="272" y="22" width="176" height="50" rx="12" fill="#0369a1"/>
      <text x="360" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">La librería de la plaza</text>
      <text x="360" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#bae6fd">todo recto y a la derecha</text>
      <text x="236" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#0c4a6e">De compras por el centro — lojas, cores e direções</text>
    `);
  }

  function storyVerano() {
    return wrap(472, 108, 'Ilustração: Sábado de verão com sol, passado e planos', `
      <rect x="6" y="6" width="460" height="96" rx="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="48" y="64" text-anchor="middle" font-size="32">☀️</text>
      <rect x="92" y="22" width="168" height="50" rx="12" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="176" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Ayer fui / Hoy he leído</text>
      <text x="176" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">un vaso de zumo frío</text>
      <rect x="272" y="22" width="176" height="50" rx="12" fill="#d97706"/>
      <text x="360" y="43" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Mañana voy a nadar</text>
      <text x="360" y="60" text-anchor="middle" font-size="9" font-weight="600" fill="#fef3c7">¡Qué verano exquisito!</text>
      <text x="236" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">Un sábado de verano — passados, futuro e falsos amigos</text>
    `);
  }

  window.EspanholIllus = {
    soundsEs,
    tuUsted,
    articulosAlDel,
    presenteEs,
    serEstarLlevar,
    ordDemo,
    ropaColores,
    enLaTienda,
    pronombresCD,
    ciudadDirecciones,
    horasTelefono,
    estarGerundio,
    dosPasados,
    climaFuturo,
    falsosAmigos1,
    falsosAmigos2,
    storyCole,
    storyCasa,
    storyCentro,
    storyVerano
  };
})();
